-- Simple flood protection for the public forms (bookings, enquiries, newsletter).
-- The site's forms also have a hidden trap field for bots; these limits also
-- cover anyone posting straight to the database API with the public key.

create or replace function public.limit_public_inserts()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent_same int;
  recent_all int;
begin
  if public.is_admin() then
    return new;
  end if;

  execute format(
    'select count(*) from public.%I where created_at > now() - interval ''10 minutes''',
    tg_table_name
  ) into recent_all;
  if recent_all >= 60 then
    raise exception 'Too many requests right now. Please try again in a few minutes.' using errcode = 'P0001';
  end if;

  execute format(
    'select count(*) from public.%I where lower(email) = lower($1) and created_at > now() - interval ''1 hour''',
    tg_table_name
  ) using new.email into recent_same;
  if recent_same >= 5 then
    raise exception 'Too many requests from this email. Please try again later or WhatsApp us.' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists bookings_limit on public.bookings;
create trigger bookings_limit before insert on public.bookings
  for each row execute function public.limit_public_inserts();

drop trigger if exists enquiries_limit on public.enquiries;
create trigger enquiries_limit before insert on public.enquiries
  for each row execute function public.limit_public_inserts();

drop trigger if exists newsletter_limit on public.newsletter_subscribers;
create trigger newsletter_limit before insert on public.newsletter_subscribers
  for each row execute function public.limit_public_inserts();

-- Customer reviews: at most 3 per account per day.
create or replace function public.limit_reviews()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.user_id is not null and not public.is_admin() and (
    select count(*) from public.testimonials where user_id = new.user_id and created_at > now() - interval '1 day'
  ) >= 3 then
    raise exception 'You can post up to 3 reviews a day.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists testimonials_limit on public.testimonials;
create trigger testimonials_limit before insert on public.testimonials
  for each row execute function public.limit_reviews();

revoke execute on function public.limit_public_inserts() from public, anon, authenticated;
revoke execute on function public.limit_reviews() from public, anon, authenticated;
