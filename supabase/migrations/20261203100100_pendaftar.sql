-- =====================================================================
-- MIGRATION 2b — Login Pendaftar: pendaftaran kendiri + kelulusan pentadbir
--  • Sesiapa boleh mendaftar akaun, tetapi akaun TIADA sebarang kebenaran sehingga diluluskan.
--  • Pentadbir (admin/superadmin) meluluskan sebagai "pendaftar".
--  • Pendaftar hanya boleh mengurus: pengumuman, jadual imam, senarai imam, kalendar aktiviti.
--  • Hanya superadmin boleh memberi peranan admin/superadmin. Tiada siapa boleh mengubah peranan sendiri.
-- =====================================================================

-- 1. Maklumat pendaftaran dalam profil
alter table public.profiles add column if not exists jawatan text check (char_length(jawatan) <= 80);
alter table public.profiles add column if not exists rejected boolean not null default false;

-- Pengguna hanya boleh mengubah nama & jawatan sendiri (bukan status 'rejected')
revoke update on public.profiles from authenticated, anon;
grant update (full_name, jawatan) on public.profiles to authenticated;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, jawatan)
  values (
    new.id,
    new.email,
    left(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 120),
    left(nullif(trim(new.raw_user_meta_data ->> 'jawatan'), ''), 80)
  )
  on conflict (id) do update set email = excluded.email,
    full_name = coalesce(public.profiles.full_name, excluded.full_name),
    jawatan = coalesce(public.profiles.jawatan, excluded.jawatan);
  return new;
end $$;

-- 2. Fungsi peranan
create or replace function public.can_edit_operational() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid() and role in ('superadmin', 'admin', 'pendaftar'))
$$;

-- is_admin() kekal: superadmin & admin SAHAJA (pendaftar tidak termasuk)
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid() and role in ('superadmin', 'admin'))
$$;

grant execute on function public.can_edit_operational() to anon, authenticated;

-- 3. Polisi: jadual operasi boleh diurus oleh pendaftar, admin & superadmin
do $$
declare t text;
begin
  foreach t in array array['announcements', 'imam_profiles', 'imam_schedules', 'events'] loop
    execute format('drop policy if exists "admin_all_%1$s" on public.%1$I', t);
    execute format('drop policy if exists "staff_all_%1$s" on public.%1$I', t);
    execute format('create policy "staff_all_%1$s" on public.%1$I for all to authenticated using (public.can_edit_operational()) with check (public.can_edit_operational())', t);
  end loop;
end $$;

-- 4. Storan: pendaftar hanya boleh memuat naik ke folder poster/ dan aktiviti/
drop policy if exists "media_admin_insert" on storage.objects;
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (public.is_admin() or (public.can_edit_operational() and (storage.foldername(name))[1] in ('poster', 'aktiviti'))));
drop policy if exists "media_admin_update" on storage.objects;
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (public.is_admin() or (public.can_edit_operational() and (storage.foldername(name))[1] in ('poster', 'aktiviti'))))
  with check (bucket_id = 'media' and (public.is_admin() or (public.can_edit_operational() and (storage.foldername(name))[1] in ('poster', 'aktiviti'))));
drop policy if exists "media_admin_delete" on storage.objects;
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (public.is_admin() or (public.can_edit_operational() and (storage.foldername(name))[1] in ('poster', 'aktiviti'))));

-- 5. Profil: pentadbir boleh lihat semua (untuk kelulusan); pengguna lihat profil sendiri
drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());

-- 6. RPC pendaftaran & kelulusan
create or replace function public.list_registrations() returns table (
  user_id uuid, email text, full_name text, jawatan text, registered_at timestamptz, role text, rejected boolean
)
language sql stable security definer set search_path = public, auth as $$
  select u.id, u.email::text, p.full_name, p.jawatan, u.created_at, r.role::text, coalesce(p.rejected, false)
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join public.admin_roles r on r.user_id = u.id
  where public.is_admin()
  order by (r.role is null and not coalesce(p.rejected, false)) desc, u.created_at desc
$$;

create or replace function public.approve_registration(target_user uuid, target_role public.admin_role default 'pendaftar') returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Hanya pentadbir boleh meluluskan pendaftar.'; end if;
  if target_user = auth.uid() then raise exception 'Anda tidak boleh mengubah peranan anda sendiri.'; end if;
  if target_role <> 'pendaftar' and not public.is_superadmin() then raise exception 'Hanya superadmin boleh memberi peranan admin/superadmin.'; end if;
  if exists (select 1 from public.admin_roles where user_id = target_user and role in ('superadmin', 'admin')) and not public.is_superadmin() then
    raise exception 'Hanya superadmin boleh mengubah peranan pentadbir.';
  end if;
  insert into public.admin_roles (user_id, role, granted_by) values (target_user, target_role, auth.uid())
  on conflict (user_id) do update set role = excluded.role, granted_by = excluded.granted_by;
  update public.profiles set rejected = false where id = target_user;
end $$;

create or replace function public.reject_registration(target_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare cur public.admin_role;
begin
  if not public.is_admin() then raise exception 'Hanya pentadbir boleh menolak/menarik balik pendaftar.'; end if;
  if target_user = auth.uid() then raise exception 'Anda tidak boleh mengubah peranan anda sendiri.'; end if;
  select role into cur from public.admin_roles where user_id = target_user;
  if cur in ('superadmin', 'admin') and not public.is_superadmin() then raise exception 'Hanya superadmin boleh menarik balik peranan admin.'; end if;
  delete from public.admin_roles where user_id = target_user;
  update public.profiles set rejected = true where id = target_user;
end $$;

-- Arkib automatik: pendaftar juga dibenarkan
create or replace function public.archive_expired_announcements() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is not null and not public.can_edit_operational() then raise exception 'Tidak dibenarkan.'; end if;
  update public.announcements set status = 'archived'
  where status = 'published' and expires_at is not null and expires_at < now();
  get diagnostics n = row_count;
  return n;
end $$;

-- Status pendaftaran sendiri (untuk skrin "menunggu kelulusan")
create or replace function public.my_registration() returns table (full_name text, jawatan text, rejected boolean)
language sql stable security definer set search_path = public as $$
  select full_name, jawatan, rejected from public.profiles where id = auth.uid()
$$;

revoke all on function public.list_registrations() from public, anon;
revoke all on function public.approve_registration(uuid, public.admin_role) from public, anon;
revoke all on function public.reject_registration(uuid) from public, anon;
revoke all on function public.my_registration() from public, anon;
grant execute on function public.list_registrations() to authenticated;
grant execute on function public.approve_registration(uuid, public.admin_role) to authenticated;
grant execute on function public.reject_registration(uuid) to authenticated;
grant execute on function public.my_registration() to authenticated;
