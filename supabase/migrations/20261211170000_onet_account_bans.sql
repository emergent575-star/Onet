-- Account suspensions. Only the database owner (Supabase dashboard / SQL) can set these:
-- users have no UPDATE grant on these columns.
--   Ban for 30 days:  update public.profiles set banned_at = now(), banned_until = now() + interval '30 days', ban_reason = 'abuse' where handle = 'someone';
--   Permanent ban:    update public.profiles set banned_at = now(), banned_until = null, ban_reason = 'spam' where handle = 'someone';
--   Lift a ban:       update public.profiles set banned_at = null, banned_until = null, ban_reason = null where handle = 'someone';
alter table public.profiles
  add column banned_at timestamptz,
  add column banned_until timestamptz,
  add column ban_reason text check (ban_reason in ('abuse','violence','child_safety','private_info','spam','impersonation','synthetic_media','copyright','sensitive','security'));

create or replace function public.is_banned(uid uuid) returns boolean
language sql stable set search_path = '' as $$
  select coalesce((select p.banned_at is not null and (p.banned_until is null or p.banned_until > now())
                   from public.profiles p where p.id = uid), false);
$$;

-- Restrictive policies: AND-ed with the existing ones, so a banned account can't write anything.
create policy "not banned" on public.posts     as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.likes     as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.reposts   as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.bookmarks as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.follows   as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.messages  as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
create policy "not banned" on public.profiles  as restrictive for update to authenticated using (not public.is_banned((select auth.uid())));
create policy "not banned upload" on storage.objects as restrictive for insert to authenticated with check (not public.is_banned((select auth.uid())));
