-- CostLeak MVP — Supabase PostgreSQL schema
-- Run this in your Supabase SQL editor

-- ─────────────────────────────────────────
-- 1. Profiles (extends Supabase auth.users)
-- ─────────────────────────────────────────
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ─────────────────────────────────────────
-- 2. Scans  (one scan = one run of the flow)
-- ─────────────────────────────────────────
create table if not exists public.scans (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid references public.profiles(id) on delete cascade,
  -- anonymous scans are allowed (user_id = null)
  total_monthly       numeric(10,2) not null default 0,
  total_yearly        numeric(10,2) generated always as (total_monthly * 12) stored,
  savings_monthly     numeric(10,2) not null default 0,
  savings_yearly      numeric(10,2) generated always as (savings_monthly * 12) stored,
  monthly_income      numeric(10,2),
  selected_categories text[]        not null default '{}',
  share_token         text          unique default encode(gen_random_bytes(8), 'hex'),
  created_at          timestamptz   default now()
);

alter table public.scans enable row level security;
create policy "Anyone can insert scan"
  on public.scans for insert with check (true);
create policy "Users can read own scans"
  on public.scans for select using (auth.uid() = user_id or user_id is null);
create policy "Public can read by share token"
  on public.scans for select using (share_token is not null);


-- ─────────────────────────────────────────
-- 3. Scan items
-- ─────────────────────────────────────────
create table if not exists public.scan_items (
  id         uuid primary key default gen_random_uuid(),
  scan_id    uuid references public.scans(id) on delete cascade,
  name       text not null,
  category   text not null,
  amount     numeric(10,2) not null,
  status     text not null check (status in ('keep','review','cancel')),
  icon       text,
  is_custom  boolean default false,
  created_at timestamptz default now()
);

alter table public.scan_items enable row level security;
create policy "Anyone can insert scan_item"
  on public.scan_items for insert with check (true);
create policy "Scan items follow scan visibility"
  on public.scan_items for select
  using (
    exists (
      select 1 from public.scans s
      where s.id = scan_id
        and (s.user_id = auth.uid() or s.user_id is null)
    )
  );


-- ─────────────────────────────────────────
-- 4. Suggested items catalog (seed data)
-- ─────────────────────────────────────────
create table if not exists public.catalog_items (
  id              text primary key,
  name            text not null,
  category        text not null,
  default_amount  numeric(10,2) not null,
  icon            text,
  sort_order      int default 0
);

-- No RLS needed — public read-only
alter table public.catalog_items enable row level security;
create policy "Anyone can read catalog"
  on public.catalog_items for select using (true);
