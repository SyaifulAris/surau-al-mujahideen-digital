-- =====================================================================
-- SURAU AL-MUJAHIDEEN DIGITAL — Supabase migration (PostgreSQL)
-- Jalankan SEKALI di Supabase Dashboard → SQL Editor → New query → Run.
-- Selamat untuk dijalankan semula (idempotent) kecuali jenis ENUM sedia ada.
-- =====================================================================

-- gen_random_uuid() terbina dalam PostgreSQL 13+ (tiada sambungan tambahan diperlukan)

-- ---------------------------------------------------------------------
-- 1. JENIS (ENUM)
-- ---------------------------------------------------------------------
do $$ begin
  create type public.content_status as enum ('draft', 'pending_review', 'reviewed', 'published', 'archived');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.admin_role as enum ('superadmin', 'admin');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.prayer_slot as enum ('subuh', 'zohor', 'asar', 'maghrib', 'isyak', 'jumaat');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.audience_level as enum ('junior', 'intermediate', 'advanced', 'all');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------
-- 2. PROFIL & PERANAN PENTADBIR
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text check (char_length(full_name) <= 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.admin_role not null default 'admin',
  granted_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

-- Fungsi pengesahan peranan di pelayan (SECURITY DEFINER — tidak boleh dipintas oleh klien)
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role::text from public.admin_roles where user_id = auth.uid()
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid())
$$;

create or replace function public.is_superadmin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid() and role = 'superadmin')
$$;

-- Profil dicipta automatik apabila akaun dicipta di Supabase Auth
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.profiles (id, email) select id, email from auth.users on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- 3. FUNGSI UTILITI (cap masa & audit)
-- ---------------------------------------------------------------------
create or replace function public.touch_row() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  if tg_op = 'INSERT' then
    new.created_at := coalesce(new.created_at, now());
    new.created_by := coalesce(new.created_by, auth.uid());
  end if;
  return new;
end $$;

-- ---------------------------------------------------------------------
-- 4. JADUAL KANDUNGAN
-- ---------------------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 200),
  body text check (char_length(body) <= 5000),
  category text not null default 'Aktiviti komuniti' check (char_length(category) <= 60),
  poster_url text check (poster_url is null or poster_url ~* '^https://'),
  event_date date,
  event_time time,
  location text check (char_length(location) <= 200),
  link_url text check (link_url is null or link_url ~* '^https?://'),
  pinned boolean not null default false,
  is_emergency boolean not null default false,
  publish_at timestamptz,
  expires_at timestamptz,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint announcements_window check (expires_at is null or publish_at is null or expires_at > publish_at)
);
create index if not exists announcements_public_idx on public.announcements (status, pinned desc, created_at desc);

create table if not exists public.imam_profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 2 and 120),
  title text check (char_length(title) <= 60),
  active boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.imam_schedules (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  prayer public.prayer_slot not null,
  imam_id uuid references public.imam_profiles (id) on delete set null,
  imam_name text check (char_length(imam_name) <= 120),
  bilal_name text check (char_length(bilal_name) <= 120),
  note text check (char_length(note) <= 300),
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint imam_schedules_unique unique (date, prayer),
  constraint imam_schedules_has_imam check (imam_id is not null or imam_name is not null)
);
create index if not exists imam_schedules_date_idx on public.imam_schedules (date, status);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 200),
  description text check (char_length(description) <= 5000),
  category text not null default 'Program komuniti',
  start_date date not null,
  end_date date,
  start_time time,
  end_time time,
  location text check (char_length(location) <= 200),
  poster_url text check (poster_url is null or poster_url ~* '^https://'),
  link_url text check (link_url is null or link_url ~* '^https?://'),
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint events_dates check (end_date is null or end_date >= start_date)
);
create index if not exists events_date_idx on public.events (start_date, status);

