-- Public renewal uses an expiring browser token after a contact match.
alter table public.course_renewal_checks add column contact_lookup boolean not null default false;

create or replace view public.course_renewal_payments with (security_invoker = true) as
select
  'order:' || o.id::text as payment_key,
  o.purchaser_email as email,
  o.environment,
  o.user_id,
  o.selection,
  o.contact,
  least(t.observed_at, e.created_at) as paid_at,
  o.amount_in_cents - o.enrollment_fee_in_cents - o.platform_fee_in_cents as cycle_amount_in_cents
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
  i.selection, i.contact, i.completed_at, i.amount_in_cents
from public.manual_course_enrollment_invites i
where i.completed_at is not null and i.amount_in_cents > 0 and i.selection is not null;


create function public.lookup_course_renewal(
  p_id uuid, p_environment text, p_hash text, p_requester text, p_email text, p_phone text, p_name text
)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  recipient text;
  prior public.course_renewal_payments;
  lookup_name text := public.normalize_course_renewal_name(p_name);
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_requester, 2));
  delete from public.course_renewal_checks where created_at < now() - interval '1 day';
  if (select count(*) from public.course_renewal_checks
      where requester_key = p_requester and created_at > now() - interval '1 hour') >= 15 then
    raise exception 'renewal_rate_limit';
  end if;

  with candidates as (
    select email, max(
      (email = p_email)::integer
      + coalesce((phone.digits = p_phone or (length(phone.digits) = 10 and '57' || phone.digits = p_phone))::integer, 0)
      + coalesce((public.normalize_course_renewal_name(contact->>'studentName') = lookup_name
        or public.normalize_course_renewal_name(contact->>'payerName') = lookup_name)::integer, 0)
    ) as hits
    from public.course_renewal_payments
    cross join lateral (select pg_catalog.regexp_replace(contact->>'phone', '[^0-9]', '', 'g') as digits) phone
    where environment = p_environment and cycle_amount_in_cents > 0
    group by email
  ), strongest as (
    select email from candidates where hits > 0 and hits = (select max(hits) from candidates)
  )
  select case when count(*) = 1 then min(email) end into recipient from strongest;

  select * into prior from public.course_renewal_payments
  where email = recipient and environment = p_environment and cycle_amount_in_cents > 0
  order by paid_at desc, payment_key desc limit 1;

  insert into public.course_renewal_checks (
    id, environment, payment_key, code_hash, requester_key, contact_lookup, verified_at, expires_at
  ) values (
    p_id, p_environment, prior.payment_key, p_hash, p_requester, true,
    case when prior.payment_key is not null then now() end, now() + interval '20 minutes'
  );
  if prior.payment_key is null then return null; end if;
  return jsonb_build_object('selection', prior.selection, 'amountInCents', prior.cycle_amount_in_cents);
end;
$$;

create function public.get_course_renewal_quote(p_id uuid, p_environment text)
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object('selection', p.selection, 'amountInCents', p.cycle_amount_in_cents)
  from public.course_renewal_checks c
  join public.course_renewal_payments p on p.payment_key = c.payment_key and p.environment = c.environment
  where c.id = p_id and c.environment = p_environment and c.contact_lookup and c.verified_at is not null
    and c.expires_at > now();
$$;

revoke all on function public.lookup_course_renewal(uuid,text,text,text,text,text,text) from public, anon, authenticated;
revoke all on function public.get_course_renewal_quote(uuid,text) from public, anon, authenticated;
grant execute on function public.lookup_course_renewal(uuid,text,text,text,text,text,text) to service_role;
grant execute on function public.get_course_renewal_quote(uuid,text) to service_role;

-- The bank image is loaded from private Storage only for an accessible transfer order.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('welearn-renewal-transfer', 'welearn-renewal-transfer', false, 2097152, array['image/png','application/json'])
on conflict (id) do nothing;

