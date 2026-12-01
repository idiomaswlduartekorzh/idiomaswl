-- Only the Wompi API result can supply the reference, amount and provider ID.
create function public.queue_verified_course_payment(
  p_reference text, p_environment text, p_provider_id text, p_amount bigint
)
returns uuid language plpgsql security invoker set search_path='' as $$
declare selected_id uuid;
begin
  if p_provider_id is null or p_provider_id !~ '^[A-Za-z0-9_-]{6,120}$' or p_provider_id like 'BREB-%' then
    raise exception 'invalid_transaction';
  end if;
  select id into selected_id from public.course_orders
  where reference = p_reference and environment = p_environment and amount_in_cents = p_amount
    and renewal_payment_method = 'wompi';
  if not found then return null; end if;

  insert into public.course_payment_reconciliation_queue(environment,provider_id,order_id)
  values(p_environment,p_provider_id,selected_id)
  on conflict(environment,provider_id) do update
    set order_id=excluded.order_id
    where public.course_payment_reconciliation_queue.order_id is distinct from excluded.order_id;
  return selected_id;
end $$;

revoke all on function public.queue_verified_course_payment(text,text,text,bigint)
  from public, anon, authenticated;
grant execute on function public.queue_verified_course_payment(text,text,text,bigint)
  to service_role;
grant update (order_id) on public.course_payment_reconciliation_queue to service_role;

create or replace function public.record_course_payment(p_reference text,p_environment text,p_provider_id text,p_amount bigint,p_currency text,p_status text,p_observed timestamptz,p_fingerprint text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare o public.course_orders; prior public.course_payment_transactions; approved_count integer;
begin
  select * into o from public.course_orders where reference=p_reference;
  if not found then raise exception 'unknown_order'; end if;
  -- Take the same lock as order creation and transfer settlement before the per-order lock.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(o.purchaser_email,0));
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_reference,1));
  if o.environment<>p_environment or o.amount_in_cents<>p_amount or o.currency<>p_currency then raise exception 'payment_mismatch'; end if;
  if p_status not in ('PENDING','APPROVED','DECLINED','ERROR','VOIDED') or p_provider_id is null or length(p_provider_id)>120 or p_observed is null then raise exception 'invalid_payment'; end if;
  if o.renewal_payment_method = 'bre_b' then
    if p_status <> 'APPROVED' or not exists (
      select 1 from public.course_renewal_transfers b
      where b.order_id = o.id and b.confirmed_at is not null and b.withdrawn_at is null
        and p_provider_id = 'BREB-' || pg_catalog.md5(b.bank_reference)
    ) then raise exception 'payment_method_mismatch'; end if;
  elsif p_provider_id like 'BREB-%' then
    raise exception 'payment_method_mismatch';
  end if;
  select * into prior from public.course_payment_transactions where environment=p_environment and provider_id=p_provider_id;
  if found and prior.order_id<>o.id then raise exception 'transaction_order_mismatch'; end if;
  insert into public.course_payment_events(fingerprint,order_id,provider_id,environment,status,observed_at)
    values(p_fingerprint,o.id,p_provider_id,p_environment,p_status,p_observed) on conflict do nothing;
  if not found then return o.id; end if;
  insert into public.course_payment_transactions(environment,provider_id,order_id,status,observed_at)
    values(p_environment,p_provider_id,o.id,p_status,p_observed)
    on conflict(environment,provider_id) do update set status=excluded.status,observed_at=excluded.observed_at
    where public.course_payment_transactions.observed_at<=excluded.observed_at
      and not (public.course_payment_transactions.status in ('APPROVED','VOIDED') and excluded.status in ('PENDING','DECLINED','ERROR'))
      and not (public.course_payment_transactions.status='VOIDED' and excluded.status='APPROVED');
  select count(*) into approved_count from public.course_payment_transactions where order_id=o.id and status='APPROVED';
  if approved_count > 0 and not exists (select 1 from public.course_enrollments e where e.order_id = o.id)
    and exists (
      select 1 from public.course_orders competing
      join public.course_payment_transactions t on t.order_id = competing.id
      join public.course_enrollments e on e.order_id = competing.id and e.credited_provider_id = t.provider_id
      where competing.id <> o.id and competing.purchaser_email = o.purchaser_email
        and competing.environment = o.environment and t.status = 'APPROVED'
        and (t.observed_at >= o.created_at or competing.renewed_from_payment = o.renewed_from_payment)
    ) then
    insert into public.course_coordination_jobs(order_id,kind) values(o.id,'financial_review') on conflict do nothing;
    return o.id;
  end if;
  if approved_count>0 then
    insert into public.course_enrollments(order_id,credited_provider_id,sessions)
      select o.id,t.provider_id,o.sessions from public.course_payment_transactions t where t.order_id=o.id and t.status='APPROVED' order by observed_at limit 1
      on conflict do nothing;
    insert into public.course_coordination_jobs(order_id,kind) values(o.id,'schedule') on conflict do nothing;
    insert into public.course_coordination_jobs(order_id,kind) values(o.id,'student_welcome') on conflict do nothing;
    insert into public.course_coordination_jobs(order_id,kind) values(o.id,'owner_notification') on conflict do nothing;
  end if;
  if approved_count>1 or p_status='VOIDED' then
    insert into public.course_coordination_jobs(order_id,kind) values(o.id,'financial_review') on conflict do nothing;
  end if;
  return o.id;
end $$;

create or replace function public.claim_course_job(p_order uuid,p_kind text,p_lease uuid)
returns boolean language plpgsql security invoker set search_path='' as $$
declare claimed integer;
begin
  update public.course_coordination_jobs
    set status='processing',lease_id=p_lease,attempts=attempts+1,updated_at=now(),last_error=null
    where order_id=p_order and kind=p_kind
      and exists (
        select 1 from public.course_enrollments e
        join public.course_payment_transactions t on t.order_id = e.order_id and t.provider_id = e.credited_provider_id
        where e.order_id = p_order and t.status = 'APPROVED'
      )
      and not exists (
        select 1 from public.course_coordination_jobs review
        where review.order_id = p_order and review.kind = 'financial_review' and review.status <> 'completed'
      )
      and (status in ('pending','failed') and next_attempt_at<=now() or status='processing' and updated_at<now()-interval '5 minutes');
  get diagnostics claimed=row_count;
  return claimed=1;
end $$;
