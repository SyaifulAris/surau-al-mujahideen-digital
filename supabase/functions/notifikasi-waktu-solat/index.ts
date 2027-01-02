// ═══════════════ Edge Function: notifikasi-waktu-solat ═══════════════
// Dipanggil oleh pg_cron setiap minit (header x-cron-secret). Apabila masuk waktu Subuh/Zohor/Asar/
// Maghrib/Isyak (zon WLY01, Kuala Lumpur), hantar Web Push kepada semua pelanggan yang memilih waktu itu.
// Juga menyokong {"uji": "<endpoint>"} — hantar notifikasi ujian kepada satu langganan sedia ada.
// Web Push: RFC 8291 (aes128gcm) + RFC 8292 (VAPID), dilaksana dengan WebCrypto (tanpa pustaka luar).
//
// Rahsia (Edge Function secrets): VAPID_PUBLIC_KEY (base64url, 65 bait), VAPID_PRIVATE_JWK (JSON JWK P-256),
// VAPID_SUBJECT (https:… atau mailto:…), CRON_SECRET. Disediakan automatik: SUPABASE_URL, kunci service role.

declare const Deno: { env: { get(k: string): string | undefined }; serve(h: (r: Request) => Response | Promise<Response>): void } | undefined;

const ZON = 'WLY01';
const URL_JADUAL_APPS = 'https://syaifularis.github.io/surau-al-mujahideen-digital/data/waktu-solat.json';
const URL_JAKIM = `https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=month&zone=${ZON}`;
const URL_APPS = 'https://syaifularis.github.io/surau-al-mujahideen-digital/';
const TETINGKAP_MINIT = 10; // hantar hanya dalam 10 minit pertama selepas masuk waktu
const WAKTU = [
  { k: 'subuh', n: 'Subuh' },
  { k: 'zohor', n: 'Zohor' },
  { k: 'asar', n: 'Asar' },
  { k: 'maghrib', n: 'Maghrib' },
  { k: 'isyak', n: 'Isyak' }
] as const;

// ───────────────────────── util base64url / bait ─────────────────────────
const enc = new TextEncoder();
export function b64u(buf: ArrayBuffer | Uint8Array): string {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function unb64u(s: string): Uint8Array {
  const p = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(p);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function gabung(...parts: Uint8Array[]) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
async function hkdf(ikm: Uint8Array, salt: Uint8Array, info: Uint8Array, bait: number) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, bait * 8));
}

// ───────────────────────── RFC 8291: penyulitan aes128gcm ─────────────────────────
export async function sulitPayload(p256dh: string, authSecret: string, payload: Uint8Array) {
  const uaPublic = unb64u(p256dh);
  const auth = unb64u(authSecret);
  const as = (await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])) as CryptoKeyPair;
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(shared, auth, gabung(enc.encode('WebPush: info\0'), uaPublic, asPublic), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(ikm, salt, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(ikm, salt, enc.encode('Content-Encoding: nonce\0'), 12);
  const aes = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aes, gabung(payload, new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]); // 4096
  return gabung(salt, rs, new Uint8Array([asPublic.length]), asPublic, ct);
}