create table if not exists public.daily_hadith (
  id uuid primary key default gen_random_uuid(),
  arabic_text text not null,
  translation text not null,
  source text not null,
  hadith_number text,
  lesson text,
  read_more_url text check (read_more_url is null or read_more_url ~* '^https?://'),
  display_date date,
  reviewed_by text,
  reviewed_at date,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists daily_hadith_date_idx on public.daily_hadith (display_date, status);

create table if not exists public.hadith_collection (
  id uuid primary key default gen_random_uuid(),
  collection text not null default 'Hadis 40 Imam Nawawi',
  number int not null check (number > 0),
  title text,
  arabic_text text,
  translation text not null,
  narrator text,
  source text,
  lessons text,
  application text,
  video_url text check (video_url is null or video_url ~* '^https?://'),
  reviewed_by text,
  reviewed_at date,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hadith_collection_unique unique (collection, number)
);

create table if not exists public.prayer_times_cache (
  zone text not null,
  date date not null,
  hijri text,
  times jsonb not null,
  source text not null default 'JAKIM e-Solat',
  fetched_at timestamptz not null default now(),
  primary key (zone, date)
);

create table if not exists public.religious_articles (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 250),
  category text not null default 'Solat',
  summary text check (char_length(summary) <= 1000),
  url text not null check (url ~* '^https?://'),
  source_name text not null default 'Pejabat Mufti Wilayah Persekutuan',
  reviewed_at date,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.video_library (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 250),
  category text not null default 'Solat',
  source_name text not null default 'Jabatan Mufti Wilayah Persekutuan',
  description text check (char_length(description) <= 1000),
  youtube_url text not null check (youtube_url ~* '^https://(www\.)?(youtube\.com|youtu\.be|m\.youtube\.com)/'),
  thumbnail_url text check (thumbnail_url is null or thumbnail_url ~* '^https://'),
  verified boolean not null default false,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.interactive_videos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 200),
  description text,
  category text not null default 'Solat',
  video_url text not null check (video_url ~* '^https://'),
  poster_url text check (poster_url is null or poster_url ~* '^https://'),
  consent_confirmed boolean not null default false,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Video yang memaparkan jemaah/kanak-kanak hanya boleh diterbitkan selepas kebenaran disahkan
  constraint interactive_videos_consent check (status <> 'published' or consent_confirmed)
);

create table if not exists public.interactive_video_questions (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.interactive_videos (id) on delete cascade,
  time_seconds numeric(8, 2) not null check (time_seconds >= 0),
  question text not null check (char_length(question) between 5 and 500),
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  answer_index int not null check (answer_index >= 0),
  explanation text,
  source text,
  sort int not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ivq_answer_in_range check (answer_index < jsonb_array_length(options))
);
create index if not exists ivq_video_idx on public.interactive_video_questions (video_id, time_seconds);

create table if not exists public.quiz_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  sort int not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  level public.audience_level not null default 'all',
  question text not null check (char_length(question) between 5 and 500),
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  answer_index int not null check (answer_index >= 0),
  explanation text,
  source text,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quiz_answer_in_range check (answer_index < jsonb_array_length(options))
);

