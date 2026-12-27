-- Run this in your Supabase Dashboard → SQL Editor.
-- It creates a single-row JSON table for Yogitha's portfolio with
-- public read access (for recruiters) and authenticated-only writes (for Admin).

create table if not exists public.portfolio_state (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_state enable row level security;

-- Everyone (including anonymous visitors) can read the published portfolio
drop policy if exists "Public read portfolio" on public.portfolio_state;
create policy "Public read portfolio"
  on public.portfolio_state
  for select
  using (true);

-- Only signed-in admin users can insert or update
drop policy if exists "Admin insert portfolio" on public.portfolio_state;
create policy "Admin insert portfolio"
  on public.portfolio_state
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admin update portfolio" on public.portfolio_state;
create policy "Admin update portfolio"
  on public.portfolio_state
  for update
  to authenticated
  using (true)
  with check (true);
