-- =====================================================================
-- Project Passion — Supabase schema (Phase 2)
-- Run in the Supabase SQL editor, or save as a migration:
--   supabase migration new init && paste this file && supabase db push
--
-- Security model
--   * Visitors (anon) can read ONLY published articles whose publish time
--     has passed. Drafts, scheduled and archived posts are invisible to them,
--     enforced by Row Level Security in the database (not by the frontend).
--   * Staff roles live in public.profiles and are checked server-side via
--     SECURITY DEFINER helpers. Users cannot change their own role.
--   * Visitors may INSERT newsletter sign-ups and contact messages, but can
--     never read them back.
--   * The service-role key bypasses RLS: use it only in trusted server code,
--     never in the browser.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------
create type public.article_status as enum ('draft', 'scheduled', 'published', 'archived');
create type public.article_type   as enum ('news', 'feature', 'longform', 'interview', 'opinion', 'guide');
create type public.staff_role     as enum ('admin', 'editor', 'author');
create type public.subscriber_status as enum ('pending', 'active', 'unsubscribed');

-- ---------------------------------------------------------------------
-- Shared trigger: keep updated_at current
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------------
-- Authors (public bylines; not necessarily login accounts)
-- ---------------------------------------------------------------------
create table public.authors (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (char_length(name) between 1 and 120),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  profile_image text,
  designation   text not null default '',
  biography     text not null default '',
  social_links  jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Profiles: one row per auth user who can sign in to the admin
-- ---------------------------------------------------------------------
create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  role         public.staff_role not null default 'author',
  author_id    uuid references public.authors (id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Role helpers. SECURITY DEFINER so policies can read profiles without
-- recursive RLS checks; search_path pinned to prevent hijacking.
create or replace function public.current_staff_role()
returns public.staff_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid())
$$;

create or replace function public.is_editor()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role in ('admin', 'editor') from public.profiles where id = auth.uid()), false)
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false)
$$;

-- ---------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------
create table public.categories (
  id              uuid primary key default gen_random_uuid(),
  name            text not null check (char_length(name) between 1 and 80),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description     text not null default '',
  image           text,
  display_order   integer not null default 0,
  seo_title       text,
  seo_description text,
  created_at      timestamptz not null default now()
);
create index categories_display_order_idx on public.categories (display_order);

-- ---------------------------------------------------------------------
-- Tags
-- ---------------------------------------------------------------------
create table public.tags (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 60),
  slug       text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Articles
-- ---------------------------------------------------------------------
create table public.articles (
  id                    uuid primary key default gen_random_uuid(),
  title                 text not null check (char_length(title) between 1 and 200),
  slug                  text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  excerpt               text not null default '' check (char_length(excerpt) <= 400),
  content               text not null default '',            -- Markdown subset (see src/lib/content/markdown.ts)
  article_type          public.article_type not null default 'feature',
  featured_image        text not null default '',
  featured_image_alt    text not null default '',
  featured_image_width  integer not null default 1600 check (featured_image_width > 0),
  featured_image_height integer not null default 1000 check (featured_image_height > 0),
  image_caption         text,
  image_credit          text,
  category_id           uuid not null references public.categories (id) on delete restrict,
  author_id             uuid not null references public.authors (id) on delete restrict,
  status                public.article_status not null default 'draft',
  is_featured           boolean not null default false,
  is_trending           boolean not null default false,
  is_editors_pick       boolean not null default false,
  published_at          timestamptz,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  seo_title             text check (char_length(seo_title) <= 70),
  seo_description       text check (char_length(seo_description) <= 170),
  canonical_url         text,
  og_image              text,
  no_index              boolean not null default false,
  reading_time          integer check (reading_time > 0),
  view_count            bigint not null default 0,
  -- The Blueprint only: which kind of project an interview covers (null for every other story).
  project_type          text check (project_type in ('restaurant', 'hotel')),
  created_by            uuid references auth.users (id) on delete set null,
  search_vector         tsvector generated always as (
                          setweight(to_tsvector('english'::regconfig, coalesce(title, '')), 'A') ||
                          setweight(to_tsvector('english'::regconfig, coalesce(excerpt, '')), 'B') ||
                          setweight(to_tsvector('english'::regconfig, coalesce(content, '')), 'C')
                        ) stored,
  -- A published or scheduled article must have a publish time.
  constraint articles_publish_time_required
    check (status in ('draft', 'archived') or published_at is not null)
);
create trigger articles_updated_at before update on public.articles
  for each row execute function public.set_updated_at();

