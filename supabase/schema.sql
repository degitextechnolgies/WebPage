-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  category text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Grant table insert permissions to anon & authenticated roles
grant usage on schema public to anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;

-- Allow website visitors (anon/authenticated) to submit new inquiries
drop policy if exists "Allow public inquiry inserts" on public.inquiries;
create policy "Allow public inquiry inserts"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);
