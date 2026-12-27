-- THAKUR360 Supabase schema (starter)
-- Run this in the Supabase SQL editor.

create extension if not exists "pgcrypto";

-- Destinations
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  description text,
  long_description text,
  category text not null,
  location text,
  area text,
  image text,
  gallery text[] default '{}',
  lat double precision,
  lng double precision,
  highlights text[] default '{}',
  best_time text,
  tips text[] default '{}',
  featured boolean default false,
  verified boolean default false,
  created_at timestamptz default now()
);

-- Businesses
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  description text,
  address text,
  area text,
  phone text,
  whatsapp text,
  hours text,
  rating numeric(2,1) default 0,
  reviews integer default 0,
  image text,
  lat double precision,
  lng double precision,
  featured boolean default false,
  verified boolean default false,
  price_range text,
  amenities text[] default '{}',
  cuisine text,
  created_at timestamptz default now()
);

-- Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  date date not null,
  end_date date,
  location text,
  category text,
  image text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Contact / listing submissions
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  type text not null,
  subject text not null,
  location text,
  message text not null,
  status text default 'new',
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.destinations enable row level security;
alter table public.businesses enable row level security;
alter table public.events enable row level security;
alter table public.submissions enable row level security;

-- Public read access for listings
create policy "Public read destinations" on public.destinations for select using (true);
create policy "Public read businesses" on public.businesses for select using (true);
create policy "Public read events" on public.events for select using (true);

-- Public can create submissions
create policy "Public create submissions" on public.submissions for insert with check (true);

-- Admin write access (authenticated users). Tighten this in production
-- by checking a custom claim or an admins table.
create policy "Auth write destinations" on public.destinations for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth write businesses" on public.businesses for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth write events" on public.events for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth read submissions" on public.submissions for select
  using (auth.role() = 'authenticated');
