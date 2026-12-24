// Ujian keselamatan RLS menggunakan PGlite (Postgres dalam WASM) dengan stub skema auth/storage Supabase.
// Jalankan: npm i -D @electric-sql/pglite@0.3 && node supabase/tests/rls.test.mjs
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
const db = new PGlite();
const q = (s, p) => db.query(s, p);
const ex = (s) => db.exec(s);
await ex(`
create role anon nologin; create role authenticated nologin; create role supabase_storage_admin nologin;
create schema auth; create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}'::jsonb, created_at timestamptz default now());
create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb->>'sub','')::uuid $$;
create or replace function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
grant usage on schema auth to anon, authenticated; grant execute on all functions in schema auth to anon, authenticated;
create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text); alter table storage.objects enable row level security;
create or replace function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
grant usage on schema storage to anon, authenticated; grant all on storage.objects to authenticated; grant execute on all functions in schema storage to anon, authenticated;
create publication supabase_realtime;
grant usage on schema public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
`);
try { await ex(readFileSync(new URL('../migrations/20261203000000_init.sql', import.meta.url), 'utf8')); } catch (e) { console.log('MIGRATION ERROR:', e.message, e.position, e.where); process.exit(1); }
// run twice to check idempotency
try { await ex(readFileSync(new URL('../migrations/20261203000000_init.sql', import.meta.url), 'utf8')); } catch (e) { console.log('MIGRATION ERROR:', e.message, e.position, e.where); process.exit(1); }
console.log('✓ Migration ran twice (idempotent)');
const M2A = readFileSync(new URL('../migrations/20261203100000_pendaftar_role.sql', import.meta.url), 'utf8');
const M2B = readFileSync(new URL('../migrations/20261203100100_pendaftar.sql', import.meta.url), 'utf8');
for (let i = 0; i < 2; i++) {
  try { await ex(M2A); await ex(M2B); } catch (e) { console.log('MIGRATION 2 ERROR:', e.message, e.position, e.where); process.exit(1); }
}
console.log('✓ Pendaftar migrations ran twice (idempotent)');
const M3 = readFileSync(new URL('../migrations/20261224100000_event_photos.sql', import.meta.url), 'utf8');
for (let i = 0; i < 2; i++) {
  try { await ex(M3); } catch (e) { console.log('MIGRATION 3 ERROR:', e.message, e.position, e.where); process.exit(1); }
}
console.log('✓ Event photos migration ran twice (idempotent)');

const SUPER = '11111111-1111-1111-1111-111111111111', USER = '22222222-2222-2222-2222-222222222222', ADMIN2 = '33333333-3333-3333-3333-333333333333';
await ex(`insert into auth.users values ('${SUPER}','super@surau.my'),('${USER}','user@x.my'),('${ADMIN2}','ajk@surau.my')`);
await ex(`insert into public.admin_roles (user_id, role) values ('${SUPER}', 'superadmin')`);
const as = async (role, sub, fn) => {
  await ex(`set role ${role}`);
  await ex(`select set_config('request.jwt.claims', '${sub ? JSON.stringify({ sub, email: sub === SUPER ? 'super@surau.my' : 'user@x.my', role }) : ''}', false)`);
  try { return await fn(); } finally { await ex('reset role'); }
};
const expectFail = async (label, fn) => { try { await fn(); console.log('✗ SHOULD FAIL:', label); process.exitCode = 1; } catch (e) { console.log('✓ blocked:', label, '—', e.message.slice(0, 70)); } };
const expectOk = async (label, fn) => { try { const r = await fn(); console.log('✓', label, r ?? ''); } catch (e) { console.log('✗ FAILED:', label, e.message); process.exitCode = 1; } };

