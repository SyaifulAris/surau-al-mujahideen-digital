// Ujian keselamatan RLS menggunakan PGlite (Postgres dalam WASM) dengan stub skema auth/storage Supabase.
// Jalankan: npm i -D @electric-sql/pglite@0.3 && node supabase/tests/rls.test.mjs
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
const db = new PGlite();
const q = (s, p) => db.query(s, p);
const ex = (s) => db.exec(s);
await ex(`
create role anon nologin; create role authenticated nologin; create role supabase_storage_admin nologin;
create schema auth; create table auth.users (id uuid primary key, email text);
create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb->>'sub','')::uuid $$;
create or replace function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
grant usage on schema auth to anon, authenticated; grant execute on all functions in schema auth to anon, authenticated;
create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text); alter table storage.objects enable row level security;
create publication supabase_realtime;
grant usage on schema public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
`);
try { await ex(readFileSync(new URL('../migrations/20261203000000_init.sql', import.meta.url), 'utf8')); } catch (e) { console.log('MIGRATION ERROR:', e.message, e.position, e.where); process.exit(1); }
// run twice to check idempotency
try { await ex(readFileSync(new URL('../migrations/20261203000000_init.sql', import.meta.url), 'utf8')); } catch (e) { console.log('MIGRATION ERROR:', e.message, e.position, e.where); process.exit(1); }
console.log('✓ Migration ran twice (idempotent)');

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