alter table public.course_orders add column renewal_payment_method text not null default 'wompi'
  check (renewal_payment_method = 'wompi' or (renewal_payment_method = 'bre_b' and renewed_from_payment is not null));

create table public.course_renewal_transfers (
  order_id uuid primary key references public.course_orders(id),
  reported_at timestamptz not null default now(),
  bank_reference text unique,
  confirmed_at timestamptz,
  confirmed_by uuid references auth.users(id),
  check (
    (bank_reference is null and confirmed_at is null and confirmed_by is null)
    or (bank_reference is not null and confirmed_at is not null and confirmed_by is not null)
  )
);

create index course_renewal_transfers_pending
  on public.course_renewal_transfers(reported_at) where confirmed_at is null;
alter table public.course_renewal_transfers enable row level security;
revoke all on public.course_renewal_transfers from public, anon, authenticated, service_role;
grant select, insert on public.course_renewal_transfers to service_role;
grant update (bank_reference, confirmed_at, confirmed_by) on public.course_renewal_transfers to service_role;

create function public.report_course_renewal_transfer(p_order uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  if exists (select 1 from public.course_renewal_transfers where order_id = p_order) then return true; end if;
  insert into public.course_renewal_transfers(order_id)
    select id from public.course_orders
    where id = p_order and renewal_payment_method = 'bre_b' and expires_at > now()
    on conflict (order_id) do nothing;
  return found or exists (select 1 from public.course_renewal_transfers where order_id = p_order);
end;
$$;

create function public.confirm_course_renewal_transfer(p_order uuid, p_admin uuid, p_ref text, p_amount bigint)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  course public.course_orders;
  notice public.course_renewal_transfers;
  bank_ref text := upper(btrim(p_ref));
  payment_id text;
begin
  if p_admin is null or bank_ref is null or bank_ref !~ '^[A-Z0-9][A-Z0-9./_-]{3,79}$' then
    raise exception 'invalid_bank_reference';
  end if;
  select * into course from public.course_orders where id = p_order and renewal_payment_method = 'bre_b';
  if not found then return false; end if;
  if course.amount_in_cents is distinct from p_amount then raise exception 'bank_amount_mismatch'; end if;
  -- Serialize against any attempt to renew this paid cycle concurrently.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(course.purchaser_email, 0));
  select * into notice from public.course_renewal_transfers where order_id = p_order for update;
  if not found then return false; end if;
  if notice.confirmed_at is not null then
    if notice.bank_reference = bank_ref then return true; end if;
    raise exception 'bank_transfer_already_confirmed';
  end if;
  if exists (select 1 from public.course_orders next_order
    join public.course_payment_transactions payment on payment.order_id = next_order.id
    where next_order.purchaser_email = course.purchaser_email and next_order.environment = course.environment
      and next_order.id <> course.id and next_order.renewed_from_payment = course.renewed_from_payment
      and payment.status = 'APPROVED') then
    raise exception 'bank_cycle_already_paid';
  end if;

  update public.course_renewal_transfers
    set bank_reference = bank_ref, confirmed_at = now(), confirmed_by = p_admin
    where order_id = p_order;
  payment_id := 'BREB-' || pg_catalog.md5(bank_ref);
  perform public.record_course_payment(course.reference, course.environment, payment_id, p_amount,
    course.currency, 'APPROVED', now(), course.environment || ':' || payment_id);
  return true;
end;
$$;

revoke all on function public.report_course_renewal_transfer(uuid) from public, anon, authenticated;
revoke all on function public.confirm_course_renewal_transfer(uuid,uuid,text,bigint) from public, anon, authenticated;
grant execute on function public.report_course_renewal_transfer(uuid) to service_role;
grant execute on function public.confirm_course_renewal_transfer(uuid,uuid,text,bigint) to service_role;

