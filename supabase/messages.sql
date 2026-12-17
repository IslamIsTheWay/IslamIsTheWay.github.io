-- =============================================================================
-- LIVE BY THE QURAN (livebythequran.com) — visitors' messages
-- =============================================================================
-- Run in Supabase → SQL Editor, in the "darak" project (17 December 2026).
-- Like supabase/analytics.sql it touches NOTHING of Darak's: every name here
-- starts with lbq_. (Darak has its own "messages", "staff" and
-- "staff_sessions" tables in public. These are different tables.)
--
-- WHY. Until 17 December 2026 the message form at the foot of every page
-- opened the visitor's mail app and kept a copy on the visitor's own phone.
-- A message reached the owner only if the visitor then pressed Send in that
-- app, and the staff page could list only what had been sent from the very
-- device it was opened on. The owner, that day: "Why does it give me this
-- picture like it's not connected?" Now every message is saved HERE the
-- moment the visitor presses Send, and the staff page reads them from here.
--
-- WHAT IT MAKES
--   public.lbq_messages   One row per message. Through the website's key
--                         nobody can read, change or delete a row directly.
--   lbq_private.*         The staff check and the reading keys. The
--                         website's key cannot reach this schema at all.
--   lbq_reports.messages  The same messages, for reading in the dashboard:
--                         Table Editor → schema lbq_reports → messages.
--   Five functions are the only doors:
--     lbq_message(text)               the form ADDS a message; nothing else
--     lbq_staff_open(text)            {"user","pass"} → a reading key
--     lbq_staff_messages(text)        key → the messages, newest first
--     lbq_staff_message_delete(text)  {"key","id"} → deletes one message
--     lbq_staff_close(text)           key → that key stops working (sign out)
--   Each takes its argument as plain text, like lbq_add, so a browser sends
--   it without asking the server first (no CORS check).
--
-- THE STAFF CHECK is login.html's own: sha256(salt + ":" + password), with
-- the same salt and hash, so the same password opens both. The page checks
-- it in the browser; this checks it again HERE, where nobody can skip it.
-- Only the main admin account is listed. IF THE PASSWORD IS EVER CHANGED in
-- login.html, put the new pair here as well:
--   update lbq_private.staff set salt = '…', hash = '…'
--    where username = 'Islam.younis.2026';
-- A reading key is 48 random hex characters. Only its sha256 is kept here.
-- It works until 12 hours after it was last used (the staff sign-in's own
-- rule). After 10 wrong passwords in 15 minutes, from anyone, the check
-- rests for 15 minutes.
--
-- A FLOOD GUARD: at most 30 messages in any 10 minutes and 300 in a day,
-- from everyone together. Past that the form opens the visitor's mail app
-- instead, the way it worked before, so nothing is lost.
--
-- TEST ROWS: a message sent from a tab opened with ?lbq-test=1 is marked
-- test = true, and the staff page labels it as a test.
-- =============================================================================

create table if not exists public.lbq_messages (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text,                 -- as the visitor typed it (optional)
  reply_to   text,                 -- an email or phone to answer on (optional)
  message    text not null,
  page       text,                 -- the page it was sent from, e.g. /quran.html
  lang       text,                 -- the site's language at the time: en / ar
  device     text,                 -- phone / tablet / computer
  test       boolean not null default false,
  constraint lbq_messages_sizes check (
        char_length(message) between 1 and 5000
    and coalesce(char_length(name), 0)     <= 120
    and coalesce(char_length(reply_to), 0) <= 200
    and coalesce(char_length(page), 0)     <= 200
    and coalesce(char_length(lang), 0)     <= 5
    and coalesce(char_length(device), 0)   <= 10
  )
);
create index if not exists lbq_messages_at on public.lbq_messages (created_at desc);

