-- Bookings, moderated reviews and image storage. Idempotent: safe to run again.

-- ---------- Booking requests (no online payment) ----------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  kind text not null default 'tour' check (kind in ('tour', 'taxi')),
  tour_id uuid references public.tours (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null check (char_length(phone) between 6 and 30),
  travel_date date not null,
  return_date date,
  adults int not null default 1 check (adults between 1 and 100),
  children int not null default 0 check (children between 0 and 100),
  vehicle text check (vehicle is null or char_length(vehicle) <= 60),
  pickup text check (pickup is null or char_length(pickup) <= 200),
  drop_point text check (drop_point is null or char_length(drop_point) <= 200),
  hotel_category text check (hotel_category is null or char_length(hotel_category) <= 40),
  message text check (message is null or char_length(message) <= 4000),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  quoted_amount numeric(12, 2) check (quoted_amount is null or quoted_amount >= 0),
  admin_note text check (admin_note is null or char_length(admin_note) <= 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists bookings_user_idx on public.bookings (user_id);
create index if not exists bookings_status_idx on public.bookings (status);

drop trigger if exists bookings_touch on public.bookings;
create trigger bookings_touch before update on public.bookings
  for each row execute function public.touch_updated_at();

alter table public.bookings enable row level security;
grant insert on public.bookings to anon, authenticated;
grant select, update, delete on public.bookings to authenticated;

-- Anyone can request a booking; it always starts as pending with no quote.
drop policy if exists "bookings insert" on public.bookings;
create policy "bookings insert" on public.bookings for insert
  with check (
    (user_id is null or user_id = auth.uid())
    and status = 'pending' and quoted_amount is null and admin_note is null
  );
drop policy if exists "bookings read own or admin" on public.bookings;
create policy "bookings read own or admin" on public.bookings for select
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "bookings admin update" on public.bookings;
create policy "bookings admin update" on public.bookings for update
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "bookings admin delete" on public.bookings;
create policy "bookings admin delete" on public.bookings for delete using (public.is_admin());

-- Customers can cancel their own booking while it is still pending.
create or replace function public.cancel_my_booking(booking uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.bookings
     set status = 'cancelled'
   where id = booking and user_id = auth.uid() and status = 'pending';
  if not found then
    raise exception 'This booking can no longer be cancelled online.';
  end if;
end;
$$;
revoke execute on function public.cancel_my_booking(uuid) from public, anon;
grant execute on function public.cancel_my_booking(uuid) to authenticated;

-- ---------- Reviews (testimonials) with moderation ----------
alter table public.testimonials add column if not exists approved boolean not null default true;
alter table public.testimonials add column if not exists tour_id uuid references public.tours (id) on delete set null;
alter table public.testimonials add column if not exists user_id uuid references auth.users (id) on delete set null;
create index if not exists testimonials_tour_idx on public.testimonials (tour_id);

drop policy if exists "testimonials public read" on public.testimonials;
create policy "testimonials public read" on public.testimonials for select
  using (approved or user_id = auth.uid() or public.is_admin());
-- Signed-in customers can submit a review; an admin approves it before it shows.
drop policy if exists "testimonials customer insert" on public.testimonials;
create policy "testimonials customer insert" on public.testimonials for insert
  to authenticated with check (user_id = auth.uid() and approved = false);

-- Keep each tour's rating and review count in step with its approved reviews.
create or replace function public.refresh_tour_rating(target uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.tours t
     set rating = coalesce((select round(avg(r.rating)::numeric, 1) from public.testimonials r where r.tour_id = target and r.approved), null),
         reviews_count = (select count(*) from public.testimonials r where r.tour_id = target and r.approved)
   where t.id = target;
$$;
revoke execute on function public.refresh_tour_rating(uuid) from public, anon, authenticated;

create or replace function public.testimonials_rating_trigger()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op in ('UPDATE', 'DELETE') and old.tour_id is not null then
    perform public.refresh_tour_rating(old.tour_id);
  end if;
  if tg_op in ('INSERT', 'UPDATE') and new.tour_id is not null then
    perform public.refresh_tour_rating(new.tour_id);
  end if;
  return null;
end;
$$;
drop trigger if exists testimonials_rating on public.testimonials;
create trigger testimonials_rating after insert or update or delete on public.testimonials
  for each row execute function public.testimonials_rating_trigger();

-- ---------- Image storage for admin uploads ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());
