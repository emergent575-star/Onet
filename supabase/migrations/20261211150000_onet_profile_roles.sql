-- Staff roles shown as badges. Users can't set this themselves: profile updates
-- are limited by column grants to name, bio, location, website, avatar_url, banner_url, color.
alter table public.profiles add column role text check (role in ('owner', 'staff'));
-- Give someone a badge from the SQL editor, e.g.:
--   update public.profiles set verified = true, role = 'owner' where handle = 'taytay';
