create extension if not exists citext with schema extensions;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle extensions.citext not null unique check (handle ~ '^[A-Za-z0-9_]{3,15}$'),
  name text not null check (char_length(name) between 1 and 50),
  bio text not null default '' check (char_length(bio) <= 160),
  location text not null default '' check (char_length(location) <= 30),
  website text not null default '' check (char_length(website) <= 100),
  avatar_url text,
  banner_url text,
  color text not null default '#2b4bff',
  verified boolean not null default false,
  followers_count int not null default 0,
  following_count int not null default 0,
  posts_count int not null default 0,
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  text text not null default '' check (char_length(text) <= 280),
  image_url text,
  reply_to uuid references public.posts(id) on delete cascade,
  like_count int not null default 0,
  repost_count int not null default 0,
  reply_count int not null default 0,
  views int not null default 0,
  created_at timestamptz not null default now(),
  check (char_length(trim(text)) > 0 or image_url is not null)
);
create index posts_created_idx on public.posts (created_at desc);
create index posts_author_idx on public.posts (author_id, created_at desc);
create index posts_reply_idx on public.posts (reply_to, created_at);

create table public.likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);
create index likes_post_idx on public.likes (post_id);

create table public.reposts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);
create index reposts_post_idx on public.reposts (post_id);
create index reposts_created_idx on public.reposts (created_at desc);

create table public.bookmarks (
  user_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);
create index bookmarks_post_idx on public.bookmarks (post_id);

create table public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  followee_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followee_id),
  check (follower_id <> followee_id)
);
create index follows_followee_idx on public.follows (followee_id);

create table public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index blocks_blocked_idx on public.blocks (blocked_id);

create table public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  post_id uuid references public.posts(id) on delete set null,
  profile_id uuid references public.profiles(id) on delete set null,
  reason text not null check (char_length(reason) <= 500),
  created_at timestamptz not null default now()
);
create index reports_reporter_idx on public.reports (reporter_id);
create index reports_post_idx on public.reports (post_id);
create index reports_profile_idx on public.reports (profile_id);

create type public.note_type as enum ('like','repost','follow','reply','mention');
create table public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid not null references public.profiles(id) on delete cascade,
  type public.note_type not null,
  post_id uuid references public.posts(id) on delete cascade,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications (user_id, created_at desc);
create index notifications_actor_idx on public.notifications (actor_id);
create index notifications_post_idx on public.notifications (post_id);

create table public.messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  text text not null check (char_length(trim(text)) between 1 and 2000),
  read boolean not null default false,
  created_at timestamptz not null default now(),
  check (sender_id <> recipient_id)
);
create index messages_sender_idx on public.messages (sender_id, created_at desc);
create index messages_recipient_idx on public.messages (recipient_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;
alter table public.reposts enable row level security;
alter table public.bookmarks enable row level security;
alter table public.follows enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
alter table public.notifications enable row level security;
alter table public.messages enable row level security;

create policy "profiles readable" on public.profiles for select to anon, authenticated using (true);
create policy "update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "posts readable" on public.posts for select to anon, authenticated using (true);
create policy "create own posts" on public.posts for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "delete own posts" on public.posts for delete to authenticated using ((select auth.uid()) = author_id);
create policy "likes readable" on public.likes for select to authenticated using (true);
create policy "like as self" on public.likes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "unlike as self" on public.likes for delete to authenticated using ((select auth.uid()) = user_id);
create policy "reposts readable" on public.reposts for select to authenticated using (true);
create policy "repost as self" on public.reposts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "unrepost as self" on public.reposts for delete to authenticated using ((select auth.uid()) = user_id);
create policy "own bookmarks" on public.bookmarks for select to authenticated using ((select auth.uid()) = user_id);
create policy "add bookmark" on public.bookmarks for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "remove bookmark" on public.bookmarks for delete to authenticated using ((select auth.uid()) = user_id);
create policy "follows readable" on public.follows for select to authenticated using (true);
create policy "follow as self" on public.follows for insert to authenticated with check ((select auth.uid()) = follower_id);
create policy "unfollow as self" on public.follows for delete to authenticated using ((select auth.uid()) = follower_id);
create policy "own blocks" on public.blocks for select to authenticated using ((select auth.uid()) = blocker_id);
create policy "block as self" on public.blocks for insert to authenticated with check ((select auth.uid()) = blocker_id);
create policy "unblock as self" on public.blocks for delete to authenticated using ((select auth.uid()) = blocker_id);
create policy "file reports" on public.reports for insert to authenticated with check ((select auth.uid()) = reporter_id);
create policy "own notifications" on public.notifications for select to authenticated using ((select auth.uid()) = user_id);
create policy "mark notifications read" on public.notifications for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "read own messages" on public.messages for select to authenticated using ((select auth.uid()) in (sender_id, recipient_id));
create policy "send messages" on public.messages for insert to authenticated with check (
  (select auth.uid()) = sender_id
  and not exists (select 1 from public.blocks b where b.blocker_id = recipient_id and b.blocked_id = sender_id)
);
create policy "mark messages read" on public.messages for update to authenticated using ((select auth.uid()) = recipient_id) with check ((select auth.uid()) = recipient_id);

revoke update on public.profiles from anon, authenticated;
grant update (name, bio, location, website, avatar_url, banner_url, color) on public.profiles to authenticated;
revoke update on public.posts from anon, authenticated;
revoke update on public.notifications from anon, authenticated;
grant update (read) on public.notifications to authenticated;
revoke update on public.messages from anon, authenticated;
grant update (read) on public.messages to authenticated;
revoke insert on public.profiles from anon, authenticated;
revoke insert (like_count, repost_count, reply_count, views) on public.posts from anon, authenticated;
revoke all on public.reports from anon;
revoke all on public.notifications from anon;
revoke all on public.messages from anon;
revoke all on public.bookmarks from anon;
revoke all on public.blocks from anon;
