-- Atelier Interior Design Studio: initial Supabase schema
-- Run this in Supabase Dashboard > SQL Editor.
-- Public visitors can read published content. Only signed-in users can write.
-- Do not disable RLS or add public write policies.

create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null default 'Residential',
  location text,
  description text,
  image text,
  tone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.properties (
  id text primary key,
  title text not null,
  category text not null default 'Residence',
  location text,
  price text,
  bedrooms text,
  bathrooms text,
  area text,
  status text not null default 'For enquiry',
  description text,
  image text,
  tone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.studio_settings (
  id text primary key default 'default',
  name text not null default 'ATELIER',
  email text not null default 'hello@example.com',
  whatsapp text not null default '',
  intro text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.properties enable row level security;
alter table public.studio_settings enable row level security;

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects" on public.projects
  for select to anon, authenticated using (true);
drop policy if exists "Signed-in users manage projects" on public.projects;
create policy "Signed-in users manage projects" on public.projects
  for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);

drop policy if exists "Public can read properties" on public.properties;
create policy "Public can read properties" on public.properties
  for select to anon, authenticated using (true);
drop policy if exists "Signed-in users manage properties" on public.properties;
create policy "Signed-in users manage properties" on public.properties
  for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);

drop policy if exists "Public can read studio settings" on public.studio_settings;
create policy "Public can read studio settings" on public.studio_settings
  for select to anon, authenticated using (true);
drop policy if exists "Signed-in users manage studio settings" on public.studio_settings;
create policy "Signed-in users manage studio settings" on public.studio_settings
  for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);

insert into public.studio_settings (id) values ('default')
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-media');
drop policy if exists "Signed-in users upload site media" on storage.objects;
create policy "Signed-in users upload site media" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-media' and auth.uid() is not null);
drop policy if exists "Signed-in users update site media" on storage.objects;
create policy "Signed-in users update site media" on storage.objects
  for update to authenticated using (bucket_id = 'site-media' and auth.uid() is not null)
  with check (bucket_id = 'site-media' and auth.uid() is not null);
drop policy if exists "Signed-in users delete site media" on storage.objects;
create policy "Signed-in users delete site media" on storage.objects
  for delete to authenticated using (bucket_id = 'site-media' and auth.uid() is not null);
