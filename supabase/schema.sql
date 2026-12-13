-- Portfolio CMS: tables, row level security and file storage.
-- Paste into the Supabase SQL Editor and run once, then run seed.sql.
-- Safe to run again. Keep in step with src/lib/content-schema.ts.

-- The only account allowed to write. This must match ADMIN_EMAIL in your environment.
create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'email' = 'indrajit93388@gmail.com', false)
$$;

create table if not exists public.site_profile (
  id integer primary key default 1 check (id = 1),
  name text not null,
  role text not null,
  focus text not null default '',
  headline_top text not null,
  headline_bottom text not null,
  bio text not null,
  location text not null,
  email text not null,
  phone text not null default '',
  status_text text not null default '',
  is_available boolean not null default true,
  experience_start_date date not null,
  profile_image_url text not null default '',
  resume_url text not null default '',
  contact_intro text not null default '',
  doodle_text text not null default '',
  footer_name text not null
);

create table if not exists public.hero_stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  accent_color text not null default 'white'
    check (accent_color in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  sort_order integer not null default 0
);

create table if not exists public.bento_cards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null default '',
  link_url text not null default '',
  design_preset text not null default 'solid'
    check (design_preset in ('solid', 'glass', 'split', 'minimal')),
  color_preset text not null default 'orange'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  icon_name text not null default '',
  sort_order integer not null default 0
);

create table if not exists public.featured_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null default '',
  description text not null,
  problem text not null default '',
  architecture text not null default '', -- one point per line
  outcomes text[] not null default '{}',
  impact_metric text not null default '',
  impact_label text not null default '',
  extra_metrics jsonb not null default '[]' check (jsonb_typeof(extra_metrics) = 'array'),
  tech_tags text[] not null default '{}',
  categories text[] not null default '{}'
    check (categories <@ array['ai-fullstack', 'backend-cloud']),
  cover_image_url text not null default '',
  mockup_preset text not null default 'pipeline'
    check (mockup_preset in ('pipeline', 'modernize', 'plugins', 'agent')),
  design_preset text not null default 'split'
    check (design_preset in ('solid', 'glass', 'split', 'minimal')),
  color_preset text not null default 'orange'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  live_url text not null default '',
  github_url text not null default '',
  is_visible boolean not null default true,
  sort_order integer not null default 0
);

create table if not exists public.github_repo_overrides (
  repo_name text primary key,
  custom_title text not null default '',
  custom_description text not null default '',
  is_hidden boolean not null default false,
  is_pinned boolean not null default false,
  sort_order integer -- null keeps the default order, by last update
);

create table if not exists public.github_achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  tier text not null default '',
  description text not null default '',
  icon_name text not null default '',
  color_preset text not null default 'purple'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  badge_url text not null default '',
  sort_order integer not null default 0
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  client_name text not null default '',
  role text not null,
  location text not null default '',
  start_date date not null,
  end_date date,
  is_current boolean not null default false,
  summary text not null default '',
  color_preset text not null default 'orange'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  impact_metrics jsonb not null default '[]' check (jsonb_typeof(impact_metrics) = 'array'),
  tech_tags text[] not null default '{}',
  bullets text[] not null default '{}',
  sort_order integer not null default 0
);

create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon_name text not null default '',
  color_preset text not null default 'orange'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  skills text[] not null default '{}',
  sort_order integer not null default 0
);

create table if not exists public.impact_cards (
  id uuid primary key default gen_random_uuid(),
  metric text not null,
  label text not null,
  subtext text not null default '',
  color_preset text not null default 'green'
    check (color_preset in ('orange', 'green', 'purple', 'red', 'dark', 'white')),
  icon_name text not null default '',
  sort_order integer not null default 0
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  date_label text not null default '',
  credential_url text not null default '',
  icon_name text not null default '',
  sort_order integer not null default 0
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  period text not null default '',
  score text not null default '',
  coursework text[] not null default '{}',
  sort_order integer not null default 0
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  label text not null,
  url text not null,
  icon_name text not null,
  is_visible boolean not null default true,
  sort_order integer not null default 0
);

-- Everyone can read published rows. Only the admin can read hidden rows or write anything.
do $$
declare
  t text;
begin
  foreach t in array array[
    'site_profile', 'hero_stats', 'bento_cards', 'featured_projects', 'github_repo_overrides',
    'github_achievements', 'experiences', 'skill_categories', 'impact_cards', 'certifications',
    'education', 'social_links'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);

    execute format('drop policy if exists "Public read" on public.%I', t);
    execute format(
      'create policy "Public read" on public.%I for select to anon, authenticated using (%s)',
      t,
      case when t in ('featured_projects', 'social_links')
        then 'is_visible or (select public.is_admin())'
        else 'true'
      end
    );

    execute format('drop policy if exists "Admin insert" on public.%I', t);
    execute format(
      'create policy "Admin insert" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "Admin update" on public.%I', t);
    execute format(
      'create policy "Admin update" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "Admin delete" on public.%I', t);
    execute format(
      'create policy "Admin delete" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
  end loop;
end $$;

-- Files. The bucket is public, so anyone with a file's address can open it.
-- The app also checks each upload: PDF up to 5 MB, images up to 4 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-assets', 'portfolio-assets', true, 5242880,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Portfolio admin manages files" on storage.objects;
create policy "Portfolio admin manages files" on storage.objects
  for all to authenticated
  using (bucket_id = 'portfolio-assets' and (select public.is_admin()))
  with check (bucket_id = 'portfolio-assets' and (select public.is_admin()));