create index articles_public_feed_idx on public.articles (published_at desc) where status = 'published';
create index articles_category_idx    on public.articles (category_id, published_at desc);
create index articles_author_idx      on public.articles (author_id, published_at desc);
create index articles_project_type_idx on public.articles (project_type, published_at desc) where project_type is not null;
create index articles_featured_idx    on public.articles (published_at desc) where is_featured;
create index articles_trending_idx    on public.articles (view_count desc) where is_trending;
create index articles_search_idx      on public.articles using gin (search_vector);

-- ---------------------------------------------------------------------
-- Article ↔ tag
-- ---------------------------------------------------------------------
create table public.article_tags (
  article_id uuid not null references public.articles (id) on delete cascade,
  tag_id     uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);
create index article_tags_tag_idx on public.article_tags (tag_id);

-- ---------------------------------------------------------------------
-- Newsletter subscribers
-- ---------------------------------------------------------------------
create table public.newsletter_subscribers (
  id               uuid primary key default gen_random_uuid(),
  email            text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' and char_length(email) <= 254),
  name             text check (char_length(name) <= 100),
  status           public.subscriber_status not null default 'pending',
  source           text,
  consent_given_at timestamptz not null,
  confirmed_at     timestamptz,
  unsubscribed_at  timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create unique index newsletter_subscribers_email_key on public.newsletter_subscribers (lower(email));
create trigger newsletter_subscribers_updated_at before update on public.newsletter_subscribers
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Contact messages
-- ---------------------------------------------------------------------
create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 100),
  email      text not null check (char_length(email) <= 254),
  subject    text not null check (char_length(subject) <= 100),
  message    text not null check (char_length(message) between 20 and 5000),
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Article views (raw events; aggregate into articles.view_count)
-- Keep this table small on the free tier: aggregate and prune regularly.
-- ---------------------------------------------------------------------
create table public.article_views (
  id         bigint generated always as identity primary key,
  article_id uuid not null references public.articles (id) on delete cascade,
  viewed_at  timestamptz not null default now()
);
create index article_views_article_idx on public.article_views (article_id, viewed_at desc);

-- Records a view for a published article only. Called from a server route.
create or replace function public.record_article_view(p_slug text)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  select id into v_id from public.articles
   where slug = p_slug and status = 'published' and published_at <= now();
  if v_id is null then return; end if;
  insert into public.article_views (article_id) values (v_id);
  update public.articles set view_count = view_count + 1 where id = v_id;
end $$;
revoke all on function public.record_article_view(text) from public;
grant execute on function public.record_article_view(text) to anon, authenticated;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.authors                enable row level security;
alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.tags                   enable row level security;
alter table public.articles               enable row level security;
alter table public.article_tags           enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.article_views          enable row level security;

-- Articles: public sees published + due; staff see everything.
create policy "Public can read published articles" on public.articles
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy "Staff can read all articles" on public.articles
  for select to authenticated using (public.is_staff());
create policy "Editors can insert articles" on public.articles
  for insert to authenticated with check (public.is_editor());
create policy "Authors can insert their own drafts" on public.articles
  for insert to authenticated
  with check (
    public.current_staff_role() = 'author' and status = 'draft'
    and author_id = (select author_id from public.profiles where id = auth.uid())
  );
