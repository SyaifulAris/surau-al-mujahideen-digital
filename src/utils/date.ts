// Utiliti tarikh & masa — sentiasa dalam zon Asia/Kuala_Lumpur (UTC+8, tiada DST).
export const TZ = 'Asia/Kuala_Lumpur';
const OFFSET_MS = 8 * 60 * 60 * 1000;

export const HARI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
export const BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
export const BULAN_PENDEK = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
export const BULAN_HIJRAH = ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jamadilawal', 'Jamadilakhir', 'Rejab', 'Syaaban', 'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijah'];

export interface KLParts {
  y: number;
  m: number; // 1-12
  d: number;
  hh: number;
  mm: number;
  ss: number;
  dow: number; // 0 = Ahad
}

export function klParts(date: Date = new Date()): KLParts {
  const t = new Date(date.getTime() + OFFSET_MS);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), hh: t.getUTCHours(), mm: t.getUTCMinutes(), ss: t.getUTCSeconds(), dow: t.getUTCDay() };
}

export const pad = (n: number) => String(n).padStart(2, '0');
export const dateKey = (p: { y: number; m: number; d: number }) => `${p.y}-${pad(p.m)}-${pad(p.d)}`;
export const todayKey = () => dateKey(klParts());

export function parseKey(key: string) {
  const [y, m, d] = key.split('-').map(Number);
  return { y, m, d };
}

export function addDays(key: string, days: number): string {
  const { y, m, d } = parseKey(key);
  const t = new Date(Date.UTC(y, m - 1, d) + days * 86400000);
  return dateKey({ y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() });
}

export function dowOf(key: string) {
  const { y, m, d } = parseKey(key);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Epoch (ms) bagi tarikh + "HH:MM" dalam waktu Malaysia */
export function klEpoch(key: string, hhmm: string): number {
  const { y, m, d } = parseKey(key);
  const [hh, mm] = hhmm.split(':').map(Number);
  return Date.UTC(y, m - 1, d, hh, mm) - OFFSET_MS;
}

export function formatTarikh(key: string, opts: { hari?: boolean; pendek?: boolean } = {}) {
  const { y, m, d } = parseKey(key);
  const nama = opts.pendek ? BULAN_PENDEK[m - 1] : BULAN[m - 1];
  const s = `${d} ${nama} ${y}`;
  return opts.hari ? `${HARI[dowOf(key)]}, ${s}` : s;
}

export function format12(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  const ap = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad(m)} ${ap}`;
}

export function formatHijri(hijri: string) {
  const [y, m, d] = hijri.split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${d} ${BULAN_HIJRAH[m - 1]} ${y}H`;
}

/** Anggaran tarikh Hijrah (kalendar Umm al-Qura) — digunakan hanya jika data takwim JAKIM tiada */
export function hijriAnggaran(date: Date = new Date()): string | null {
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: TZ, day: 'numeric', month: 'numeric', year: 'numeric' });
    const parts = f.formatToParts(date);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value?.replace(/\D/g, ''));
    const y = get('year');
    const m = get('month');
    const d = get('day');
    if (!y || !m || !d) return null;
    return `${y}-${pad(m)}-${pad(d)}`;
  } catch {
    return null;
  }
}

export function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return { h, m, s: sec, text: h > 0 ? `${h}j ${pad(m)}m ${pad(sec)}s` : `${pad(m)}m ${pad(sec)}s` };
}

export function relatifMasa(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return 'sebentar tadi';
  if (min < 60) return `${min} minit lalu`;
  const j = Math.round(min / 60);
  if (j < 24) return `${j} jam lalu`;
  const h = Math.round(j / 24);
  return `${h} hari lalu`;
}

export function formatISO(iso: string | null | undefined) {
  if (!iso) return '';
  const p = klParts(new Date(iso));
  return `${p.d} ${BULAN_PENDEK[p.m - 1]} ${p.y}, ${pad(p.hh)}:${pad(p.mm)}`;
}

/** Isnin bagi minggu tarikh tersebut */
export function mondayOf(key: string) {
  const dow = dowOf(key);
  return addDays(key, dow === 0 ? -6 : 1 - dow);
}
