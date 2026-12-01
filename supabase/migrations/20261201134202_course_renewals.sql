-- Only a completed course purchase with a recorded plan can authorize a renewal.
create view public.course_renewal_payments with (security_invoker = true) as
select
  'order:' || o.id::text as payment_key,
  o.purchaser_email as email,
  o.environment,
  o.user_id,
  o.selection,
  o.contact,
  least(t.observed_at, e.created_at) as paid_at
from public.course_orders o
join public.course_enrollments e on e.order_id = o.id
join public.course_payment_transactions t
  on t.order_id = o.id and t.environment = o.environment and t.provider_id = e.credited_provider_id
where t.status = 'APPROVED'
  and not exists (
    select 1 from public.course_coordination_jobs j
    where j.order_id = o.id and j.kind = 'financial_review'
  )
union all
select 'manual:' || i.id::text, lower(btrim(i.email)), 'production', i.user_id,
  i.selection, i.contact, i.completed_at
from public.manual_course_enrollment_invites i
where i.completed_at is not null and i.amount_in_cents > 0 and i.selection is not null;

revoke all on public.course_renewal_payments from public, anon, authenticated;
grant select on public.course_renewal_payments to service_role;

create function public.normalize_course_renewal_name(p_name text)
returns text language sql immutable strict set search_path = '' as $$
  select pg_catalog.translate(
    pg_catalog.lower(pg_catalog.btrim(pg_catalog.regexp_replace(p_name, '[[:space:]]+', ' ', 'g'))),
    'áéíóúüñàèìòùâêîôûäëïöãõç', 'aeiouunaeiouaeiouaeioaoc'
  );
$$;

revoke all on function public.normalize_course_renewal_name(text) from public, anon, authenticated;
grant execute on function public.normalize_course_renewal_name(text) to service_role;

create table public.course_renewal_checks (
  id uuid primary key,
  environment text not null check (environment in ('sandbox', 'production')),
  payment_key text,
  code_hash text not null check (code_hash ~ '^[a-f0-9]{64}$'),
  requester_key text not null,
  recipient_key text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '15 minutes',
  attempts integer not null default 0 check (attempts between 0 and 5),
  verified_at timestamptz
);

create index course_renewal_checks_requester on public.course_renewal_checks (requester_key, created_at);
create index course_renewal_checks_recipient on public.course_renewal_checks (recipient_key, created_at)
  where recipient_key is not null;
create index course_renewal_checks_created on public.course_renewal_checks (created_at);
alter table public.course_renewal_checks enable row level security;
revoke all on public.course_renewal_checks from public, anon, authenticated, service_role;
grant select, insert, delete on public.course_renewal_checks to service_role;
grant update (attempts, verified_at, expires_at) on public.course_renewal_checks to service_role;

alter table public.course_orders
  add column renewed_from_payment text check (renewed_from_payment ~ '^(order|manual):[a-f0-9-]{36}$');
alter table public.course_orders drop constraint course_orders_enrollment_fee_reason_check;
alter table public.course_orders add constraint course_orders_enrollment_fee_reason_check check (
  enrollment_fee_reason in ('legacy', 'first_enrollment', 'continuous_cycle', 'return_after_pause', 'verified_renewal')
);
alter table public.course_orders add constraint course_orders_renewal_fees_check check (
  renewed_from_payment is null or (
    enrollment_fee_reason = 'verified_renewal' and enrollment_fee_in_cents = 0 and platform_fee_in_cents = 0
  )
);

create function public.request_course_renewal(
  p_id uuid, p_environment text, p_hash text, p_requester text, p_email text, p_phone text, p_name text
)
returns text language plpgsql security invoker set search_path = '' as $$
declare
  recipient text;
  recipient_bucket text;
  previous_key text;
  lookup_name text := public.normalize_course_renewal_name(p_name);
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_requester, 2));
  delete from public.course_renewal_checks where created_at < now() - interval '1 day';
  if (select count(*) from public.course_renewal_checks
      where requester_key = p_requester and created_at > now() - interval '1 hour') >= 15 then
    raise exception 'renewal_rate_limit';
  end if;

  -- Exact email takes precedence. A shared phone or name requires another identifier.
  with matches as (
    select email, email = p_email as email_matches,
      (phone.digits = p_phone or (length(phone.digits) = 10 and '57' || phone.digits = p_phone)) as phone_matches,
      (public.normalize_course_renewal_name(contact->>'studentName') = lookup_name
        or public.normalize_course_renewal_name(contact->>'payerName') = lookup_name) as name_matches
    from public.course_renewal_payments
    cross join lateral (select pg_catalog.regexp_replace(contact->>'phone', '[^0-9]', '', 'g') as digits) phone
    where environment = p_environment
  ), candidates as (
    select email, case
      when email_matches then 1
      when phone_matches and name_matches then 2
      when phone_matches then 3
      when name_matches then 4
    end as priority
    from matches
    where email_matches or phone_matches or name_matches
  ), strongest as (
    select distinct email from candidates where priority = (select min(priority) from candidates)
  )
  select case when count(*) = 1 then min(email) end into recipient from strongest;

  if recipient is not null then
    recipient_bucket := pg_catalog.md5(recipient);
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(recipient_bucket, 3));
    if not exists (
      select 1 from public.course_renewal_checks
      where recipient_key = recipient_bucket and created_at > now() - interval '1 minute'
    ) and (select count(*) from public.course_renewal_checks
      where recipient_key = recipient_bucket and created_at > now() - interval '1 hour') < 5 then
      select payment_key into previous_key from public.course_renewal_payments
      where email = recipient and environment = p_environment
      order by paid_at desc, payment_key desc limit 1;
    end if;
  end if;

  -- Keep the same response shape whether or not a matching purchase exists.
  insert into public.course_renewal_checks(id, environment, payment_key, code_hash, requester_key, recipient_key)
  values (p_id, p_environment, previous_key, p_hash, p_requester, case when previous_key is not null then recipient_bucket end);
  return case when previous_key is not null then recipient end;