// Superadmin creates content
await as('authenticated', SUPER, async () => {
  await expectOk('superadmin insert draft + published announcements', () => ex(`insert into announcements (title, status) values ('Draf rahsia','draft'),('Kuliah Maghrib','published')`));
  await expectOk('superadmin insert imam schedule', async () => { await ex(`insert into imam_profiles (name) values ('Ustaz Ahmad')`); await ex(`insert into imam_schedules (date, prayer, imam_name, status) values ('2026-12-03','maghrib','Ustaz Ahmad','published'),('2026-12-04','isyak','Ustaz Ali','draft')`); });
  await expectOk('superadmin grant admin to ajk@surau.my', () => ex(`select grant_admin('ajk@surau.my','admin')`));
  await expectFail('superadmin change OWN role via grant_admin', () => ex(`select grant_admin('super@surau.my','admin')`));
  await expectFail('publish interactive video without consent', () => ex(`insert into interactive_videos (title, video_url, status) values ('Video jemaah','https://example.com/a.mp4','published')`));
  await expectOk('publish interactive video WITH consent', () => ex(`insert into interactive_videos (title, video_url, status, consent_confirmed) values ('Video jemaah','https://example.com/a.mp4','published', true)`));
  await expectOk('audit log readable by admin', async () => (await q(`select count(*)::int n from audit_logs`)).rows[0].n + ' rows');
  await expectFail('admin UPDATE audit_logs', () => ex(`update audit_logs set action='X'`));
  await expectFail('admin DELETE audit_logs', () => ex(`delete from audit_logs`));
  await expectFail('admin insert admin_roles directly', () => ex(`insert into admin_roles (user_id, role) values ('${USER}','admin')`));
  await expectOk('my_role()', async () => (await q(`select my_role() r`)).rows[0].r);
});

// Anonymous public
await as('anon', null, async () => {
  await expectOk('anon sees only published announcements', async () => (await q(`select title from announcements`)).rows.map((r) => r.title).join(', '));
  await expectOk('anon sees only published imam schedule', async () => (await q(`select imam_name from imam_schedules`)).rows.map((r) => r.imam_name).join(', '));
  await expectFail('anon insert announcement', () => ex(`insert into announcements (title,status) values ('Hack','published')`));
  const upd = await q(`update announcements set title='Hacked' returning id`);
  console.log(upd.rows.length === 0 ? '✓ blocked: anon update (0 rows affected)' : '✗ anon update succeeded');
  const del = await q(`delete from imam_schedules returning id`);
  console.log(del.rows.length === 0 ? '✓ blocked: anon delete (0 rows affected)' : '✗ anon delete succeeded');
  await expectFail('anon read audit_logs', async () => { const r = await q(`select * from audit_logs`); if (r.rows.length === 0) throw new Error('0 rows visible'); });
  await expectFail('anon call grant_admin', () => ex(`select grant_admin('user@x.my','superadmin')`));
  await expectOk('anon donation (none verified) rows', async () => (await q(`select count(*)::int n from donation_settings`)).rows[0].n);
});

// Logged-in non-admin user
await as('authenticated', USER, async () => {
  await expectFail('non-admin grant self admin', () => ex(`select grant_admin('user@x.my','superadmin')`));
  await expectFail('non-admin insert admin_roles', () => ex(`insert into admin_roles (user_id, role) values ('${USER}','superadmin')`));
  await expectFail('non-admin insert announcement', () => ex(`insert into announcements (title,status) values ('Spam','published')`));
  await expectOk('non-admin sees no drafts', async () => (await q(`select count(*)::int n from announcements where status='draft'`)).rows[0].n);
  await expectOk('non-admin my_role()', async () => String((await q(`select my_role() r`)).rows[0].r));
});

// Second admin (non-super)
await as('authenticated', ADMIN2, async () => {
  await expectOk('admin can edit content', () => ex(`update announcements set pinned = true where title='Kuliah Maghrib'`));
  await expectFail('admin (non-super) revoke superadmin', () => ex(`select revoke_admin('${SUPER}')`));
});
await as('authenticated', SUPER, async () => {
  await expectOk('archive_expired_announcements()', async () => { await ex(`update announcements set expires_at = now() - interval '1 day', publish_at = now() - interval '3 day' where title='Kuliah Maghrib'`); return (await q(`select archive_expired_announcements() n`)).rows[0].n + ' archived'; });
  await expectOk('audit trail sample', async () => (await q(`select action, table_name, changed_by_email from audit_logs order by id desc limit 3`)).rows.map((r) => `${r.action}/${r.table_name}/${r.changed_by_email}`).join(' | '));
});

