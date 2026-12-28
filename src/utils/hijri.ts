// Penukaran tarikh Hijrah ⇄ Masihi berdasarkan takwim rasmi JAKIM (permulaan setiap bulan Hijrah).
// Di luar julat data, tarikh dianggar daripada bulan terdekat yang diketahui (purata bulan sinodik)
// dan ditanda `rasmi: false` supaya paparan boleh menyatakan "anggaran".
import { TAKWIM_SNAPSHOT, type TakwimHijri } from '../data/takwimHijri';
import { load, save } from '../services/cache';
import { addDays, pad, parseKey } from './date';
import { asset } from './misc';

const CACHE = 'takwim-hijri';
const BULAN_SINODIK = 29.530588853;

const kunci = (y: number, m: number) => `${y}-${pad(m)}`;
const indeks = (y: number, m: number) => y * 12 + (m - 1);
const dariIndeks = (i: number) => ({ y: Math.floor(i / 12), m: (i % 12) + 1 });
const pecah = (k: string) => {
  const [y, m] = k.split('-').map(Number);
  return { y, m };
};

/** Bilangan hari dari `a` ke `b` (YYYY-MM-DD) */
export function bezaHari(a: string, b: string) {
  const A = parseKey(a);
  const B = parseKey(b);
  return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / 86400000);
}

export function gabungTakwim(a: TakwimHijri, b?: TakwimHijri | null): TakwimHijri {
  if (!b?.mula || !Object.keys(b.mula).length) return a;
  const bLebihBaharu = (b.hingga || '') >= (a.hingga || '');
  const asas = bLebihBaharu ? b : a;
  return {
    sumber: asas.sumber,
    sumberUrl: asas.sumberUrl,
    diambil: asas.diambil,
    hingga: bLebihBaharu ? b.hingga : a.hingga,
    // data yang lebih baharu menang jika ada perbezaan
    mula: bLebihBaharu ? { ...a.mula, ...b.mula } : { ...b.mula, ...a.mula }
  };
}

/** Takwim terbaik yang ada pada peranti (salinan terbina + cache) — segerak */
export function takwimSemasa(): TakwimHijri {
  return gabungTakwim(TAKWIM_SNAPSHOT, load<TakwimHijri | null>(CACHE, null));
}

/** Cuba dapatkan takwim terkini (dijana setiap minggu semasa deployment) */
export async function muatTakwim(): Promise<TakwimHijri> {
  const asas = takwimSemasa();
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    const r = await fetch(asset('data/takwim-hijri.json'), { cache: 'no-store', signal: ctl.signal });
    clearTimeout(t);
    if (r.ok) {
      const j = (await r.json()) as TakwimHijri;
      if (j?.mula && Object.keys(j.mula).length) {
        const g = gabungTakwim(asas, j);
        save(CACHE, g);
        return g;
      }
    }
  } catch {
    /* luar talian — guna salinan sedia ada */
  }
  return asas;
}

export interface TarikhTukar {
  tarikh: string; // YYYY-MM-DD
  rasmi: boolean; // true = daripada takwim JAKIM, false = anggaran
}

/** Bulan diketahui yang paling hampir dengan indeks bulan sasaran */
function rujukanTerdekat(t: TakwimHijri, sasar: number) {
  let terbaik: string | null = null;
  let jarak = Infinity;
  for (const k of Object.keys(t.mula)) {
    const { y, m } = pecah(k);
    const d = Math.abs(indeks(y, m) - sasar);
    if (d < jarak) {
      jarak = d;
      terbaik = k;
    }
  }
  return terbaik;
}

/** Tukar tarikh Hijrah (y, m, d) kepada tarikh Masihi */
export function hijriKeMasihi(t: TakwimHijri, y: number, m: number, d: number): TarikhTukar | null {
  const mula = t.mula[kunci(y, m)];
  if (mula) {
    const s = dariIndeks(indeks(y, m) + 1);
    const mulaSeterus = t.mula[kunci(s.y, s.m)];
    const panjang = mulaSeterus ? bezaHari(mula, mulaSeterus) : 30;
    if (d < 1 || d > panjang) return null;
    const tarikh = addDays(mula, d - 1);
    return { tarikh, rasmi: !!mulaSeterus || tarikh <= t.hingga };
  }
  const rujuk = rujukanTerdekat(t, indeks(y, m));
  if (!rujuk) return null;
  const r = pecah(rujuk);
  const hari = Math.round((indeks(y, m) - indeks(r.y, r.m)) * BULAN_SINODIK);
  return { tarikh: addDays(t.mula[rujuk], hari + d - 1), rasmi: false };
}

/** Tukar tarikh Masihi kepada tarikh Hijrah */
export function masihiKeHijri(t: TakwimHijri, key: string): { y: number; m: number; d: number; rasmi: boolean } | null {
  let terbaik: string | null = null;
  for (const [k, v] of Object.entries(t.mula)) if (v <= key && (!terbaik || v > t.mula[terbaik])) terbaik = k;
  if (terbaik) {
    const { y, m } = pecah(terbaik);
    const d = bezaHari(t.mula[terbaik], key) + 1;
    const s = dariIndeks(indeks(y, m) + 1);
    if (t.mula[kunci(s.y, s.m)] || (d <= 30 && key <= t.hingga)) return { y, m, d, rasmi: true };
  }
  // Anggaran di luar julat data
  const semua = Object.keys(t.mula).sort();
  if (!semua.length) return null;
  const rujuk = terbaik || semua[0];
  const r = pecah(rujuk);
  const hari = bezaHari(t.mula[rujuk], key);
  const bulan = Math.floor(hari / BULAN_SINODIK);
  const sasar = dariIndeks(indeks(r.y, r.m) + bulan);
  const d = Math.min(30, Math.max(1, hari - Math.round(bulan * BULAN_SINODIK) + 1));
  return { ...sasar, d, rasmi: false };
}