create or replace function public.prepare_course_renewal(
  p_id uuid, p_environment text, p_access_hash text, p_offer text,
  p_selection jsonb, p_amount bigint, p_classes integer, p_terms text, p_acceptance jsonb
)
returns public.course_orders language plpgsql security invoker set search_path = '' as $$
declare
  challenge public.course_renewal_checks;
  previous public.course_renewal_payments;
  result public.course_orders;
  new_id uuid;
  payment_method text := coalesce(p_acceptance->>'paymentMethod', 'wompi');
begin
  select * into challenge from public.course_renewal_checks
  where id = p_id and environment = p_environment and verified_at is not null and expires_at > now();
  if not found then raise exception 'renewal_verification_required'; end if;
  if payment_method not in ('wompi', 'bre_b') or (not challenge.contact_lookup and payment_method <> 'wompi') then
    raise exception 'renewal_quote_changed';
  end if;
  select * into previous from public.course_renewal_payments
  where payment_key = challenge.payment_key and environment = p_environment;
  if not found then raise exception 'renewal_source_changed'; end if;

  -- Use the regular enrollment lock so the same email cannot create two orders concurrently.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(previous.email, 0));
  select * into result from public.course_orders
  where purchaser_email = previous.email and environment = p_environment and idempotency_key = p_id;
  if found then
    if challenge.contact_lookup and (result.selection <> p_selection or result.amount_in_cents <> p_amount or result.renewal_payment_method <> payment_method) then
      raise exception 'open_order_exists';
    end if;
    return result;
  end if;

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
    ) or exists (
      select 1 from public.course_renewal_transfers b where b.order_id = o.id and b.confirmed_at is null
        and b.reported_at > now() - interval '7 days'
    ))
  order by o.created_at desc limit 1;
  if found then
    if result.renewed_from_payment = previous.payment_key
      and (not challenge.contact_lookup or (result.selection = p_selection and result.amount_in_cents = p_amount and result.renewal_payment_method = payment_method)) then
      return result;
    end if;
    raise exception 'open_order_exists';
  end if;

  if p_access_hash is null or p_access_hash !~ '^[0-9a-f]{64}$' or p_amount <= 0 or p_classes <= 0 then
    raise exception 'renewal_quote_changed';
  end if;
  if challenge.contact_lookup then
    if p_terms <> 'course-20261201-v2'
      or (p_selection - 'plan') is distinct from (previous.selection - 'plan')
      or coalesce(p_selection->>'plan', '') not in ('esencial','constancia','impulso','intensivo','diario')
      or (p_selection = previous.selection and p_amount is distinct from previous.cycle_amount_in_cents) then
      raise exception 'renewal_quote_changed';
    end if;
  elsif p_terms <> 'course-20261201-v1' or p_selection is distinct from previous.selection then
    raise exception 'renewal_quote_changed';
  end if;

  new_id := gen_random_uuid();
  insert into public.course_orders (
    id, user_id, purchaser_email, access_token_hash, idempotency_key, environment, reference,
    offer_version, selection, contact, amount_in_cents, classes, sessions, terms_version,
    enrollment_fee_in_cents, enrollment_fee_reason, enrollment_fee_version, previous_paid_at,
    platform_fee_in_cents, platform_fee_reason, platform_fee_version, renewed_from_payment, renewal_payment_method
  ) values (
    new_id, previous.user_id, previous.email, p_access_hash, p_id, p_environment, 'WC-' || new_id::text,
    p_offer, p_selection,
    previous.contact || jsonb_build_object('signerName', p_acceptance->>'signedBy', 'acceptance', p_acceptance),
    p_amount, p_classes, p_classes * 2, p_terms,
    0, 'verified_renewal', 'enrollment-20261031-v1', previous.paid_at,
    0, case when p_selection->>'objective' = 'general' then 'not_exam' else 'previous_exam_course' end,
    'exam-platform-20261031-v1', previous.payment_key, payment_method
  ) returning * into result;
  return result;
end;
$$;