create policy "Editors can update articles" on public.articles
  for update to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Authors can update their own drafts" on public.articles
  for update to authenticated
  using (
    public.current_staff_role() = 'author' and status = 'draft'
    and author_id = (select author_id from public.profiles where id = auth.uid())
  )
  with check (status = 'draft');
create policy "Admins can delete articles" on public.articles
  for delete to authenticated using (public.is_admin());

-- Taxonomy & bylines: public read, editors write.
create policy "Public can read categories" on public.categories for select to anon, authenticated using (true);
create policy "Editors manage categories"  on public.categories for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Public can read tags"       on public.tags for select to anon, authenticated using (true);
create policy "Editors manage tags"        on public.tags for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Public can read authors"    on public.authors for select to anon, authenticated using (true);
create policy "Editors manage authors"     on public.authors for all to authenticated using (public.is_editor()) with check (public.is_editor());

create policy "Public can read tags of published articles" on public.article_tags
  for select to anon, authenticated
  using (exists (select 1 from public.articles a where a.id = article_id and a.status = 'published' and a.published_at <= now()));
create policy "Staff can read all article tags" on public.article_tags for select to authenticated using (public.is_staff());
create policy "Editors manage article tags" on public.article_tags for all to authenticated using (public.is_editor()) with check (public.is_editor());

-- Profiles: read own; admins manage. No one can self-promote.
create policy "Users read own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "Admins read all profiles" on public.profiles for select to authenticated using (public.is_admin());
create policy "Admins manage profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Newsletter: anyone may sign up (as pending); only admins can read or change.
create policy "Anyone can subscribe" on public.newsletter_subscribers
  for insert to anon, authenticated
  with check (status = 'pending' and confirmed_at is null and unsubscribed_at is null);
create policy "Admins manage subscribers" on public.newsletter_subscribers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Contact: anyone may send; staff can read and mark handled.
create policy "Anyone can send a message" on public.contact_messages
  for insert to anon, authenticated with check (handled = false);
create policy "Staff read messages" on public.contact_messages for select to authenticated using (public.is_staff());
create policy "Editors update messages" on public.contact_messages for update to authenticated using (public.is_editor());

-- Views: written only through record_article_view(); staff can read.
create policy "Staff read views" on public.article_views for select to authenticated using (public.is_staff());

-- =====================================================================
-- Storage: public "media" bucket for article images
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "Public can view media" on storage.objects
  for select to anon, authenticated using (bucket_id = 'media');
create policy "Staff can upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_staff());
create policy "Staff can update media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_staff());
create policy "Editors can delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_editor());

-- =====================================================================
-- Variation 2 (hospitality edition) feature tables
-- Public can read published rows; editors manage; visitors may only submit
-- supplier listing requests (never read them back).
-- =====================================================================
create type public.opening_status as enum ('Opened', 'Opening soon', 'Under construction', 'Announced');