// ───────────────────────── RFC 8292: VAPID ─────────────────────────
let kunciVapid: CryptoKey | null = null;
export async function jwtVapid(aud: string, subject: string, jwkPrivate: JsonWebKey, nowSec = Math.floor(Date.now() / 1000)) {
  if (!kunciVapid) kunciVapid = await crypto.subtle.importKey('jwk', { ...jwkPrivate, key_ops: ['sign'], ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const h = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const c = b64u(enc.encode(JSON.stringify({ aud, exp: nowSec + 12 * 3600, sub: subject })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, kunciVapid, enc.encode(`${h}.${c}`));
  return `${h}.${c}.${b64u(sig)}`;
}

export interface Langganan {
  endpoint: string;
  p256dh: string;
  auth: string;
}
export async function hantarPush(s: Langganan, data: unknown, v: { pub: string; jwk: JsonWebKey; sub: string }, ttl = 600) {
  const body = await sulitPayload(s.p256dh, s.auth, enc.encode(JSON.stringify(data)));
  const jwt = await jwtVapid(new URL(s.endpoint).origin, v.sub, v.jwk);
  const r = await fetch(s.endpoint, {
    method: 'POST',
    headers: {
      Authorization: `vapid t=${jwt}, k=${v.pub}`,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: String(ttl),
      Urgency: 'high',
      Topic: 'waktu-solat'
    },
    body
  });
  const teks = r.ok ? '' : (await r.text().catch(() => '')).slice(0, 200);
  return { status: r.status, teks };
}

// ───────────────────────── Supabase REST (service role) ─────────────────────────
function env(k: string) {
  return (typeof Deno !== 'undefined' ? Deno.env.get(k) : (globalThis as unknown as { process?: { env: Record<string, string> } }).process?.env[k]) || '';
}
function kunciServis() {
  const lama = env('SUPABASE_SERVICE_ROLE_KEY');
  if (lama) return lama;
  try {
    const baru = JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}') as Record<string, string>;
    return baru.default || Object.values(baru)[0] || '';
  } catch {
    return '';
  }
}
async function rest(path: string, init: RequestInit = {}) {
  const key = kunciServis();
  const h: Record<string, string> = { apikey: key, 'Content-Type': 'application/json', ...((init.headers as Record<string, string>) || {}) };
  if (key.startsWith('eyJ')) h.Authorization = `Bearer ${key}`;
  const r = await fetch(`${env('SUPABASE_URL')}/rest/v1/${path}`, { ...init, headers: h });
  if (!r.ok) throw new Error(`REST ${path.split('?')[0]} ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

// ───────────────────────── Jadual waktu solat ─────────────────────────
type Masa = Record<string, string>;
const BULAN: Record<string, number> = { jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 };
const pad = (n: number) => String(n).padStart(2, '0');
const hm = (s: unknown) => (s ? String(s).slice(0, 5) : '');

async function muatDariSumber(): Promise<{ date: string; hijri?: string; times: Masa; source: string }[]> {
  try {
    const r = await fetch(URL_JADUAL_APPS, { headers: { 'Cache-Control': 'no-cache' } });
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j.days) && j.days.length)
        return j.days.map((d: Record<string, string>) => ({ date: d.date, hijri: d.hijri, times: { imsak: d.imsak, subuh: d.subuh, syuruk: d.syuruk, zohor: d.zohor, asar: d.asar, maghrib: d.maghrib, isyak: d.isyak }, source: j.source || 'JAKIM e-Solat' }));
    }
  } catch (_) {
    /* cuba JAKIM */
  }
  const r = await fetch(URL_JAKIM);
  if (!r.ok) throw new Error(`JAKIM ${r.status}`);
  const j = await r.json();
  return (j.prayerTime || []).map((p: Record<string, string>) => {
    const [dd, mon, yyyy] = String(p.date).split('-');
    return { date: `${yyyy}-${pad(BULAN[mon.toLowerCase().slice(0, 3)])}-${pad(Number(dd))}`, hijri: p.hijri, times: { imsak: hm(p.imsak), subuh: hm(p.fajr), syuruk: hm(p.syuruk), zohor: hm(p.dhuhr), asar: hm(p.asr), maghrib: hm(p.maghrib), isyak: hm(p.isha) }, source: 'JAKIM e-Solat' };
  });
}

async function jadualHari(tarikh: string): Promise<Masa | null> {
  const ada = await rest(`prayer_times_cache?zone=eq.${ZON}&date=eq.${tarikh}&select=times`);
  if (ada?.[0]?.times?.subuh) return ada[0].times;
  const hari = (await muatDariSumber()).filter((d) => d.date >= tarikh && d.times.subuh);
  if (hari.length)
    await rest('prayer_times_cache?on_conflict=zone,date', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(hari.slice(0, 45).map((d) => ({ zone: ZON, date: d.date, hijri: d.hijri ?? null, times: d.times, source: d.source, fetched_at: new Date().toISOString() })))
    });
  return hari.find((d) => d.date === tarikh)?.times ?? null;
}

function jam12(s: string) {
  const [h, m] = s.split(':').map(Number);
  const sfx = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam';
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${sfx}`;
}

function kandungan(k: string, n: string, masa: string, jumaat: boolean) {
  if (jumaat && k === 'zohor')
    return { title: `🕌 Waktu Zohor — hari Jumaat`, body: `Telah masuk waktu Zohor bagi Kuala Lumpur (${jam12(masa)}). Jom sama-sama ke rumah Allah menunaikan solat Jumaat 🤲` };
  return { title: `🕌 Waktu ${n} (${jam12(masa)})`, body: `Telah masuk waktu solat ${n} bagi Kuala Lumpur. Jom sama-sama ke rumah Allah menunaikan solat berjemaah 😊` };
}

// ───────────────────────── Penghantaran ─────────────────────────
async function hantarKepadaSemua(senarai: Langganan[], data: unknown) {
  const v = { pub: env('VAPID_PUBLIC_KEY'), jwk: JSON.parse(env('VAPID_PRIVATE_JWK') || '{}'), sub: env('VAPID_SUBJECT') || URL_APPS };
  let ok = 0;
  let gagal = 0;
  const mati: string[] = [];
  const contohRalat: string[] = [];
  for (let i = 0; i < senarai.length; i += 25) {
    const hasil = await Promise.all(
      senarai.slice(i, i + 25).map((s) =>
        hantarPush(s, data, v).catch((e) => ({ status: 0, teks: String(e).slice(0, 200) }))
      )
    );
    hasil.forEach((h, j) => {
      if (h.status >= 200 && h.status < 300) ok++;
      else {
        gagal++;
        if (h.status === 404 || h.status === 410) mati.push(senarai[i + j].endpoint);
        if (contohRalat.length < 3) contohRalat.push(`${h.status} ${h.teks}`);
      }
    });
  }
  for (const e of mati) await rest(`push_langganan?endpoint=eq.${encodeURIComponent(e)}`, { method: 'DELETE' }).catch(() => {});
  return { ok, gagal, dibuang: mati.length, contohRalat };
}

async function langgananUntuk(k: string): Promise<Langganan[]> {
  const out: Langganan[] = [];
  for (let dari = 0; ; dari += 1000) {
    const rows = (await rest(`push_langganan?waktu=cs.{${k}}&select=endpoint,p256dh,auth&order=dicipta`, { headers: { Range: `${dari}-${dari + 999}` } })) as Langganan[];
    out.push(...rows);
    if (rows.length < 1000) break;
  }
  return out;
}

const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info' } });

export async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return json({ ok: true });
  const badan = (await req.json().catch(() => ({}))) as { uji?: string; paksa?: string };

  // Ujian: hantar kepada satu langganan yang sudah wujud (dipanggil dari apps oleh pengguna sendiri)
  if (badan.uji) {
    const rows = (await rest(`push_langganan?endpoint=eq.${encodeURIComponent(badan.uji)}&select=endpoint,p256dh,auth`)) as Langganan[];
    if (!rows?.length) return json({ ok: false, mesej: 'Langganan tidak dijumpai' }, 404);
    const hasil = await hantarKepadaSemua(rows, { title: '🔔 Ujian notifikasi berjaya', body: 'Anda akan menerima peringatan tepat masuk waktu solat. — Surau Al-Mujahideen', url: `${URL_APPS}#/waktu-solat`, tag: 'ujian' });
    return json({ ...hasil, berjaya: hasil.ok, ok: hasil.ok === 1 });
  }

  // Selain ujian, hanya pg_cron (dengan rahsia) boleh mencetuskan penghantaran
  if (!env('CRON_SECRET') || req.headers.get('x-cron-secret') !== env('CRON_SECRET')) return json({ ok: false, mesej: 'Tidak dibenarkan' }, 401);

  const kl = new Date(Date.now() + 8 * 3600 * 1000);
  const tarikh = `${kl.getUTCFullYear()}-${pad(kl.getUTCMonth() + 1)}-${pad(kl.getUTCDate())}`;
  const minitKini = kl.getUTCHours() * 60 + kl.getUTCMinutes();
  const masa = await jadualHari(tarikh);
  if (!masa) return json({ ok: false, mesej: 'Jadual waktu solat tiada', tarikh }, 503);

  const jumaat = kl.getUTCDay() === 5;
  const keputusan: unknown[] = [];
  for (const w of WAKTU) {
    const t = masa[w.k];
    if (!t) continue;
    const [h, m] = t.split(':').map(Number);
    const beza = minitKini - (h * 60 + m);
    const dipaksa = badan.paksa === w.k; // untuk ujian pentadbir (perlukan rahsia cron)
    if (!dipaksa && (beza < 0 || beza >= TETINGKAP_MINIT)) continue;
    // Tuntut hak menghantar (sekali sahaja bagi setiap tarikh + waktu)
    if (!dipaksa) {
      const tuntut = await rest('push_log?on_conflict=tarikh,waktu', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify({ tarikh, waktu: w.k }) });
      if (!tuntut?.length) continue; // sudah dihantar
    }
    const senarai = await langgananUntuk(w.k);
    const isi = kandungan(w.k, w.n, t, jumaat);
    const hasil = await hantarKepadaSemua(senarai, { ...isi, url: `${URL_APPS}#/waktu-solat`, tag: `waktu-${w.k}`, waktu: w.k });
    if (!dipaksa) await rest(`push_log?tarikh=eq.${tarikh}&waktu=eq.${w.k}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ dihantar: hasil.ok, gagal: hasil.gagal }) });
    keputusan.push({ waktu: w.k, masa: t, pelanggan: senarai.length, ...hasil });
  }
  return json({ ok: true, tarikh, kini: `${pad(kl.getUTCHours())}:${pad(kl.getUTCMinutes())}`, keputusan });
}

if (typeof Deno !== 'undefined') Deno.serve((req) => handler(req).catch((e) => json({ ok: false, mesej: String(e) }, 500)));
