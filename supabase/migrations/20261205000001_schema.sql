-- PrinceTravels schema. Written to be idempotent: safe to run on every deploy.

create extension if not exists "pgcrypto";

-- ---------- Core tables ----------
create table if not exists public.app_config (
  key text primary key,
  value text not null
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  country text not null,
  region text,
  description text,
  image_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  destination_id uuid references public.destinations (id) on delete set null,
  category text not null default 'adventure',
  summary text,
  description text,
  duration_days int not null default 1 check (duration_days > 0),
  price numeric(12, 2) not null default 0 check (price >= 0),
  old_price numeric(12, 2),
  group_size int default 12,
  difficulty text default 'Easy',
  rating numeric(2, 1) default 4.5,
  reviews_count int default 0,
  image_url text,
  gallery text[] not null default '{}',
  highlights text[] not null default '{}',
  includes text[] not null default '{}',
  excludes text[] not null default '{}',
  itinerary jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists tours_destination_idx on public.tours (destination_id);
create index if not exists tours_category_idx on public.tours (category);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text,
  quote text not null,
  rating int not null default 5 check (rating between 1 and 5),
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  content text,
  cover_url text,
  author text default 'PrinceTravels Team',
  published_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid references public.tours (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (phone is null or char_length(phone) <= 30),
  travel_date date,
  travellers int check (travellers is null or travellers between 1 and 100),
  message text check (message is null or char_length(message) <= 4000),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);
create index if not exists enquiries_user_idx on public.enquiries (user_id);

create table if not exists public.wishlist (
  user_id uuid not null references auth.users (id) on delete cascade,
  tour_id uuid not null references public.tours (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, tour_id)
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 3 and 200),
  created_at timestamptz not null default now()
);

-- ---------- Helpers ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  admin_email text;
begin
  select value into admin_email from public.app_config where key = 'admin_email';
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case when admin_email is not null and lower(new.email) = lower(admin_email) then 'admin' else 'customer' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists tours_touch on public.tours;
create trigger tours_touch before update on public.tours
  for each row execute function public.touch_updated_at();

-- ---------- Row level security ----------
alter table public.app_config enable row level security;
alter table public.profiles enable row level security;
alter table public.destinations enable row level security;
alter table public.tours enable row level security;
alter table public.testimonials enable row level security;
alter table public.posts enable row level security;
alter table public.enquiries enable row level security;
alter table public.wishlist enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Explicit table privileges (RLS policies below still decide which rows).
grant usage on schema public to anon, authenticated;
grant select on public.destinations, public.tours, public.testimonials, public.posts to anon, authenticated;
grant insert, update, delete on public.destinations, public.tours, public.testimonials, public.posts to authenticated;
grant insert on public.enquiries, public.newsletter_subscribers to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant select on public.newsletter_subscribers to authenticated;
grant select, insert, delete on public.wishlist to authenticated;
grant select on public.profiles to authenticated;
revoke all on public.app_config from anon, authenticated;

-- app_config: no policies → no client access.

-- profiles
drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "profiles admin update" on public.profiles;
create policy "profiles admin update" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());
-- Customers may only edit name and phone, never their role.
revoke update on public.profiles from authenticated, anon;
grant update (full_name, phone) on public.profiles to authenticated;

-- Public catalogue tables
drop policy if exists "destinations public read" on public.destinations;
create policy "destinations public read" on public.destinations for select using (true);
drop policy if exists "destinations admin write" on public.destinations;
create policy "destinations admin write" on public.destinations for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "tours public read" on public.tours;
create policy "tours public read" on public.tours for select using (published or public.is_admin());
drop policy if exists "tours admin write" on public.tours;
create policy "tours admin write" on public.tours for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "testimonials public read" on public.testimonials;
create policy "testimonials public read" on public.testimonials for select using (true);
drop policy if exists "testimonials admin write" on public.testimonials;
create policy "testimonials admin write" on public.testimonials for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "posts public read" on public.posts;
create policy "posts public read" on public.posts for select using (true);
drop policy if exists "posts admin write" on public.posts;
create policy "posts admin write" on public.posts for all
  using (public.is_admin()) with check (public.is_admin());

-- enquiries: anyone can submit; customers see their own; admins see and manage all
drop policy if exists "enquiries insert" on public.enquiries;
create policy "enquiries insert" on public.enquiries for insert
  with check ((user_id is null or user_id = auth.uid()) and status = 'new');
drop policy if exists "enquiries read own or admin" on public.enquiries;
create policy "enquiries read own or admin" on public.enquiries for select
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "enquiries admin update" on public.enquiries;
create policy "enquiries admin update" on public.enquiries for update
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "enquiries admin delete" on public.enquiries;
create policy "enquiries admin delete" on public.enquiries for delete using (public.is_admin());

-- wishlist: own rows only
drop policy if exists "wishlist own" on public.wishlist;
create policy "wishlist own" on public.wishlist for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- newsletter: anyone can subscribe; only admins can read
drop policy if exists "newsletter insert" on public.newsletter_subscribers;
create policy "newsletter insert" on public.newsletter_subscribers for insert with check (true);
drop policy if exists "newsletter admin read" on public.newsletter_subscribers;
create policy "newsletter admin read" on public.newsletter_subscribers for select using (public.is_admin());

-- Role changes go through this function (column grants block direct role updates).
create or replace function public.set_user_role(target uuid, new_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'admins only';
  end if;
  if new_role not in ('customer', 'admin') then
    raise exception 'invalid role';
  end if;
  if target = auth.uid() and new_role <> 'admin' then
    raise exception 'you cannot remove your own admin role';
  end if;
  update public.profiles set role = new_role where id = target;
end;
$$;
revoke execute on function public.set_user_role(uuid, text) from public, anon;
grant execute on function public.set_user_role(uuid, text) to authenticated;
