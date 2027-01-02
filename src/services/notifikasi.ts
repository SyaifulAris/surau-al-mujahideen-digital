// Notifikasi waktu solat (Web Push). Langganan disimpan di Supabase melalui RPC `langgan_push`;
// Edge Function `notifikasi-waktu-solat` menghantar notifikasi tepat masuk waktu (zon WLY01).
import { supabase, isSupabaseConfigured } from './supabase';
import { load, save } from './cache';

// Kunci awam VAPID (bukan rahsia). Kunci peribadi hanya disimpan sebagai rahsia Edge Function.
export const VAPID_PUBLIC_KEY = 'BCbVBQslKWuKBGRusojHrazHCqNe6RQZRoE1Y0YrWLHUggVhCLgkpN-6jWdpIaqpa1Yrd6-88DsnYW_5-TTzM1s';
const FUNGSI = 'notifikasi-waktu-solat';
const KUNCI = 'notifikasi-waktu';

export const WAKTU_NOTIFIKASI = [
  { k: 'subuh', n: 'Subuh', e: '🌅' },
  { k: 'zohor', n: 'Zohor', e: '☀️' },
  { k: 'asar', n: 'Asar', e: '🌤️' },
  { k: 'maghrib', n: 'Maghrib', e: '🌇' },
  { k: 'isyak', n: 'Isyak', e: '🌙' }
] as const;
export type KunciWaktu = (typeof WAKTU_NOTIFIKASI)[number]['k'];
const SEMUA: KunciWaktu[] = WAKTU_NOTIFIKASI.map((w) => w.k);

export const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

export type Keadaan =
  | 'tiada-pelayan' // Supabase tidak dikonfigurasi
  | 'tidak-disokong'
  | 'ios-perlu-pasang' // iPhone/iPad: mesti "Tambah ke Skrin Utama" dahulu
  | 'disekat' // izin notifikasi ditolak dalam pelayar
  | 'mati'
  | 'aktif';

export function disokong() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

export function waktuDipilih(): KunciWaktu[] {
  const w = load<KunciWaktu[] | null>(KUNCI, null);
  return Array.isArray(w) && w.length ? w.filter((k) => SEMUA.includes(k)) : SEMUA;
}

async function pendaftaran() {
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise<null>((r) => setTimeout(() => r(null), 8000))]);
  if (!reg) throw new Error('Service worker belum sedia. Muat semula apps dan cuba lagi.');
  return reg;
}

function kunciBait(b64u: string) {
  const p = b64u.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64u.length + 3) % 4);
  const s = atob(p);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

export async function langgananSemasa(): Promise<PushSubscription | null> {
  if (!disokong()) return null;
  try {
    return await (await pendaftaran()).pushManager.getSubscription();
  } catch {
    return null;
  }
}

export async function keadaanSemasa(): Promise<Keadaan> {
  if (!isSupabaseConfigured || !supabase) return 'tiada-pelayan';
  if (isIOS() && !isStandalone()) return 'ios-perlu-pasang';
  if (!disokong()) return 'tidak-disokong';
  if (Notification.permission === 'denied') return 'disekat';
  const sub = await langgananSemasa();
  return sub && Notification.permission === 'granted' ? 'aktif' : 'mati';
}

async function simpanDiPelayan(sub: PushSubscription, waktu: KunciWaktu[]) {
  const j = sub.toJSON();
  const { error } = await supabase!.rpc('langgan_push', { p_endpoint: sub.endpoint, p_p256dh: j.keys?.p256dh, p_auth: j.keys?.auth, p_waktu: waktu });
  if (error) throw new Error(error.message);
}

/** Minta izin, langgan push dan simpan di pelayan */
export async function aktifkan(waktu: KunciWaktu[] = waktuDipilih()) {
  if (!supabase) throw new Error('Pelayan notifikasi belum dikonfigurasi.');
  const izin = await Notification.requestPermission();
  if (izin !== 'granted') throw new Error(izin === 'denied' ? 'Izin notifikasi ditolak.' : 'Izin notifikasi belum diberi.');
  const reg = await pendaftaran();
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: kunciBait(VAPID_PUBLIC_KEY) });
  await simpanDiPelayan(sub, waktu);
  save(KUNCI, waktu);
  return sub;
}

/** Tukar waktu yang dipilih (langganan sedia ada) */
export async function kemasKiniWaktu(waktu: KunciWaktu[]) {
  save(KUNCI, waktu);
  const sub = await langgananSemasa();
  if (sub) await simpanDiPelayan(sub, waktu);
}

export async function matikan() {
  const sub = await langgananSemasa();
  if (!sub) return;
  if (supabase) await supabase.rpc('henti_push', { p_endpoint: sub.endpoint });
  await sub.unsubscribe().catch(() => {});
}

/** Minta pelayan hantar notifikasi ujian ke peranti ini */
export async function hantarUjian() {
  const sub = await langgananSemasa();
  if (!sub || !supabase) throw new Error('Notifikasi belum diaktifkan.');
  const { data, error } = await supabase.functions.invoke(FUNGSI, { body: { uji: sub.endpoint } });
  if (error) throw new Error('Pelayan tidak dapat menghantar ujian. Cuba aktifkan semula notifikasi.');
  if (!(data as { ok?: boolean })?.ok) throw new Error('Notifikasi ujian gagal dihantar.');
}

/** Dipanggil semasa apps dibuka: pastikan langganan di pelayan masih sama (pelayar kadang-kadang menukarnya) */
export async function sinkron() {
  try {
    if (!supabase || !disokong() || Notification.permission !== 'granted') return;
    const sub = await langgananSemasa();
    if (sub) await simpanDiPelayan(sub, waktuDipilih());
  } catch {
    /* senyap */
  }
}
