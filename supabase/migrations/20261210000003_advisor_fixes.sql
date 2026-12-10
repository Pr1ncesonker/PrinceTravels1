-- Fixes from the Supabase Security Advisor. Safe to run again.

-- Fixed search path for the updated_at helper.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Newsletter sign-ups: require a sensible email instead of "allow anything".
drop policy if exists "newsletter insert" on public.newsletter_subscribers;
create policy "newsletter insert" on public.newsletter_subscribers for insert
  with check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$');

-- Trigger-only functions: nobody needs to call these through the API.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.testimonials_rating_trigger() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
do $$
begin
  if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
             where n.nspname = 'public' and p.proname = 'rls_auto_enable') then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end;
$$;

-- Kept on purpose:
--   is_admin()          row-level security policies call it for every visitor; it only answers "am I an admin?"
--   cancel_my_booking() signed-in customers cancel their own pending booking
--   set_user_role()     checks inside that the caller is an admin
