-- Shared, atomic rate limiting for the anonymous public opportunity scanner.
-- The client address is hashed by the application; raw IP addresses are never stored.

create table if not exists public.marketvibe_public_scan_rate_limits (
  key_hash text primary key check (key_hash ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0),
  expires_at timestamptz not null
);

create index if not exists marketvibe_public_scan_rate_limits_expires_at_idx
  on public.marketvibe_public_scan_rate_limits (expires_at);

alter table public.marketvibe_public_scan_rate_limits enable row level security;
revoke all on table public.marketvibe_public_scan_rate_limits from public, anon, authenticated;
grant all on table public.marketvibe_public_scan_rate_limits to service_role;

create or replace function public.consume_marketvibe_public_scan_rate_limit(
  p_key_hash text,
  p_limit integer default 5,
  p_window_seconds integer default 600
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_count integer;
  v_expires_at timestamptz;
begin
  if p_key_hash !~ '^[a-f0-9]{64}$'
     or p_limit < 1 or p_limit > 20
     or p_window_seconds < 1 or p_window_seconds > 3600 then
    return query select false, greatest(1, coalesce(p_window_seconds, 600));
    return;
  end if;

  insert into public.marketvibe_public_scan_rate_limits as current_limit
    (key_hash, window_started_at, request_count, expires_at)
  values
    (p_key_hash, v_now, 1, v_now + make_interval(secs => p_window_seconds))
  on conflict (key_hash) do update
    set window_started_at = case
          when current_limit.expires_at <= v_now then v_now
          else current_limit.window_started_at
        end,
        request_count = case
          when current_limit.expires_at <= v_now then 1
          else current_limit.request_count + 1
        end,
        expires_at = case
          when current_limit.expires_at <= v_now then v_now + make_interval(secs => p_window_seconds)
          else current_limit.expires_at
        end
  returning request_count, expires_at into v_count, v_expires_at;

  -- Opportunistically remove expired keys without requiring a new paid service.
  delete from public.marketvibe_public_scan_rate_limits
  where expires_at < v_now - interval '1 day';

  if v_count <= p_limit then
    return query select true, 0;
  else
    return query select false, greatest(1, ceil(extract(epoch from (v_expires_at - v_now)))::integer);
  end if;
end;
$$;

revoke all on function public.consume_marketvibe_public_scan_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_marketvibe_public_scan_rate_limit(text, integer, integer) to service_role;

-- Harden legacy functions when present. Some installations were provisioned outside
-- the checked-in migration history, so these objects are intentionally optional here.
do $migration$
begin
  if to_regprocedure('public.claim_marketvibe_operations_outbox(text,integer,integer)') is not null then
    execute 'revoke all on function public.claim_marketvibe_operations_outbox(text, integer, integer) from public, anon, authenticated';
    execute 'grant execute on function public.claim_marketvibe_operations_outbox(text, integer, integer) to service_role';
  end if;

  if to_regprocedure('public.enqueue_marketvibe_operations_event(text,text,jsonb,timestamp with time zone)') is not null then
    execute 'revoke all on function public.enqueue_marketvibe_operations_event(text, text, jsonb, timestamptz) from public, anon, authenticated';
    execute 'grant execute on function public.enqueue_marketvibe_operations_event(text, text, jsonb, timestamptz) to service_role';
  end if;

  if to_regprocedure('public.marketvibe_outbox_revenue_trigger()') is not null then
    execute 'revoke all on function public.marketvibe_outbox_revenue_trigger() from public, anon, authenticated';
  end if;

  if to_regprocedure('public.decrement_deal_counter()') is not null then
    execute 'alter function public.decrement_deal_counter() set search_path = pg_catalog, public';
  end if;
  if to_regprocedure('public.increment_hits()') is not null then
    execute 'alter function public.increment_hits() set search_path = pg_catalog, public';
  end if;
  if to_regprocedure('public.increment_upvotes(integer)') is not null then
    execute 'alter function public.increment_upvotes(integer) set search_path = pg_catalog, public';
  end if;
  if to_regprocedure('public.nerve_reject_audit_mutation()') is not null then
    execute 'alter function public.nerve_reject_audit_mutation() set search_path = pg_catalog, public';
  end if;
  if to_regprocedure('public.uuid_generate_v4()') is not null then
    execute 'alter function public.uuid_generate_v4() set search_path = pg_catalog, public';
  end if;
end;
$migration$;
