-- ═══════════════ Notifikasi waktu solat (Web Push) ═══════════════
-- Jemaah melanggan daripada apps (Tetapan / Waktu Solat). Edge Function `notifikasi-waktu-solat`
-- dipanggil oleh pg_cron setiap minit dan menghantar notifikasi tepat masuk waktu (zon WLY01).
-- Langganan tidak boleh dibaca oleh sesiapa melalui API awam — hanya melalui fungsi di bawah
-- (simpan / batal) dan oleh service role (Edge Function).

create table if not exists public.push_langganan (
  endpoint text primary key
    check (length(endpoint) < 1000 and endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)/'),
  p256dh text not null check (length(p256dh) between 80 and 100),
  auth text not null check (length(auth) between 16 and 32),
  waktu text[] not null default array['subuh', 'zohor', 'asar', 'maghrib', 'isyak']
    check (waktu <@ array['subuh', 'zohor', 'asar', 'maghrib', 'isyak'] and cardinality(waktu) > 0),
  dicipta timestamptz not null default now(),
  dikemas_kini timestamptz not null default now()
);
create index if not exists push_langganan_waktu_idx on public.push_langganan using gin (waktu);
alter table public.push_langganan enable row level security;
revoke all on public.push_langganan from anon, authenticated;

-- Rekod penghantaran: satu baris bagi setiap tarikh + waktu (menghalang hantaran berganda)
create table if not exists public.push_log (
  tarikh date not null,
  waktu text not null,
  dihantar int not null default 0,
  gagal int not null default 0,
  masa timestamptz not null default now(),
  primary key (tarikh, waktu)
);
alter table public.push_log enable row level security;
revoke all on public.push_log from anon, authenticated;
drop policy if exists "admin_read_push_log" on public.push_log;
create policy "admin_read_push_log" on public.push_log for select to authenticated using (public.is_admin());
grant select on public.push_log to authenticated;

-- Simpan / kemas kini langganan (dipanggil oleh apps dengan kunci awam)
create or replace function public.langgan_push(p_endpoint text, p_p256dh text, p_auth text, p_waktu text[] default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.push_langganan) >= 20000 then
    raise exception 'Had langganan dicapai';
  end if;
  insert into public.push_langganan (endpoint, p256dh, auth, waktu)
  values (p_endpoint, p_p256dh, p_auth, coalesce(p_waktu, array['subuh', 'zohor', 'asar', 'maghrib', 'isyak']))
  on conflict (endpoint) do update
    set p256dh = excluded.p256dh, auth = excluded.auth, waktu = excluded.waktu, dikemas_kini = now();
end;
$$;

-- Batal langganan (perlu tahu endpoint — hanya peranti itu sendiri yang tahu)
create or replace function public.henti_push(p_endpoint text)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.push_langganan where endpoint = p_endpoint;
$$;

revoke all on function public.langgan_push(text, text, text, text[]) from public;
revoke all on function public.henti_push(text) from public;
grant execute on function public.langgan_push(text, text, text, text[]) to anon, authenticated;
grant execute on function public.henti_push(text) to anon, authenticated;

-- Bilangan pelanggan (untuk papan pemuka AJK)
create or replace function public.bilangan_pelanggan_push()
returns int
language sql
security definer
set search_path = public
stable
as $$
  select case when public.is_admin() then (select count(*)::int from public.push_langganan) else null end;
$$;
revoke all on function public.bilangan_pelanggan_push() from public, anon;
grant execute on function public.bilangan_pelanggan_push() to authenticated;

-- Penjadual: panggil Edge Function setiap minit.
-- Rahsia `notifikasi_cron_secret` disimpan dalam Vault (dicipta berasingan, tidak disimpan dalam repo)
-- dan mesti sama dengan rahsia CRON_SECRET bagi Edge Function.
create extension if not exists pg_net;
create extension if not exists pg_cron;

select cron.unschedule(jobid) from cron.job where jobname = 'notifikasi-waktu-solat';
select cron.schedule(
  'notifikasi-waktu-solat',
  '* * * * *',
  $cron$
  select net.http_post(
    url := 'https://jzevcbynhrtdecieqsmm.supabase.co/functions/v1/notifikasi-waktu-solat',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'notifikasi_cron_secret')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 55000
  );
  $cron$
);

-- Buang rekod lama (log > 60 hari, respons pg_net) setiap hari jam 3 pagi waktu Malaysia (19:00 UTC)
select cron.unschedule(jobid) from cron.job where jobname = 'bersih-push-log';
select cron.schedule('bersih-push-log', '0 19 * * *', $c$ delete from public.push_log where tarikh < current_date - 60 $c$);
