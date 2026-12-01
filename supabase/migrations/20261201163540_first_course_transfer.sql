-- The same payment channels and retry rules apply to initial course orders.
alter table public.course_orders drop constraint course_orders_check1;
alter table public.course_orders add constraint course_orders_renewal_payment_method_check
  check (renewal_payment_method in ('wompi','bre_b'));

create or replace function public.prepare_course_order_with_fee(p_user uuid,p_email text,p_access_hash text,p_key uuid,p_environment text,p_offer text,p_selection jsonb,p_contact jsonb,p_amount bigint,p_classes integer,p_terms text)
returns public.course_orders language plpgsql security invoker set search_path='' as $$
declare
  result public.course_orders;
  new_id uuid;
  last_paid_at timestamptz;
  enrollment_fee bigint := 0;
  enrollment_reason text := 'legacy';
  platform_fee bigint := 0;
  platform_reason text := 'not_exam';
  payment_method text := coalesce(p_contact#>>'{acceptance,paymentMethod}', 'wompi');
begin
  if p_email is null or p_email<>lower(p_email) or p_access_hash !~ '^[0-9a-f]{64}$'
    or p_amount<=0 or p_terms not in ('course-20261031-v4','course-20261109-v5','course-20261201-v6')
    or payment_method not in ('wompi','bre_b')
    or (payment_method = 'bre_b' and p_terms <> 'course-20261201-v6') or coalesce(p_selection->>'objective','')='' then
    raise exception 'invalid_order_identity';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_email,0));
  select * into result from public.course_orders where purchaser_email=p_email and environment=p_environment and idempotency_key=p_key;
  if found then
    if result.renewal_cancelled_at is not null or (
      result.expires_at <= now()
      and not exists (select 1 from public.course_payment_transactions t
        where t.order_id = result.id and t.status in ('PENDING','APPROVED'))
      and not exists (select 1 from public.course_renewal_transfers b
        where b.order_id = result.id and b.confirmed_at is null and b.withdrawn_at is null
          and b.reported_at > now() - interval '7 days')
    ) then raise exception 'order_attempt_closed'; end if;
    if result.renewal_payment_method <> payment_method or result.access_token_hash<>p_access_hash or result.selection<>p_selection or result.contact<>p_contact
      or result.offer_version<>p_offer or result.amount_in_cents<>p_amount+result.enrollment_fee_in_cents+result.platform_fee_in_cents
      or result.terms_version<>p_terms then raise exception 'idempotency_conflict'; end if;
    return result;
  end if;
  if (select count(*) from public.course_orders where purchaser_email=p_email and created_at>now()-interval '1 hour')>=5 then
    raise exception 'order_rate_limit';
  end if;
  if exists (
    select 1 from public.course_orders o where o.purchaser_email=p_email and o.environment=p_environment
      and not exists (select 1 from public.course_payment_transactions t where t.order_id=o.id and t.status='APPROVED')
      and (
        (o.renewal_cancelled_at is null and o.expires_at > now())
        or exists (select 1 from public.course_payment_transactions t
          where t.order_id = o.id and t.status = 'PENDING')
        or exists (select 1 from public.course_renewal_transfers b
          where b.order_id = o.id and b.confirmed_at is null and b.withdrawn_at is null
            and b.reported_at > now() - interval '7 days')
      )
  ) then raise exception 'open_order_exists'; end if;

  select max(t.observed_at) into last_paid_at
    from public.course_orders o
    join public.course_payment_transactions t on t.order_id=o.id
    where o.purchaser_email=p_email and o.environment=p_environment and t.status='APPROVED';
  if last_paid_at is null then enrollment_reason := 'first_enrollment'; enrollment_fee := 4420000;
  elsif last_paid_at < now()-interval '42 days' then enrollment_reason := 'return_after_pause'; enrollment_fee := 4420000;
  else enrollment_reason := 'continuous_cycle'; end if;

  if p_selection->>'objective'<>'general' then
    if exists (
      select 1 from public.course_orders o
      join public.course_payment_transactions t on t.order_id=o.id
      where o.purchaser_email=p_email and o.environment=p_environment and t.status='APPROVED'
        and o.selection->>'objective'<>'general'
    ) then platform_reason := 'previous_exam_course';
    elsif exists (
      select 1 from public.profiles p join public.exam_access_grants g on g.user_id=p.id
      where p.email=p_email and g.source='welearn' and g.status='active'
    ) then platform_reason := 'existing_welearn_access';
    else platform_reason := 'first_exam'; platform_fee := 9900000;
    end if;
  end if;

  new_id:=gen_random_uuid();
  insert into public.course_orders(id,user_id,purchaser_email,access_token_hash,idempotency_key,environment,reference,expires_at,renewal_payment_method,offer_version,selection,contact,amount_in_cents,classes,sessions,terms_version,enrollment_fee_in_cents,enrollment_fee_reason,enrollment_fee_version,previous_paid_at,platform_fee_in_cents,platform_fee_reason,platform_fee_version)
  values(new_id,p_user,p_email,p_access_hash,p_key,p_environment,'WC-'||new_id::text,now()+interval '15 minutes',payment_method,p_offer,p_selection,p_contact,p_amount+enrollment_fee+platform_fee,p_classes,p_classes*2,p_terms,enrollment_fee,enrollment_reason,'enrollment-20261031-v1',last_paid_at,platform_fee,platform_reason,'exam-platform-20261031-v1')
  returning * into result;
  return result;
end $$;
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
  -- Serialize settlement with new orders and other transfer actions for this student.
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
      and next_order.id <> course.id
      and (
        next_order.renewed_from_payment = course.renewed_from_payment
        or (course.renewed_from_payment is null
          and (next_order.created_at >= course.created_at or payment.observed_at >= course.created_at))
      )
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
