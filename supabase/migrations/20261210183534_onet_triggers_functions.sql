revoke insert on public.posts from anon, authenticated;
grant insert (author_id, text, image_url, reply_to) on public.posts to authenticated;
revoke insert on public.reports from authenticated;
grant insert (post_id, profile_id, reason) on public.reports to authenticated;
revoke insert on public.messages from authenticated;
grant insert (recipient_id, text) on public.messages to authenticated;

-- New auth user -> profile (handle + name from sign-up metadata)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  h text := coalesce(new.raw_user_meta_data->>'handle', '');
  colors text[] := array['#2b4bff','#7856ff','#f91880','#00ba7c','#ff7a00','#1d9bf0','#e0245e','#17bf63','#794bc4','#f45d22'];
begin
  if h !~ '^[A-Za-z0-9_]{3,15}$' then
    h := 'user' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into public.profiles (id, handle, name, color)
  values (new.id, h,
          left(coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), h), 50),
          colors[1 + floor(random() * array_length(colors, 1))::int]);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Counters + notifications
create or replace function public.on_like() returns trigger
language plpgsql security definer set search_path = '' as $$
declare a uuid;
begin
  if tg_op = 'INSERT' then
    update public.posts set like_count = like_count + 1 where id = new.post_id returning author_id into a;
    if a is not null and a <> new.user_id then
      insert into public.notifications (user_id, actor_id, type, post_id) values (a, new.user_id, 'like', new.post_id);
    end if;
    return new;
  else
    update public.posts set like_count = greatest(like_count - 1, 0) where id = old.post_id;
    delete from public.notifications where type = 'like' and actor_id = old.user_id and post_id = old.post_id;
    return old;
  end if;
end $$;
create trigger likes_count after insert or delete on public.likes for each row execute function public.on_like();

create or replace function public.on_repost() returns trigger
language plpgsql security definer set search_path = '' as $$
declare a uuid;
begin
  if tg_op = 'INSERT' then
    update public.posts set repost_count = repost_count + 1 where id = new.post_id returning author_id into a;
    if a is not null and a <> new.user_id then
      insert into public.notifications (user_id, actor_id, type, post_id) values (a, new.user_id, 'repost', new.post_id);
    end if;
    return new;
  else
    update public.posts set repost_count = greatest(repost_count - 1, 0) where id = old.post_id;
    delete from public.notifications where type = 'repost' and actor_id = old.user_id and post_id = old.post_id;
    return old;
  end if;
end $$;
create trigger reposts_count after insert or delete on public.reposts for each row execute function public.on_repost();

create or replace function public.on_follow() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    update public.profiles set followers_count = followers_count + 1 where id = new.followee_id;
    update public.profiles set following_count = following_count + 1 where id = new.follower_id;
    insert into public.notifications (user_id, actor_id, type) values (new.followee_id, new.follower_id, 'follow');
    return new;
  else
    update public.profiles set followers_count = greatest(followers_count - 1, 0) where id = old.followee_id;
    update public.profiles set following_count = greatest(following_count - 1, 0) where id = old.follower_id;
    delete from public.notifications where type = 'follow' and actor_id = old.follower_id and user_id = old.followee_id;
    return old;
  end if;
end $$;
create trigger follows_count after insert or delete on public.follows for each row execute function public.on_follow();

-- Blocking someone also removes follows in both directions
create or replace function public.on_block() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.follows where (follower_id = new.blocker_id and followee_id = new.blocked_id)
                                or (follower_id = new.blocked_id and followee_id = new.blocker_id);
  return new;
end $$;
create trigger blocks_unfollow after insert on public.blocks for each row execute function public.on_block();

create or replace function public.on_post() returns trigger
language plpgsql security definer set search_path = '' as $$
declare pa uuid; m record;
begin
  if tg_op = 'INSERT' then
    update public.profiles set posts_count = posts_count + 1 where id = new.author_id;
    if new.reply_to is not null then
      update public.posts set reply_count = reply_count + 1 where id = new.reply_to returning author_id into pa;
      if pa is not null and pa <> new.author_id then
        insert into public.notifications (user_id, actor_id, type, post_id) values (pa, new.author_id, 'reply', new.id);
      end if;
    end if;
    for m in
      select distinct p.id from public.profiles p
      where p.handle in (select (regexp_matches(new.text, '@([A-Za-z0-9_]{3,15})', 'g'))[1])
        and p.id <> new.author_id and p.id is distinct from pa
      limit 10
    loop
      insert into public.notifications (user_id, actor_id, type, post_id) values (m.id, new.author_id, 'mention', new.id);
    end loop;
    return new;
  else
    update public.profiles set posts_count = greatest(posts_count - 1, 0) where id = old.author_id;
    if old.reply_to is not null then
      update public.posts set reply_count = greatest(reply_count - 1, 0) where id = old.reply_to;
    end if;
    return old;
  end if;
end $$;
create trigger posts_count after insert or delete on public.posts for each row execute function public.on_post();

-- RPCs
create or replace function public.bump_views(post_ids uuid[]) returns void
language sql security definer set search_path = '' as $$
  update public.posts set views = views + 1 where id = any(post_ids[1:50]);
$$;

create or replace function public.trending_hashtags(lim int default 10)
returns table (tag text, posts bigint)
language sql stable set search_path = '' as $$
  select '#' || min(t.tag) as tag, count(*) as posts
  from (select (regexp_matches(p.text, '#([A-Za-z0-9_]{1,50})', 'g'))[1] as tag
        from public.posts p where p.created_at > now() - interval '7 days') t
  group by lower(t.tag) order by count(*) desc limit least(lim, 30);
$$;

create or replace function public.handle_available(h text) returns boolean
language sql stable security definer set search_path = '' as $$
  select h ~ '^[A-Za-z0-9_]{3,15}$' and not exists (select 1 from public.profiles where handle = h::extensions.citext);
$$;

create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from storage.objects where bucket_id = 'media' and owner_id = auth.uid()::text;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.on_like() from public, anon, authenticated;
revoke execute on function public.on_repost() from public, anon, authenticated;
revoke execute on function public.on_follow() from public, anon, authenticated;
revoke execute on function public.on_block() from public, anon, authenticated;
revoke execute on function public.on_post() from public, anon, authenticated;
revoke execute on function public.bump_views(uuid[]) from public, anon;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.bump_views(uuid[]) to authenticated;
grant execute on function public.delete_my_account() to authenticated;
grant execute on function public.trending_hashtags(int) to anon, authenticated;
grant execute on function public.handle_available(text) to anon, authenticated;

-- Realtime
alter publication supabase_realtime add table public.posts, public.notifications, public.messages;

-- Storage for photos (avatars, banners, post images)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif']);
create policy "upload own media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "delete own media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = (select auth.uid())::text);