-- Row level security ON and NO rule at all: through the website's key the
-- table cannot be touched. Only the functions below (which run as the
-- table's owner) read or write it.
alter table public.lbq_messages enable row level security;
revoke all on public.lbq_messages from public, anon, authenticated;

create schema if not exists lbq_private;
revoke all on schema lbq_private from public, anon, authenticated;

create table if not exists lbq_private.staff (
  username text primary key,
  salt     text not null,
  hash     text not null          -- sha256(salt || ':' || password), hex
);
create table if not exists lbq_private.keys (
  key_hash   text primary key,    -- sha256 of the key; the key is never kept
  username   text not null,
  expires_at timestamptz not null,
  only_test  boolean not null default false   -- a key for a check: test rows only
);
create table if not exists lbq_private.tries (
  at timestamptz not null default now(),
  ok boolean not null
);
-- No rule on these either: only the functions below, run as the owner.
alter table lbq_private.staff enable row level security;
alter table lbq_private.keys  enable row level security;
alter table lbq_private.tries enable row level security;
revoke all on all tables in schema lbq_private from public, anon, authenticated;

-- The main admin account: the same pair as in login.html.
insert into lbq_private.staff (username, salt, hash) values
  ('Islam.younis.2026', 'b186fbf1a0c50bbca9831b5e',
   'b5833adc01fa957cf297d70817243018af98f41a688641a0985dfb1e232c8c2d')
on conflict (username) do update set salt = excluded.salt, hash = excluded.hash;

-- -----------------------------------------------------------------------------
-- The form adds a message. Answers {"ok":true,"id":N} once the row is saved.
-- -----------------------------------------------------------------------------
create or replace function public.lbq_message(text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  r      json;
  msg    text;
  new_id bigint;
begin
  begin
    r := $1::json;
  exception when others then
    return json_build_object('ok', false);
  end;
  msg := left(regexp_replace(coalesce(r->>'message', ''), '^\s+|\s+$', '', 'g'), 5000);
  if msg = '' then
    return json_build_object('ok', false);
  end if;
  if (select count(*) from public.lbq_messages
       where created_at > now() - interval '10 minutes') >= 30
  or (select count(*) from public.lbq_messages
       where created_at > now() - interval '1 day') >= 300 then
    return json_build_object('ok', false, 'busy', true);
  end if;
  insert into public.lbq_messages (name, reply_to, message, page, lang, device, test)
  values (nullif(left(btrim(coalesce(r->>'name', '')), 120), ''),
          nullif(left(btrim(coalesce(r->>'reply_to', '')), 200), ''),
          msg,
          left(r->>'page', 200),
          left(r->>'lang', 5),
          left(r->>'device', 10),
          coalesce(r->>'test', '') = 'true')
  returning id into new_id;
  return json_build_object('ok', true, 'id', new_id);
end
$$;

-- -----------------------------------------------------------------------------
-- Staff sign-in for reading: {"user","pass"} → {"ok":true,"key":"…"}.
-- -----------------------------------------------------------------------------
create or replace function public.lbq_staff_open(text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  r json;
  s lbq_private.staff%rowtype;
  k text;
begin
  begin
    r := $1::json;
  exception when others then
    return json_build_object('ok', false);
  end;
  if (select count(*) from lbq_private.tries
       where not ok and at > now() - interval '15 minutes') >= 10 then
    return json_build_object('ok', false, 'wait', true);
  end if;
  select * into s from lbq_private.staff where username = r->>'user';
  if not found
     or encode(extensions.digest(s.salt || ':' || coalesce(r->>'pass', ''), 'sha256'), 'hex') <> s.hash then
    insert into lbq_private.tries (ok) values (false);
    return json_build_object('ok', false);
  end if;
  insert into lbq_private.tries (ok) values (true);
  delete from lbq_private.tries where at < now() - interval '1 day';
  delete from lbq_private.keys where expires_at < now();
  k := encode(extensions.gen_random_bytes(24), 'hex');
  insert into lbq_private.keys (key_hash, username, expires_at)
  values (encode(extensions.digest(k, 'sha256'), 'hex'), s.username, now() + interval '12 hours');
  return json_build_object('ok', true, 'key', k);
end
$$;

-- -----------------------------------------------------------------------------
-- With a key: every message, newest first (the latest 1000).
-- -----------------------------------------------------------------------------
create or replace function public.lbq_staff_messages(text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  k lbq_private.keys%rowtype;
begin
  select * into k from lbq_private.keys
   where key_hash = encode(extensions.digest(coalesce($1, ''), 'sha256'), 'hex')
     and expires_at > now();
  if not found then
    return json_build_object('ok', false);
  end if;
  if not k.only_test then
    update lbq_private.keys set expires_at = now() + interval '12 hours'
     where key_hash = k.key_hash;
  end if;
  return json_build_object('ok', true, 'messages', coalesce((
    select json_agg(json_build_object(
             'id', m.id, 'at', m.created_at, 'name', m.name, 'reply_to', m.reply_to,
             'message', m.message, 'page', m.page, 'lang', m.lang,
             'device', m.device, 'test', m.test) order by m.id desc)
      from (select * from public.lbq_messages x
             where (not k.only_test) or x.test
             order by x.id desc limit 1000) m
  ), '[]'::json));
end
$$;

-- -----------------------------------------------------------------------------
-- With a key: delete one message. {"key","id"} → {"ok":true,"deleted":1}.
-- -----------------------------------------------------------------------------
create or replace function public.lbq_staff_message_delete(text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  r    json;
  k    lbq_private.keys%rowtype;
  gone int;
begin
  begin
    r := $1::json;
  exception when others then
    return json_build_object('ok', false);
  end;
  if coalesce(r->>'id', '') !~ '^[0-9]{1,18}$' then
    return json_build_object('ok', false);
  end if;
  select * into k from lbq_private.keys
   where key_hash = encode(extensions.digest(coalesce(r->>'key', ''), 'sha256'), 'hex')
     and expires_at > now();
  if not found then
    return json_build_object('ok', false);
  end if;
  delete from public.lbq_messages x
   where x.id = (r->>'id')::bigint and ((not k.only_test) or x.test);
  get diagnostics gone = row_count;
  return json_build_object('ok', true, 'deleted', gone);
end
$$;

-- -----------------------------------------------------------------------------
-- Sign out: the key stops working at once.
-- -----------------------------------------------------------------------------
create or replace function public.lbq_staff_close(text)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from lbq_private.keys
   where key_hash = encode(extensions.digest(coalesce($1, ''), 'sha256'), 'hex');
$$;

revoke all on function public.lbq_message(text)              from public, anon, authenticated;
revoke all on function public.lbq_staff_open(text)           from public, anon, authenticated;
revoke all on function public.lbq_staff_messages(text)       from public, anon, authenticated;
revoke all on function public.lbq_staff_message_delete(text) from public, anon, authenticated;
revoke all on function public.lbq_staff_close(text)          from public, anon, authenticated;
grant execute on function public.lbq_message(text)              to anon, authenticated;
grant execute on function public.lbq_staff_open(text)           to anon, authenticated;
grant execute on function public.lbq_staff_messages(text)       to anon, authenticated;
grant execute on function public.lbq_staff_message_delete(text) to anon, authenticated;
grant execute on function public.lbq_staff_close(text)          to anon, authenticated;

-- The messages in the dashboard too (Cairo time, newest first).
create or replace view lbq_reports.messages as
select id, created_at at time zone 'Africa/Cairo' as cairo_time,
       name, reply_to, message, page, lang, device, test
from public.lbq_messages order by id desc;
revoke all on all tables in schema lbq_reports from public, anon, authenticated;

notify pgrst, 'reload schema';