end;
$$;

create function public.verify_course_renewal(p_id uuid, p_environment text, p_hash text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  challenge public.course_renewal_checks;
  previous_selection jsonb;
begin
  select * into challenge from public.course_renewal_checks
  where id = p_id and environment = p_environment and expires_at > now() and attempts < 5
  for update;
  if not found then return null; end if;
  if challenge.payment_key is null or challenge.code_hash <> p_hash then
    update public.course_renewal_checks set attempts = attempts + 1 where id = p_id;
    return null;
  end if;

  select selection into previous_selection from public.course_renewal_payments
  where payment_key = challenge.payment_key and environment = p_environment;
  if not found then return null; end if;
  if challenge.verified_at is null then
    update public.course_renewal_checks set verified_at = now(), expires_at = now() + interval '20 minutes' where id = p_id;
  end if;
  return previous_selection;
end;
$$;

create function public.prepare_course_renewal(
  p_id uuid, p_environment text, p_access_hash text, p_offer text,
  p_selection jsonb, p_amount bigint, p_classes integer, p_terms text, p_acceptance jsonb
)
returns public.course_orders language plpgsql security invoker set search_path = '' as $$
declare
  challenge public.course_renewal_checks;
  previous public.course_renewal_payments;
  result public.course_orders;
  new_id uuid;
begin
  select * into challenge from public.course_renewal_checks
  where id = p_id and environment = p_environment and verified_at is not null and expires_at > now();
  if not found then raise exception 'renewal_verification_required'; end if;
  select * into previous from public.course_renewal_payments
  where payment_key = challenge.payment_key and environment = p_environment;
  if not found then raise exception 'renewal_source_changed'; end if;

  -- Use the regular enrollment lock so the same email cannot create two orders concurrently.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(previous.email, 0));
  select * into result from public.course_orders
  where purchaser_email = previous.email and environment = p_environment and idempotency_key = p_id;
  if found then return result; end if;

  if exists (
    select 1 from public.course_renewal_payments prior
    where prior.email = previous.email and prior.environment = p_environment
      and (prior.paid_at, prior.payment_key) > (previous.paid_at, previous.payment_key)
  ) then raise exception 'renewal_source_changed'; end if;
  if exists (
    select 1 from public.course_orders o
    join public.course_coordination_jobs j on j.order_id = o.id and j.kind = 'financial_review' and j.status <> 'completed'
    where o.purchaser_email = previous.email and o.environment = p_environment
      and o.created_at >= previous.paid_at
  ) then raise exception 'renewal_payment_review'; end if;

  select o.* into result from public.course_orders o
  where o.purchaser_email = previous.email and o.environment = p_environment
    and not exists (select 1 from public.course_payment_transactions t where t.order_id = o.id and t.status = 'APPROVED')
    and (o.expires_at > now() or exists (
      select 1 from public.course_payment_transactions t where t.order_id = o.id and t.status = 'PENDING'
    ))
  order by o.created_at desc limit 1;
  if found then
    if result.renewed_from_payment is not distinct from previous.payment_key then return result; end if;
    raise exception 'open_order_exists';
  end if;

  if p_selection is distinct from previous.selection or p_access_hash is null or p_access_hash !~ '^[0-9a-f]{64}$'
    or p_amount <= 0 or p_classes <= 0 or p_terms <> 'course-20261201-v1' then
    raise exception 'renewal_quote_changed';
  end if;

  new_id := gen_random_uuid();
  insert into public.course_orders (
    id, user_id, purchaser_email, access_token_hash, idempotency_key, environment, reference,
    offer_version, selection, contact, amount_in_cents, classes, sessions, terms_version,
    enrollment_fee_in_cents, enrollment_fee_reason, enrollment_fee_version, previous_paid_at,
    platform_fee_in_cents, platform_fee_reason, platform_fee_version, renewed_from_payment
  ) values (
    new_id, previous.user_id, previous.email, p_access_hash, p_id, p_environment, 'WC-' || new_id::text,
    p_offer, previous.selection,
    previous.contact || jsonb_build_object('signerName', p_acceptance->>'signedBy', 'acceptance', p_acceptance),
    p_amount, p_classes, p_classes * 2, p_terms,
    0, 'verified_renewal', 'enrollment-20261031-v1', previous.paid_at,
    0, case when p_selection->>'objective' = 'general' then 'not_exam' else 'previous_exam_course' end,
    'exam-platform-20261031-v1', previous.payment_key
  ) returning * into result;
  return result;
end;
$$;

revoke all on function public.request_course_renewal(uuid,text,text,text,text,text,text) from public, anon, authenticated;
revoke all on function public.verify_course_renewal(uuid,text,text) from public, anon, authenticated;
revoke all on function public.prepare_course_renewal(uuid,text,text,text,jsonb,bigint,integer,text,jsonb) from public, anon, authenticated;
grant execute on function public.request_course_renewal(uuid,text,text,text,text,text,text) to service_role;
grant execute on function public.verify_course_renewal(uuid,text,text) to service_role;
grant execute on function public.prepare_course_renewal(uuid,text,text,text,jsonb,bigint,integer,text,jsonb) to service_role;
