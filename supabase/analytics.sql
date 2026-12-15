-- =============================================================================
-- LIVE BY THE QURAN (livebythequran.com) — what visitors do on the site
-- =============================================================================
-- Run in Supabase → SQL Editor, in the "darak" project (the owner's one
-- Supabase project; 15 December 2026). It touches NOTHING of Darak's: every
-- name here starts with lbq_ ("live by the quran").
--
-- WHAT IT MAKES
--   public.lbq_events   One row per thing a visitor does: a page opened, a
--                       part of a page scrolled to, something opened or
--                       clicked, a search typed, the time spent, an error.
--                       The website can only ADD rows. It cannot read,
--                       change or delete a single one — not even its own.
--   lbq_reports.*       Ready-made summaries. Readable ONLY here in the
--                       dashboard: Table Editor → schema "lbq_reports".
--                       The website's key cannot reach this schema at all.
--
-- WHAT IS NOT STORED: no name, no email, no IP address, nothing typed into a
-- form except the words typed into the site's own search boxes. A "visit"
-- is one browser tab's session (a random code that dies with the tab); a
-- returning visitor is known only by a yes/no flag the browser keeps.
--
-- WHO IS NOT COUNTED (decided in the browser, js/main.js iitwMayCount):
-- search-engine robots, test browsers, copies of the site opened anywhere
-- but livebythequran.com, and any device where a staff member is signed in.
-- Rows marked test = true come from a deliberate check (?lbq-test=1 in the
-- address) and every report below leaves them out.
-- =============================================================================

create table if not exists public.lbq_events (
  id        bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visit     text not null,              -- random per browser tab
  came_back boolean,                    -- had this browser visited before?
  event     text not null,              -- view, section, open, click, link, out,
                                        -- search, count, jump, time, error
  page      text not null,              -- e.g. /quran.html, /verse/2-255.html
  label     text,                       -- what: the title, the part, the button…
  lang      text,                       -- the site's language: en / ar
  device    text,                       -- phone / tablet / computer
  agent     text,                       -- e.g. ios-safari, android-chrome, windows-edge (+ -app)
  width     int,                        -- screen width in CSS pixels
  ref       text,                       -- where they came from (a site, or the page before)
  tz        text,                       -- the device's time zone: a rough place
  blang     text,                       -- the browser's own language, e.g. ar-EG
  secs      int,                        -- seconds the page was actually on screen
  depth     int,                        -- how far down the page they got, in %
  test      boolean not null default false,
  constraint lbq_events_sizes check (
        char_length(visit)   between 6 and 40
    and char_length(event)   between 1 and 20
    and char_length(page)    <= 200
    and coalesce(char_length(label), 0) <= 300
    and coalesce(char_length(lang),  0) <= 5
    and coalesce(char_length(device),0) <= 10
    and coalesce(char_length(agent), 0) <= 40
    and coalesce(char_length(ref),   0) <= 200
    and coalesce(char_length(tz),    0) <= 60
    and coalesce(char_length(blang), 0) <= 20
    and coalesce(width, 0) between 0 and 20000
    and coalesce(secs,  0) between 0 and 86400
    and coalesce(depth, 0) between 0 and 100
  )
);

create index if not exists lbq_events_at on public.lbq_events (created_at desc);

-- Row level security ON, and ONE rule: the website may add rows. There is no
-- rule for reading, changing or deleting, so through the website's key
-- nobody can do any of those.
alter table public.lbq_events enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies
                 where schemaname = 'public' and tablename = 'lbq_events'
                   and policyname = 'lbq: the website may add events') then
    create policy "lbq: the website may add events"
      on public.lbq_events for insert to anon, authenticated
      with check (true);
  end if;
end $$;

revoke all on public.lbq_events from anon, authenticated;
grant insert on public.lbq_events to anon, authenticated;

-- =============================================================================
-- THE REPORTS — dashboard only. Times are Cairo time.
-- =============================================================================
create schema if not exists lbq_reports;
revoke all on schema lbq_reports from public, anon, authenticated;

-- Day by day: visits, pages opened, new vs returning, phone vs computer,
-- Arabic vs English, and the average time a visit spent on the site.
create or replace view lbq_reports.days as
with v as (
  select (created_at at time zone 'Africa/Cairo')::date as day, visit, came_back,
         event, device, lang, secs
  from public.lbq_events where not test
)
select day,
       count(distinct visit)                                        as visits,
       count(distinct visit) filter (where came_back is not true)   as first_time_visits,
       count(*) filter (where event = 'view')                         as pages_opened,
       count(distinct visit) filter (where device = 'phone')        as on_phones,
       count(distinct visit) filter (where device <> 'phone')       as on_computers_tablets,
       count(distinct visit) filter (where lang = 'ar')             as reading_arabic,
       count(distinct visit) filter (where lang = 'en')             as reading_english,
       round(coalesce(sum(secs), 0)::numeric / 60
             / nullif(count(distinct visit), 0), 1)                 as avg_minutes_per_visit
from v group by day order by day desc;

-- Pages, last 30 days: how often each was opened, by how many visits, how
-- long people stayed, and how far down they read.
create or replace view lbq_reports.pages as
with e as (
  select * from public.lbq_events
  where not test and created_at > now() - interval '30 days'
),
per_visit as (
  select page, visit, sum(secs) as secs, max(depth) as depth
  from e where event = 'time' group by page, visit
)
select e.page,
       (array_agg(e.label order by e.id desc))[1]                      as title,
       count(*)                                                       as times_opened,
       count(distinct e.visit)                                      as visits,
       (select round(avg(p.secs)) from per_visit p where p.page = e.page)  as avg_seconds,
       (select round(avg(p.depth)) from per_visit p where p.page = e.page) as avg_percent_read
