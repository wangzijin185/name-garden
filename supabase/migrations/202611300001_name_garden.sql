-- Run through the Supabase SQL editor or `supabase db push`.
create table if not exists public.access_codes (
  code text primary key,
  max_uses integer not null default 3 check (max_uses > 0),
  uses integer not null default 0 check (uses >= 0 and uses <= max_uses),
  created_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  code text not null references public.access_codes(code),
  created_at timestamptz not null default now(),
  result_id uuid unique
);

create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_rate (
  ip text primary key,
  failures integer not null default 0,
  blocked_until timestamptz
);

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'attempts_result_id_fkey') then
    alter table public.attempts add constraint attempts_result_id_fkey
      foreign key (result_id) references public.results(id);
  end if;
end $$;

alter table public.access_codes enable row level security;
alter table public.attempts enable row level security;
alter table public.results enable row level security;
alter table public.admin_rate enable row level security;

-- The browser has no direct table grants. Only the Edge Function uses service_role.
revoke all on public.access_codes, public.attempts, public.results, public.admin_rate from anon, authenticated;
grant select, insert, update, delete on public.access_codes, public.attempts, public.results, public.admin_rate to service_role;

create or replace function public.start_quiz(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_max integer; v_uses integer; v_id uuid;
begin
  update public.access_codes set uses = uses + 1
  where code = upper(trim(p_code)) and uses < max_uses
  returning max_uses, uses into v_max, v_uses;
  if not found then raise exception 'invalid_code' using errcode = 'P0001'; end if;
  insert into public.attempts(code) values (upper(trim(p_code))) returning id into v_id;
  return jsonb_build_object('attemptId', v_id, 'remaining', v_max - v_uses);
end $$;

create or replace function public.finish_quiz(p_attempt uuid, p_payload jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_attempt public.attempts%rowtype; v_result uuid;
begin
  select * into v_attempt from public.attempts where id = p_attempt for update;
  if not found then raise exception 'invalid_attempt' using errcode = 'P0001'; end if;
  if v_attempt.result_id is not null then
    return jsonb_build_object('resultId', v_attempt.result_id);
  end if;
  insert into public.results(payload) values (p_payload) returning id into v_result;
  update public.attempts set result_id = v_result where id = p_attempt;
  return jsonb_build_object('resultId', v_result);
end $$;

create or replace function public.admin_gate(p_ip text, p_match boolean)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_row public.admin_rate%rowtype; v_failures integer;
begin
  insert into public.admin_rate(ip) values (p_ip) on conflict do nothing;
  select * into v_row from public.admin_rate where ip = p_ip for update;
  if v_row.blocked_until is not null and v_row.blocked_until > now() then return false; end if;
  if p_match then
    update public.admin_rate set failures = 0, blocked_until = null where ip = p_ip;
    return true;
  end if;
  v_failures := case when v_row.blocked_until is not null and v_row.blocked_until <= now()
    then 1 else v_row.failures + 1 end;
  update public.admin_rate set failures = v_failures,
    blocked_until = case when v_failures >= 5 then now() + interval '15 minutes' else null end
    where ip = p_ip;
  return false;
end $$;

revoke all on function public.start_quiz(text), public.finish_quiz(uuid,jsonb), public.admin_gate(text,boolean) from public, anon, authenticated;
grant execute on function public.start_quiz(text), public.finish_quiz(uuid,jsonb), public.admin_gate(text,boolean) to service_role;
