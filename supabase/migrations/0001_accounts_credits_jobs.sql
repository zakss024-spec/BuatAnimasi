-- BuatAnimasi account, credit and generation-job foundation.
-- Apply through the Supabase SQL editor or Supabase CLI.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'free' check (role in ('free', 'owner_limited')),
  credits_remaining integer not null default 5 check (credits_remaining >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.generation_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null check (char_length(prompt) between 12 and 4000),
  visual_style text not null check (visual_style in ('blocky-3d', 'simple-3d', 'cute-cartoon', 'low-poly')),
  aspect_ratio text not null check (aspect_ratio in ('9:16', '16:9', '1:1')),
  duration_seconds integer not null check (duration_seconds in (10, 15, 30)),
  status text not null default 'queued' check (status in ('queued', 'processing', 'succeeded', 'failed')),
  provider_job_id text,
  output_url text,
  error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists generation_jobs_user_created_idx
  on public.generation_jobs(user_id, created_at desc);

create table if not exists public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid references public.generation_jobs(id) on delete set null,
  amount integer not null,
  reason text not null check (reason in ('signup_grant', 'generation_charge', 'generation_refund', 'owner_adjustment')),
  created_at timestamptz not null default now()
);

create index if not exists credit_ledger_user_created_idx
  on public.credit_ledger(user_id, created_at desc);

-- New accounts receive exactly five credits once, at profile creation.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, credits_remaining)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', ''), 5)
  on conflict (id) do nothing;

  insert into public.credit_ledger (user_id, amount, reason)
  values (new.id, 5, 'signup_grant');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_buatanimasi on auth.users;
create trigger on_auth_user_created_buatanimasi
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- The trigger invokes this function; it is not intended as a callable API.
revoke all on function public.handle_new_user() from public, anon, authenticated;

alter table public.profiles enable row level security;
alter table public.generation_jobs enable row level security;
alter table public.credit_ledger enable row level security;

-- Users can read their own profile, but cannot change role or credit balance.
drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);

-- Users can only read their own jobs and ledger. Writes are server-controlled.
drop policy if exists "read own generation jobs" on public.generation_jobs;
create policy "read own generation jobs" on public.generation_jobs
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "read own credit ledger" on public.credit_ledger;
create policy "read own credit ledger" on public.credit_ledger
  for select to authenticated using (auth.uid() = user_id);

-- No client-side insert/update/delete policies are intentionally provided.
-- Assign the owner role manually from a trusted SQL session after verifying identity:
-- update public.profiles set role = 'owner_limited' where id = '<verified-auth-user-uuid>';