from e where e.event = 'view'
group by e.page order by times_opened desc;

-- What people open and press, last 30 days: parts of pages read (section),
-- folds opened (open), buttons (click), links (link / out), surahs and
-- other counted things (count), jumps to a part (jump).
create or replace view lbq_reports.what_is_opened as
select event, page, label,
       count(*)                as times,
       count(distinct visit) as visits,
       max(created_at at time zone 'Africa/Cairo') as last_time
from public.lbq_events
where not test and created_at > now() - interval '30 days'
  and event in ('section', 'open', 'click', 'link', 'out', 'count', 'jump')
group by event, page, label
order by times desc;

-- What people searched for, last 30 days, in which search box.
create or replace view lbq_reports.searches as
select label as searched, page,
       count(*)                as times,
       count(distinct visit) as visits,
       max(created_at at time zone 'Africa/Cairo') as last_time
from public.lbq_events
where not test and event = 'search' and created_at > now() - interval '30 days'
group by label, page
order by times desc, last_time desc;

-- Where visits come from, last 30 days (the first page of each visit).
create or replace view lbq_reports.sources as
with first_view as (
  select distinct on (visit) visit, ref, page
  from public.lbq_events
  where not test and event = 'view' and created_at > now() - interval '30 days'
  order by visit, id
)
select coalesce(nullif(ref, ''), '(typed in, a bookmark, or an app)') as came_from,
       count(*) as visits,
       (array_agg(page))[1] as an_example_landing_page
from first_view group by 1 order by visits desc;

-- Devices, browsers and languages, last 30 days.
create or replace view lbq_reports.devices as
select device, agent, lang as site_language,
       count(distinct visit) as visits
from public.lbq_events
where not test and event = 'view' and created_at > now() - interval '30 days'
group by device, agent, lang order by visits desc;

-- Roughly where, last 30 days: the device's time zone and the browser's
-- language (ar-EG, en-GB …). No IP address is kept, so this is all there is.
create or replace view lbq_reports.places as
select tz as time_zone, blang as browser_language,
       count(distinct visit) as visits
from public.lbq_events
where not test and event = 'view' and created_at > now() - interval '30 days'
group by tz, blang order by visits desc;

-- The latest 300 things that happened, newest first (Cairo time).
create or replace view lbq_reports.latest as
select created_at at time zone 'Africa/Cairo' as cairo_time, event, page, label,
       lang, device, agent, ref, secs, depth, visit, test
from public.lbq_events order by id desc limit 300;

-- Errors the site hit in visitors' browsers, last 30 days — to fix them.
create or replace view lbq_reports.errors as
select label as error, page, agent,
       count(*) as times,
       max(created_at at time zone 'Africa/Cairo') as last_time
from public.lbq_events
where not test and event = 'error' and created_at > now() - interval '30 days'
group by label, page, agent order by last_time desc;

revoke all on all tables in schema lbq_reports from public, anon, authenticated;

-- =============================================================================
-- ADDED THE SAME DAY — the way the site actually sends its rows
-- =============================================================================
-- A browser will not send an ordinary request with the key in a header
-- while a page is closing (it needs a CORS check first, and a closing page
-- cannot wait for one) — so "how long was this page read" was being lost
-- every time a reader moved to another page. This function takes the rows
-- as plain text, which needs no check: the site calls
--   POST /rest/v1/rpc/lbq_add?apikey=<publishable key>   (text/plain)
-- with a JSON list of rows. It runs with the CALLER's rights, so the same
-- rules apply as before: it can only add rows, 50 at a time, and every
-- size rule on the table still holds.
create or replace function public.lbq_add(text)
returns void
language sql
security invoker
set search_path = public
as $$
  insert into public.lbq_events
    (visit, came_back, event, page, label, lang, device, agent, width, ref,
     tz, blang, secs, depth, test)
  select r.visit, r.came_back, r.event, r.page, r.label, r.lang, r.device,
         r.agent, r.width, r.ref, r.tz, r.blang, r.secs, r.depth,
         coalesce(r.test, false)
  from json_populate_recordset(null::public.lbq_events, $1::json) as r
  limit 50;
$$;
revoke all on function public.lbq_add(text) from public, anon, authenticated;
grant execute on function public.lbq_add(text) to anon, authenticated;

-- "choose" (a reciter, a filter picked from a list) belongs with the rest.
create or replace view lbq_reports.what_is_opened as
select event, page, label,
       count(*)                as times,
       count(distinct visit) as visits,
       max(created_at at time zone 'Africa/Cairo') as last_time
from public.lbq_events
where not test and created_at > now() - interval '30 days'
  and event in ('section', 'open', 'click', 'choose', 'link', 'out', 'count', 'jump')
group by event, page, label
order by times desc;

-- How big the record has grown. The free plan holds 500 MB for the whole
-- project (Darak's tables included).
create or replace view lbq_reports.size as
select count(*) as rows,
       pg_size_pretty(pg_total_relation_size('public.lbq_events')) as space_used,
       min(created_at at time zone 'Africa/Cairo') as first_row,
       max(created_at at time zone 'Africa/Cairo') as last_row
from public.lbq_events;

revoke all on all tables in schema lbq_reports from public, anon, authenticated;
