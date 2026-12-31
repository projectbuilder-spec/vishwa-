-- Sri Vishwa International - Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor

create extension if not exists "uuid-ossp";

-- 1. Site Settings (owner configurable contact info & check-in/out)
create table if not exists public.site_settings (
  id int primary key default 1,
  business_name text not null default 'Sri Vishwa International',
  address text not null default 'Bus Stand, Main Road, Behind K.S.R.T.C, Milagatta, Shivamogga, Karnataka 577201',
  phone text not null default '+91 88677 24684',
  whatsapp text not null default '918867724684',
  check_in text not null default '2:00 PM',
  check_out text not null default '12:00 PM',
  rating numeric(2,1) not null default 4.8,
  review_count int not null default 69,
  google_maps_url text not null default 'https://maps.google.com/?q=Sri+Vishwa+International+Milagatta+Shivamogga',
  updated_at timestamptz not null default now()
);

-- 2. Rooms & Accommodation
create table if not exists public.rooms (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('Standard Room', 'Deluxe Room', 'Family Room', 'Premium Room')),
  bed_type text not null,
  occupancy text not null,
  size_label text,
  price_per_night numeric(10,2),
  available boolean not null default true,
  total_units int not null default 1,
  description text not null,
  amenities text[] not null default '{}',
  image_url text not null,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- 3. Photo Gallery
create table if not exists public.gallery_photos (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text not null check (category in ('Exterior', 'Rooms', 'Bathrooms', 'Reception', 'Amenities')),
  image_url text not null,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Booking Enquiries
create table if not exists public.bookings (
  id uuid primary key default uuid_generate_v4(),
  guest_name text not null,
  guest_phone text not null,
  room_category text not null,
  check_in date not null,
  check_out date not null,
  adults int not null default 2,
  children int not null default 0,
  rooms_count int not null default 1,
  notes text,
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now()
);

-- 5. Verified Guest Reviews
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  guest_name text not null,
  rating int not null default 5 check (rating between 1 and 5),
  highlight text not null,
  comment text not null,
  source text not null default 'Google Review',
  featured boolean not null default true,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.site_settings enable row level security;
alter table public.rooms enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;

-- Public Read Policies
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read rooms" on public.rooms for select using (true);
create policy "Public read gallery_photos" on public.gallery_photos for select using (true);
create policy "Public read featured reviews" on public.reviews for select using (featured = true or auth.role() = 'authenticated');

-- Public can submit booking enquiries
create policy "Public insert bookings" on public.bookings for insert with check (true);

-- Authenticated Owner-Only Write Policies
create policy "Admin manage site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage rooms" on public.rooms for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage gallery_photos" on public.gallery_photos for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin read/manage bookings" on public.bookings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage reviews" on public.reviews for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