create table public.hotel_openings (
  id               uuid primary key default gen_random_uuid(),
  hotel_name       text not null,
  group_name       text not null,
  location         text not null,
  rooms            integer not null check (rooms > 0),
  segment          text not null,
  project_type     text not null check (project_type in ('New build', 'Conversion', 'Renovation')),
  status           public.opening_status not null default 'Announced',
  expected_opening text not null default '',
  article_id       uuid references public.articles (id) on delete set null,
  is_published     boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index hotel_openings_status_idx on public.hotel_openings (status) where is_published;
create trigger hotel_openings_updated_at before update on public.hotel_openings for each row execute function public.set_updated_at();

create table public.appointments (
  id            uuid primary key default gen_random_uuid(),
  person_name   text not null,
  new_role      text not null,
  company       text not null,
  previous_role text not null default '',
  location      text not null default '',
  photo         text,
  announced_at  date not null,
  is_published  boolean not null default false,
  created_at    timestamptz not null default now()
);
create index appointments_announced_idx on public.appointments (announced_at desc) where is_published;

create table public.suppliers (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category      text not null,
  summary       text not null default '',
  services      text[] not null default '{}',
  headquarters  text not null default '',
  contact_email text not null,
  website       text,
  logo          text,
  is_featured   boolean not null default false,
  is_published  boolean not null default false,
  created_at    timestamptz not null default now()
);
create index suppliers_category_idx on public.suppliers (category) where is_published;

create table public.supplier_listing_requests (
  id         uuid primary key default gen_random_uuid(),
  company    text not null check (char_length(company) between 1 and 160),
  email      text not null check (char_length(email) <= 254),
  category   text not null,
  summary    text not null check (char_length(summary) between 20 and 2000),
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.events (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  type         text not null check (type in ('Webinar', 'Conference', 'Awards', 'Roundtable')),
  starts_at    timestamptz not null,
  ends_at      timestamptz not null,
  location     text not null default 'Online',
  summary      text not null default '',
  topics       text[] not null default '{}',
  register_url text,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  constraint events_time_order check (ends_at >= starts_at)
);
create index events_starts_idx on public.events (starts_at) where is_published;

create table public.magazine_issues (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  label         text not null,
  theme         text not null,
  cover_image   text not null,
  editor_letter text not null default '',
  contents      jsonb not null default '[]'::jsonb, -- [{title, section, page, article_slug}]
  published_at  date not null,
  is_published  boolean not null default false,
  created_at    timestamptz not null default now()
);

create table public.job_listings (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  employer     text not null,
  location     text not null,
  department   text not null,
  contract     text not null check (contract in ('Full-time', 'Part-time', 'Seasonal')),
  summary      text not null default '',
  apply_email  text,
  apply_url    text,
  posted_at    date not null default current_date,
  expires_at   date,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  constraint job_listings_apply_method check (apply_email is not null or apply_url is not null)
);
create index job_listings_posted_idx on public.job_listings (posted_at desc) where is_published;

alter table public.hotel_openings            enable row level security;
alter table public.appointments              enable row level security;
alter table public.suppliers                 enable row level security;
alter table public.supplier_listing_requests enable row level security;
alter table public.events                    enable row level security;
alter table public.magazine_issues           enable row level security;
alter table public.job_listings              enable row level security;

create policy "Public reads published openings"  on public.hotel_openings  for select to anon, authenticated using (is_published);
create policy "Public reads published moves"     on public.appointments    for select to anon, authenticated using (is_published);
create policy "Public reads published suppliers" on public.suppliers       for select to anon, authenticated using (is_published);
create policy "Public reads published events"    on public.events          for select to anon, authenticated using (is_published);
create policy "Public reads published issues"    on public.magazine_issues for select to anon, authenticated using (is_published);
create policy "Public reads live jobs"           on public.job_listings    for select to anon, authenticated
  using (is_published and (expires_at is null or expires_at >= current_date));

create policy "Staff read all openings"  on public.hotel_openings  for select to authenticated using (public.is_staff());
create policy "Staff read all moves"     on public.appointments    for select to authenticated using (public.is_staff());
create policy "Staff read all suppliers" on public.suppliers       for select to authenticated using (public.is_staff());
create policy "Staff read all events"    on public.events          for select to authenticated using (public.is_staff());
create policy "Staff read all issues"    on public.magazine_issues for select to authenticated using (public.is_staff());
create policy "Staff read all jobs"      on public.job_listings    for select to authenticated using (public.is_staff());

create policy "Editors manage openings"  on public.hotel_openings  for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Editors manage moves"     on public.appointments    for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Editors manage suppliers" on public.suppliers       for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Editors manage events"    on public.events          for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Editors manage issues"    on public.magazine_issues for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "Editors manage jobs"      on public.job_listings    for all to authenticated using (public.is_editor()) with check (public.is_editor());

create policy "Anyone can request a listing" on public.supplier_listing_requests
  for insert to anon, authenticated with check (handled = false);
create policy "Staff read listing requests" on public.supplier_listing_requests
  for select to authenticated using (public.is_staff());
create policy "Editors update listing requests" on public.supplier_listing_requests
  for update to authenticated using (public.is_editor());
