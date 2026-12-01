-- Shorten new renewal checkouts without invalidating previously issued Wompi URLs.
alter table public.course_orders add column renewal_cancelled_at timestamptz
  check (renewal_cancelled_at is null or renewal_payment_method = 'bre_b');
grant update (renewal_cancelled_at) on public.course_orders to service_role;

alter table public.course_renewal_transfers add column withdrawn_at timestamptz
  check (withdrawn_at is null or confirmed_at is null);
grant update (withdrawn_at, reported_at) on public.course_renewal_transfers to service_role;

create function public.cancel_unpaid_renewal_transfer(p_order uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  course public.course_orders;
begin
  select * into course from public.course_orders where id = p_order and renewal_payment_method = 'bre_b';
  if not found then return false; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(course.purchaser_email, 0));
  if exists (select 1 from public.course_payment_transactions t where t.order_id = p_order and t.status in ('PENDING','APPROVED'))
    or exists (select 1 from public.course_renewal_transfers t where t.order_id = p_order and t.confirmed_at is not null) then
    return false;
  end if;
  update public.course_orders set renewal_cancelled_at = coalesce(renewal_cancelled_at, now()) where id = p_order;
  update public.course_renewal_transfers set withdrawn_at = coalesce(withdrawn_at, now())
    where order_id = p_order and confirmed_at is null;
  return true;
end;
$$;

create or replace function public.report_course_renewal_transfer(p_order uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  course public.course_orders;
begin
  select * into course from public.course_orders where id = p_order and renewal_payment_method = 'bre_b';
  if not found then return false; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(course.purchaser_email, 0));
  if exists (
    select 1 from public.course_renewal_transfers where order_id = p_order and withdrawn_at is null
  ) then return true; end if;
  -- A genuine late transfer can still be reported without reopening the checkout.
  if course.created_at < now() - interval '7 days' then return false; end if;
  insert into public.course_renewal_transfers(order_id) values (p_order)
    on conflict (order_id) do update set reported_at = now(), withdrawn_at = null
    where public.course_renewal_transfers.confirmed_at is null;
  return found;
end;
$$;

revoke all on function public.cancel_unpaid_renewal_transfer(uuid) from public, anon, authenticated;
grant execute on function public.cancel_unpaid_renewal_transfer(uuid) to service_role;

create or replace function public.confirm_course_renewal_transfer(p_order uuid, p_admin uuid, p_ref text, p_amount bigint)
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
  if not found or notice.withdrawn_at is not null then return false; end if;
  if notice.confirmed_at is not null then
    if notice.bank_reference = bank_ref then return true; end if;
    raise exception 'bank_transfer_already_confirmed';
  end if;
  if exists (select 1 from public.course_orders next_order
    join public.course_payment_transactions payment on payment.order_id = next_order.id
    where next_order.purchaser_email = course.purchaser_email and next_order.environment = course.environment
      and next_order.id <> course.id and next_order.renewed_from_payment = course.renewed_from_payment
      and payment.status in ('PENDING', 'APPROVED')) then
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
  attempt_key uuid := coalesce((p_acceptance->>'attemptId')::uuid, p_id);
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
  where purchaser_email = previous.email and environment = p_environment and idempotency_key = attempt_key
    and (not challenge.contact_lookup or (renewal_cancelled_at is null and expires_at > now()));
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
    and ((o.renewal_cancelled_at is null and o.expires_at > now()) or exists (
      select 1 from public.course_payment_transactions t where t.order_id = o.id and t.status = 'PENDING'
    ) or exists (
      select 1 from public.course_renewal_transfers b where b.order_id = o.id and b.confirmed_at is null and b.withdrawn_at is null
        and b.reported_at > now() - interval '7 days'
    ))
  order by exists (
    select 1 from public.course_renewal_transfers b where b.order_id = o.id and b.confirmed_at is null
      and b.withdrawn_at is null and b.reported_at > now() - interval '7 days'
  ) desc, o.created_at desc limit 1;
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
    id, user_id, purchaser_email, access_token_hash, idempotency_key, environment, reference, expires_at,
    offer_version, selection, contact, amount_in_cents, classes, sessions, terms_version,
    enrollment_fee_in_cents, enrollment_fee_reason, enrollment_fee_version, previous_paid_at,
    platform_fee_in_cents, platform_fee_reason, platform_fee_version, renewed_from_payment, renewal_payment_method
  ) values (
    new_id, previous.user_id, previous.email, p_access_hash, attempt_key, p_environment, 'WC-' || new_id::text,
    now() + case when challenge.contact_lookup then interval '15 minutes' else interval '24 hours' end,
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
