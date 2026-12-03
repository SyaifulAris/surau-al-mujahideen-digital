import { asset } from '../utils/misc';
import { addDays, klParts, pad, todayKey } from '../utils/date';
import { load, save } from './cache';
import { supabase } from './supabase';

// ZON: WLY01 — Kuala Lumpur & Putrajaya (kod zon rasmi JAKIM e-Solat).
// Residensi Desa Satumas terletak dalam Wilayah Persekutuan Kuala Lumpur, maka zon WLY01 digunakan.
export const ZONE = 'WLY01';
export const ZONE_LABEL = 'WLY01 · Kuala Lumpur & Putrajaya';
export const JAKIM_URL = `https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=month&zone=${ZONE}`;
export const JAKIM_PAGE = 'https://www.e-solat.gov.my/';

export type PrayerKey = 'subuh' | 'syuruk' | 'zohor' | 'asar' | 'maghrib' | 'isyak';
export const PRAYERS: { key: PrayerKey; label: string; ar: string }[] = [
  { key: 'subuh', label: 'Subuh', ar: 'الصبح' },
  { key: 'syuruk', label: 'Syuruk', ar: 'الشروق' },
  { key: 'zohor', label: 'Zohor', ar: 'الظهر' },
  { key: 'asar', label: 'Asar', ar: 'العصر' },
  { key: 'maghrib', label: 'Maghrib', ar: 'المغرب' },
  { key: 'isyak', label: 'Isyak', ar: 'العشاء' }
];

export interface PrayerDay {
  date: string; // YYYY-MM-DD
  hijri: string; // YYYY-MM-DD (takwim JAKIM)
  imsak?: string;
  subuh: string;
  syuruk: string;
  zohor: string;
  asar: string;
  maghrib: string;
  isyak: string;
}

export interface PrayerData {
  zone: string;
  source: string;
  sourceUrl: string;
  fetchedAt: string;
  days: PrayerDay[];
}

export type PrayerStatus = 'live' | 'static' | 'cache' | 'none';

const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 };
const hm = (s: string) => s.slice(0, 5);

/** Tukar respons JAKIM e-Solat kepada format aplikasi */
export function fromJakim(json: { prayerTime?: Record<string, string>[] }): PrayerDay[] {
  return (json.prayerTime || [])
    .map((r) => {
      const [dd, mon, yyyy] = (r.date || '').split('-');
      const m = MONTHS[(mon || '').toLowerCase().slice(0, 3)];
      if (!m) return null;
      return {
        date: `${yyyy}-${pad(m)}-${pad(Number(dd))}`,
        hijri: r.hijri,
        imsak: hm(r.imsak),
        subuh: hm(r.fajr),
        syuruk: hm(r.syuruk),
        zohor: hm(r.dhuhr),
        asar: hm(r.asr),
        maghrib: hm(r.maghrib),
        isyak: hm(r.isha)
      } as PrayerDay;
    })
    .filter((x): x is PrayerDay => !!x && !!x.subuh);
}

/** Tukar respons api.waktusolat.app (v2, cap masa unix) kepada format aplikasi */
export function fromWaktuSolatApp(json: { year: number; month_number: number; prayers: Record<string, number | string>[] }): PrayerDay[] {
  const t = (u: number) => {
    const p = klParts(new Date(u * 1000));
    return `${pad(p.hh)}:${pad(p.mm)}`;
  };
  return (json.prayers || []).map((r) => ({
    date: `${json.year}-${pad(json.month_number)}-${pad(Number(r.day))}`,
    hijri: String(r.hijri),
    imsak: t(Number(r.imsak)),
    subuh: t(Number(r.fajr)),
    syuruk: t(Number(r.syuruk)),
    zohor: t(Number(r.dhuhr)),
    asar: t(Number(r.asr)),
    maghrib: t(Number(r.maghrib)),
    isyak: t(Number(r.isha))
  }));
}

async function fetchJson(url: string, ms = 7000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, cache: 'no-store' });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

const CACHE_KEY = `prayer:${ZONE}`;
const covers = (d: PrayerData | null, key: string) => !!d?.days?.some((x) => x.date === key);

function merge(a: PrayerData | null, b: PrayerData): PrayerData {
  const map = new Map<string, PrayerDay>();
  for (const d of a?.days || []) map.set(d.date, d);
  for (const d of b.days) map.set(d.date, d);
  // simpan tempoh dari 7 hari lepas hingga 90 hari ke hadapan sahaja
  const today = todayKey();
  const from = addDays(today, -7);
  const to = addDays(today, 90);
  const days = [...map.values()].filter((d) => d.date >= from && d.date <= to).sort((x, y) => x.date.localeCompare(y.date));
  return { ...b, days };
}