// ===================== PENDAFTAR (registrar) =====================
const REG = '44444444-4444-4444-4444-444444444444', REG2 = '55555555-5555-5555-5555-555555555555';
await ex(`insert into auth.users (id, email, raw_user_meta_data) values ('${REG}','bilal@surau.my','{"full_name":"Bilal Hamid","jawatan":"Bilal"}'),('${REG2}','spam@x.my','{"full_name":"Orang Luar"}')`);
await expectOk('profile auto-created with name & jawatan', async () => { const r = (await q(`select full_name, jawatan from profiles where id='${REG}'`)).rows[0]; return `${r.full_name} / ${r.jawatan}`; });
await as('authenticated', REG, async () => {
  await expectOk('new registrant has no role', async () => String((await q(`select my_role() r`)).rows[0].r));
  await expectFail('unapproved registrant insert announcement', () => ex(`insert into announcements (title,status) values ('Belum lulus','published')`));
  await expectFail('registrant approve self', () => ex(`select approve_registration('${REG}','pendaftar')`));
  await expectFail('registrant list registrations (should see 0)', async () => { const r = await q(`select * from list_registrations()`); if (r.rows.length === 0) throw new Error('0 rows'); });
  await expectOk('my_registration()', async () => JSON.stringify((await q(`select * from my_registration()`)).rows[0]));
  await expectFail('registrant set own rejected flag', () => ex(`update profiles set rejected = false where id='${REG}'`));
});
await as('authenticated', ADMIN2, async () => {
  await expectOk('admin lists registrations', async () => (await q(`select email, role from list_registrations()`)).rows.map((r) => `${r.email}:${r.role ?? 'menunggu'}`).join(', '));
  await expectOk('admin approves bilal as pendaftar', () => ex(`select approve_registration('${REG}','pendaftar')`));
  await expectFail('admin (non-super) grants admin role', () => ex(`select approve_registration('${REG2}','admin')`));
  await expectFail('admin (non-super) demotes superadmin', () => ex(`select approve_registration('${SUPER}','pendaftar')`));
  await expectOk('admin rejects spam registration', () => ex(`select reject_registration('${REG2}')`));
});
await as('authenticated', REG, async () => {
  await expectOk('pendaftar my_role()', async () => (await q(`select my_role() r`)).rows[0].r);
  await expectOk('pendaftar insert announcement', () => ex(`insert into announcements (title,status) values ('Gotong-royong Sabtu','published')`));
  await expectOk('pendaftar sees drafts (for editing)', async () => (await q(`select count(*)::int n from announcements where status='draft'`)).rows[0].n + ' draft');
  await expectOk('pendaftar update imam schedule', () => ex(`update imam_schedules set imam_name='Ustaz Ali', status='published' where prayer='isyak'`));
  await expectOk('pendaftar add imam profile', () => ex(`insert into imam_profiles (name) values ('Ustaz Karim')`));
  await expectOk('pendaftar add event', () => ex(`insert into events (title, start_date, status) values ('Kuliah Dhuha', current_date + 2, 'published')`));
  await expectOk('pendaftar archive expired', async () => (await q(`select archive_expired_announcements() n`)).rows[0].n + ' archived');
  await expectOk('pendaftar upload poster', () => ex(`insert into storage.objects (bucket_id, name) values ('media','poster/a.jpg')`));
  await expectFail('pendaftar upload to thumbnail/ folder', () => ex(`insert into storage.objects (bucket_id, name) values ('media','thumbnail/a.jpg')`));
  await expectFail('pendaftar insert daily_hadith', () => ex(`insert into daily_hadith (arabic_text, translation, source, status) values ('x','y','z','published')`));
  await expectFail('pendaftar edit donation settings', () => ex(`insert into donation_settings (bank_name, verified) values ('X', true)`));
  const upd = await q(`update mosque_information set name='Hacked' returning 1`);
  console.log(upd.rows.length === 0 ? '✓ blocked: pendaftar update mosque_information (0 rows)' : '✗ pendaftar updated mosque_information'); if (upd.rows.length) process.exitCode = 1;
  await expectFail('pendaftar read audit_logs', async () => { const r = await q(`select * from audit_logs`); if (r.rows.length === 0) throw new Error('0 rows visible'); });
  await expectFail('pendaftar approve others', () => ex(`select approve_registration('${REG2}','pendaftar')`));
  await expectFail('pendaftar grant_admin', () => ex(`select grant_admin('spam@x.my','admin')`));
  await expectFail('pendaftar insert admin_roles directly', () => ex(`insert into admin_roles (user_id, role) values ('${REG}','superadmin')`));
  await expectOk('pendaftar may update own name', () => ex(`update profiles set full_name='Bilal Hamid bin Ali' where id='${REG}'`));
});
await as('authenticated', REG2, async () => {
  await expectOk('rejected user sees rejected flag', async () => String((await q(`select rejected from my_registration()`)).rows[0].rejected));
  await expectFail('rejected user insert event', () => ex(`insert into events (title, start_date, status) values ('Spam event', current_date, 'published')`));
});
await as('authenticated', ADMIN2, async () => {
  await expectOk('admin revokes pendaftar', () => ex(`select reject_registration('${REG}')`));
});
await as('authenticated', REG, async () => {
  await expectFail('revoked pendaftar insert announcement', () => ex(`insert into announcements (title,status) values ('Selepas tarik balik','published')`));
});
await as('authenticated', SUPER, async () => {
  await expectOk('superadmin promotes registrant to admin', () => ex(`select approve_registration('${REG2}','admin')`));
  await expectOk('audit trail of pendaftar changes', async () => (await q(`select count(*)::int n from audit_logs where changed_by='${REG}'`)).rows[0].n + ' rows by pendaftar');
});

