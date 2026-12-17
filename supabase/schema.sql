-- Inovy's.id booking database
-- Run this script in Supabase Dashboard > SQL Editor.
-- Public visitors may INSERT bookings only. Reading/updating requires an authenticated admin.
-- Disable public sign-ups in Supabase Auth and create admin users manually.

create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique default (
    'INV-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))
  ),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  customer_phone text not null check (char_length(trim(customer_phone)) between 8 and 24),
  service_type text not null check (service_type in ('Seserahan', 'Mahar', 'Seserahan & Mahar')),
  event_date date,
  seserahan_details jsonb not null default '{}'::jsonb,
  mahar_details jsonb not null default '{}'::jsonb,
  general_notes text not null default '',
  status text not null default 'Menunggu Konfirmasi'
    check (status in ('Menunggu Konfirmasi', 'Dikonfirmasi', 'Dalam Pengerjaan', 'Selesai', 'Dibatalkan')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);

create or replace function public.set_booking_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
before update on public.bookings
for each row execute function public.set_booking_updated_at();

alter table public.bookings enable row level security;

drop policy if exists "Anyone can submit a booking" on public.bookings;
create policy "Anyone can submit a booking"
on public.bookings for insert
to anon, authenticated
with check (
  status = 'Menunggu Konfirmasi'
);

drop policy if exists "Authenticated admins can read bookings" on public.bookings;
create policy "Authenticated admins can read bookings"
on public.bookings for select
to authenticated
using (auth.uid() is not null);

drop policy if exists "Authenticated admins can update bookings" on public.bookings;
create policy "Authenticated admins can update bookings"
on public.bookings for update
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

grant usage on schema public to anon, authenticated;
grant insert on public.bookings to anon, authenticated;
grant select, update on public.bookings to authenticated;