export function getCachedPrayer(): PrayerData | null {
  return load<PrayerData | null>(CACHE_KEY, null);
}

/**
 * Dapatkan waktu solat:
 * 1) fail statik `data/waktu-solat.json` (dijana oleh GitHub Actions daripada JAKIM e-Solat semasa deployment)
 * 2) API langsung: api.waktusolat.app (data JAKIM) → JAKIM e-Solat
 * 3) cache Supabase (prayer_times_cache) jika dikonfigurasi
 * 4) data sah terakhir yang tersimpan pada peranti
 * Aplikasi TIDAK sesekali menjana waktu solat secara rawak.
 */
export async function getPrayerData(force = false): Promise<{ data: PrayerData | null; status: PrayerStatus; error?: string }> {
  const today = todayKey();
  const cached = getCachedPrayer();
  const fresh = cached && Date.now() - new Date(cached.fetchedAt).getTime() < 12 * 3600 * 1000;
  if (!force && fresh && covers(cached, today)) return { data: cached, status: 'cache' };

  const errors: string[] = [];

  // 1) Fail statik (asal yang sama — tiada isu CORS)
  try {
    const j = (await fetchJson(asset('data/waktu-solat.json'), 5000)) as PrayerData;
    if (j?.days?.length && covers(j, today)) {
      const merged = merge(cached, j);
      save(CACHE_KEY, merged);
      // jika data statik sudah hampir tamat (kurang 3 hari), cuba juga sumber langsung
      const last = j.days[j.days.length - 1]?.date || '';
      if (last > today && !force) return { data: merged, status: 'static' };
    }
  } catch (e) {
    errors.push(`statik: ${(e as Error).message}`);
  }

  // 2a) api.waktusolat.app
  try {
    const p = klParts();
    const j = await fetchJson(`https://api.waktusolat.app/v2/solat/${ZONE}?year=${p.y}&month=${p.m}`);
    const days = fromWaktuSolatApp(j);
    if (days.length) {
      const data = merge(getCachedPrayer(), { zone: ZONE, source: 'JAKIM e-Solat melalui api.waktusolat.app', sourceUrl: 'https://api.waktusolat.app', fetchedAt: new Date().toISOString(), days });
      save(CACHE_KEY, data);
      if (covers(data, today)) return { data, status: 'live' };
    }
  } catch (e) {
    errors.push(`waktusolat.app: ${(e as Error).message}`);
  }

  // 2b) JAKIM e-Solat secara langsung (mungkin disekat oleh CORS pada sesetengah pelayar)
  try {
    const j = await fetchJson(JAKIM_URL);
    const days = fromJakim(j);
    if (days.length) {
      const data = merge(getCachedPrayer(), { zone: ZONE, source: 'JAKIM e-Solat', sourceUrl: JAKIM_PAGE, fetchedAt: new Date().toISOString(), days });
      save(CACHE_KEY, data);
      if (covers(data, today)) return { data, status: 'live' };
    }
  } catch (e) {
    errors.push(`JAKIM: ${(e as Error).message}`);
  }

  // 3) Cache Supabase
  if (supabase) {
    try {
      const { data: rows } = await supabase.from('prayer_times_cache').select('date,hijri,times,source,fetched_at').eq('zone', ZONE).gte('date', today).order('date').limit(40);
      if (rows?.length) {
        const days: PrayerDay[] = rows.map((r) => ({ date: r.date, hijri: r.hijri, ...(r.times as Omit<PrayerDay, 'date' | 'hijri'>) }));
        const data = merge(getCachedPrayer(), { zone: ZONE, source: `${rows[0].source} (simpanan surau)`, sourceUrl: JAKIM_PAGE, fetchedAt: rows[0].fetched_at, days });
        save(CACHE_KEY, data);
        if (covers(data, today)) return { data, status: 'static' };
      }
    } catch (e) {
      errors.push(`supabase: ${(e as Error).message}`);
    }
  }

  // 4) Data sah terakhir
  const last = getCachedPrayer();
  if (last?.days?.length) return { data: last, status: 'cache', error: errors.join(' | ') };
  return { data: null, status: 'none', error: errors.join(' | ') };
}

export function dayOf(data: PrayerData | null, key: string) {
  return data?.days.find((d) => d.date === key) || null;
}