// --- Arkib aktiviti + album gambar (seed FB) ---
{
  const SEED = readFileSync(new URL('../seed/aktiviti-facebook-2024-2026.sql', import.meta.url), 'utf8');
  await ex('reset role');
  await ex(SEED); await ex(SEED); // boleh dijalankan semula tanpa pendua
  const r = (await db.query(`select count(*)::int n, count(*) filter (where cardinality(photos) > 0)::int berfoto, coalesce(sum(cardinality(photos)),0)::int foto from public.events where link_url like '%facebook.com%'`)).rows[0];
  console.log(r.n === 27 && r.berfoto === 24 && r.foto === 88 ? '✓ seed arkib: 27 aktiviti, 24 beralbum, 88 gambar' : '✗ seed arkib salah ' + JSON.stringify(r)); if (!(r.n === 27 && r.foto === 88)) process.exitCode = 1;
  await expectFail('photos javascript: URL', () => db.query(`insert into public.events (title, start_date, photos) values ('Ujian foto', '2026-01-01', array['javascript:alert(1)'])`));
  await expectFail('photos http (bukan https)', () => db.query(`insert into public.events (title, start_date, photos) values ('Ujian foto', '2026-01-01', array['http://x.com/a.jpg'])`));
  await expectFail('photos > 24', () => db.query(`insert into public.events (title, start_date, photos) select 'Ujian foto', '2026-01-01', array_agg('images/a' || g || '.jpg') from generate_series(1,25) g`));
  await expectOk('photos https + relatif', async () => (await db.query(`insert into public.events (title, start_date, photos) values ('Ujian foto', '2026-01-01', array['images/aktiviti/x.jpg','https://jzevcbynhrtdecieqsmm.supabase.co/storage/v1/object/public/media/aktiviti/a.jpg']) returning cardinality(photos) n`)).rows[0].n);
  const anon = await as('anon', null, async () => (await db.query(`select count(*)::int n from public.events where cardinality(photos) > 0`)).rows[0].n);
  console.log(anon >= 24 ? '✓ anon boleh baca album aktiviti terbit' : '✗ anon tidak nampak album'); if (anon < 24) process.exitCode = 1;
}