create table if not exists public.game_levels (
  id uuid primary key default gen_random_uuid(),
  code public.audience_level not null unique,
  label text not null,
  age_range text,
  description text,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.game_scenarios (
  id uuid primary key default gen_random_uuid(),
  game text not null default 'senario' check (game in ('senario', 'teka-hadis', 'detektif', 'saf')),
  level public.audience_level not null default 'all',
  title text,
  situation text not null,
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  answer_index int not null check (answer_index >= 0),
  explanation text,
  source text,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint scenario_answer_in_range check (answer_index < jsonb_array_length(options))
);

create table if not exists public.dhikr_collection (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  arabic_text text not null,
  transliteration text,
  translation text not null,
  count_note text,
  source text not null,
  notes text,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.dua_collection (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  arabic_text text not null,
  transliteration text,
  translation text not null,
  count_note text,
  source text not null,
  notes text,
  status public.content_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.donation_settings (
  id uuid primary key default gen_random_uuid(),
  title text,
  qr_image_url text check (qr_image_url is null or qr_image_url ~* '^https://'),
  recipient_name text,
  bank_name text,
  account_number text check (account_number is null or account_number ~ '^[0-9 -]{6,30}$'),
  purpose text,
  notes text,
  verified boolean not null default false,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mosque_information (
  id uuid primary key default gen_random_uuid(),
  name text,
  address text,
  history text,
  vision text,
  mission text,
  committee jsonb check (committee is null or jsonb_typeof(committee) = 'array'),
  facilities text[],
  activities text[],
  gallery text[],
  phone text,
  email text,
  maps_url text check (maps_url is null or maps_url ~* '^https://'),
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  key text primary key check (key ~ '^[a-z0-9_]{2,60}$'),
  value jsonb,
  description text,
  is_public boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  table_name text not null,
  record_id text,
  action text not null,
  changed_by uuid,
  changed_by_email text,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_logs_created_idx on public.audit_logs (created_at desc);

-- ---------------------------------------------------------------------
-- 5. AUDIT (rekod perubahan) — tidak boleh diubah atau dipadam
-- ---------------------------------------------------------------------
create or replace function public.audit_trigger() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  rec jsonb := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
begin
  insert into public.audit_logs (table_name, record_id, action, changed_by, changed_by_email, old_data, new_data)
  values (
    tg_table_name,
    coalesce(rec ->> 'id', rec ->> 'key', rec ->> 'user_id'),
    tg_op,
    auth.uid(),
    auth.jwt() ->> 'email',
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

create or replace function public.audit_immutable() returns trigger
language plpgsql as $$
begin
  raise exception 'Rekod audit tidak boleh diubah atau dipadam.';
end $$;

drop trigger if exists audit_logs_immutable on public.audit_logs;
create trigger audit_logs_immutable before update or delete on public.audit_logs
  for each row execute function public.audit_immutable();

-- Pasang trigger cap masa + audit pada semua jadual kandungan
do $$
declare t text;
begin
  foreach t in array array[
    'announcements', 'imam_profiles', 'imam_schedules', 'events', 'daily_hadith', 'hadith_collection',
    'religious_articles', 'video_library', 'interactive_videos', 'interactive_video_questions',
    'quiz_categories', 'quiz_questions', 'game_levels', 'game_scenarios', 'dhikr_collection',
    'dua_collection', 'donation_settings', 'mosque_information', 'app_settings'
  ] loop
    execute format('drop trigger if exists touch_%1$s on public.%1$I', t);
    execute format('create trigger touch_%1$s before insert or update on public.%1$I for each row execute function public.touch_row()', t);
    execute format('drop trigger if exists audit_%1$s on public.%1$I', t);
    execute format('create trigger audit_%1$s after insert or update or delete on public.%1$I for each row execute function public.audit_trigger()', t);
  end loop;
end $$;

drop trigger if exists audit_admin_roles on public.admin_roles;
create trigger audit_admin_roles after insert or update or delete on public.admin_roles
  for each row execute function public.audit_trigger();

-- ---------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'profiles', 'admin_roles', 'announcements', 'imam_profiles', 'imam_schedules', 'events', 'daily_hadith',
    'hadith_collection', 'prayer_times_cache', 'religious_articles', 'video_library', 'interactive_videos',
    'interactive_video_questions', 'quiz_categories', 'quiz_questions', 'game_levels', 'game_scenarios',
    'dhikr_collection', 'dua_collection', 'donation_settings', 'mosque_information', 'app_settings', 'audit_logs'
  ] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- 6a. Pentadbir: akses penuh (baca/tambah/ubah/padam) pada jadual kandungan
do $$
declare t text;
begin
  foreach t in array array[
    'announcements', 'imam_profiles', 'imam_schedules', 'events', 'daily_hadith', 'hadith_collection',
    'prayer_times_cache', 'religious_articles', 'video_library', 'interactive_videos', 'interactive_video_questions',
    'quiz_categories', 'quiz_questions', 'game_levels', 'game_scenarios', 'dhikr_collection', 'dua_collection',
    'donation_settings', 'mosque_information', 'app_settings'
  ] loop
    execute format('drop policy if exists "admin_all_%1$s" on public.%1$I', t);
    execute format('create policy "admin_all_%1$s" on public.%1$I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- 6b. Orang awam: baca kandungan yang DITERBITKAN sahaja
do $$
declare t text;
begin
  foreach t in array array[
    'imam_schedules', 'events', 'daily_hadith', 'hadith_collection', 'religious_articles', 'video_library',
    'interactive_videos', 'quiz_questions', 'game_scenarios', 'dhikr_collection', 'dua_collection'
  ] loop
    execute format('drop policy if exists "public_read_%1$s" on public.%1$I', t);
    execute format('create policy "public_read_%1$s" on public.%1$I for select to anon, authenticated using (status = ''published'')', t);
  end loop;
end $$;

drop policy if exists "public_read_announcements" on public.announcements;
create policy "public_read_announcements" on public.announcements for select to anon, authenticated
  using (status in ('published', 'archived') and (publish_at is null or publish_at <= now()));

drop policy if exists "public_read_ivq" on public.interactive_video_questions;
create policy "public_read_ivq" on public.interactive_video_questions for select to anon, authenticated
  using (exists (select 1 from public.interactive_videos v where v.id = video_id and v.status = 'published'));

drop policy if exists "public_read_imam_profiles" on public.imam_profiles;
create policy "public_read_imam_profiles" on public.imam_profiles for select to anon, authenticated using (true);

drop policy if exists "public_read_donation" on public.donation_settings;
create policy "public_read_donation" on public.donation_settings for select to anon, authenticated using (verified);

drop policy if exists "public_read_mosque" on public.mosque_information;
create policy "public_read_mosque" on public.mosque_information for select to anon, authenticated using (true);

drop policy if exists "public_read_settings" on public.app_settings;
create policy "public_read_settings" on public.app_settings for select to anon, authenticated using (is_public);

drop policy if exists "public_read_prayer_cache" on public.prayer_times_cache;
create policy "public_read_prayer_cache" on public.prayer_times_cache for select to anon, authenticated using (true);

drop policy if exists "public_read_quiz_categories" on public.quiz_categories;
create policy "public_read_quiz_categories" on public.quiz_categories for select to anon, authenticated using (true);

drop policy if exists "public_read_game_levels" on public.game_levels;
create policy "public_read_game_levels" on public.game_levels for select to anon, authenticated using (true);

-- 6c. Profil: pengguna hanya melihat/mengubah profil sendiri; pentadbir boleh melihat semua
drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- 6d. Peranan pentadbir: hanya boleh DIBACA. Tiada polisi INSERT/UPDATE/DELETE —
--     perubahan hanya melalui fungsi grant_admin/revoke_admin (superadmin, bukan diri sendiri).
drop policy if exists "admin_roles_read" on public.admin_roles;
create policy "admin_roles_read" on public.admin_roles for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- 6e. Audit: pentadbir boleh membaca; tiada sesiapa boleh menulis terus (trigger sahaja)
drop policy if exists "audit_admin_read" on public.audit_logs;
create policy "audit_admin_read" on public.audit_logs for select to authenticated using (public.is_admin());
revoke insert, update, delete on public.audit_logs from anon, authenticated;
revoke insert, update, delete on public.admin_roles from anon, authenticated;

-- ---------------------------------------------------------------------
-- 7. FUNGSI RPC PENTADBIR
-- ---------------------------------------------------------------------
create or replace function public.grant_admin(target_email text, target_role public.admin_role default 'admin') returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid;
begin
  if not public.is_superadmin() then raise exception 'Hanya superadmin boleh memberi peranan pentadbir.'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(target_email));
  if uid is null then raise exception 'Akaun dengan emel ini belum wujud. Jemput pengguna melalui Supabase → Authentication dahulu.'; end if;
  if uid = auth.uid() then raise exception 'Anda tidak boleh mengubah peranan anda sendiri.'; end if;
  insert into public.admin_roles (user_id, role, granted_by) values (uid, target_role, auth.uid())
  on conflict (user_id) do update set role = excluded.role, granted_by = excluded.granted_by;
end $$;

create or replace function public.revoke_admin(target_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_superadmin() then raise exception 'Hanya superadmin boleh menarik balik peranan.'; end if;
  if target_user = auth.uid() then raise exception 'Anda tidak boleh menarik balik peranan anda sendiri.'; end if;
  delete from public.admin_roles where user_id = target_user;
end $$;

create or replace function public.list_admins() returns table (user_id uuid, email text, role text, created_at timestamptz)
language sql stable security definer set search_path = public, auth as $$
  select r.user_id, u.email::text, r.role::text, r.created_at
  from public.admin_roles r join auth.users u on u.id = r.user_id
  where public.is_admin()
  order by r.created_at
$$;

-- Arkib automatik pengumuman yang tamat tempoh
create or replace function public.archive_expired_announcements() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Tidak dibenarkan.'; end if;
  update public.announcements set status = 'archived'
  where status = 'published' and expires_at is not null and expires_at < now();
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.grant_admin(text, public.admin_role) from public, anon;
revoke all on function public.revoke_admin(uuid) from public, anon;
revoke all on function public.list_admins() from public, anon;
revoke all on function public.archive_expired_announcements() from public, anon;
grant execute on function public.grant_admin(text, public.admin_role) to authenticated;
grant execute on function public.revoke_admin(uuid) to authenticated;
grant execute on function public.list_admins() to authenticated;
grant execute on function public.archive_expired_announcements() to authenticated;
grant execute on function public.my_role() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 8. STORAN MEDIA (Supabase Storage) — muat naik oleh pentadbir sahaja, maks 5 MB, imej sahaja
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media_admin_insert" on storage.objects;
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media_admin_update" on storage.objects;
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media_admin_delete" on storage.objects;
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- ---------------------------------------------------------------------
-- 9. PENYEGERAKAN MASA NYATA (Realtime) — semua peranti dikemas kini serta-merta
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['announcements', 'imam_schedules', 'events', 'daily_hadith', 'video_library', 'religious_articles',
                           'interactive_videos', 'interactive_video_questions', 'donation_settings', 'mosque_information', 'hadith_collection'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; when undefined_object then null;
    end;
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- 10. DATA ASAS (bukan data palsu — hanya rujukan tahap & kategori)
-- ---------------------------------------------------------------------
insert into public.game_levels (code, label, age_range, description) values
  ('junior', 'Junior', '5–8 tahun', 'Asas ibadah dan adab dengan bahasa mudah'),
  ('intermediate', 'Intermediate', '9–12 tahun', 'Situasi ibadah harian dan hukum asas'),
  ('advanced', 'Advanced', '13 tahun ke atas & dewasa', 'Permasalahan fiqh dan perincian')
on conflict (code) do nothing;

insert into public.quiz_categories (name, sort) values
  ('Rukun Islam', 1), ('Rukun Iman', 2), ('Sirah', 3), ('Ibadah', 4), ('Akhlak', 5),
  ('Solat', 6), ('Puasa', 7), ('Hadis', 8), ('Zikir', 9), ('Adab di surau', 10)
on conflict (name) do nothing;

insert into public.mosque_information (name, address, email)
select 'Surau Al-Mujahideen', 'Residensi Desa Satumas, Kuala Lumpur', 'surau.almujahideen@gmail.com'
where not exists (select 1 from public.mosque_information);

-- =====================================================================
-- SELEPAS MIGRATION: lantik superadmin pertama (ganti emel). Lihat README.
--   insert into public.admin_roles (user_id, role)
--   select id, 'superadmin' from auth.users where email = 'EMEL_WAKIL_SURAU@gmail.com';
-- =====================================================================
