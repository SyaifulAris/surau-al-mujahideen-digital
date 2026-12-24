// Teks al-Quran (Rasm Uthmani) + terjemahan bahasa Melayu (Abdullah Muhammad Basmeih, Tafsir Pimpinan Ar-Rahman)
// dimuatkan terus daripada Quran.com API v4 ketika dibaca. Sandaran: api.alquran.cloud (edisi quran-uthmani & ms.basmeih).
// Service worker menyimpan salinan supaya surah yang pernah dibuka boleh dibaca semula tanpa internet.

export interface Ayat {
  n: number;
  ar: string;
  tr: string;
}

const QC = 'https://api.quran.com/api/v4';
const ALQ = 'https://api.alquran.cloud/v1';
const MEM = new Map<number, Ayat[]>();

const bersih = (s: string) =>
  s
    .replace(/<sup[^>]*>.*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

async function dariQuranCom(surah: number): Promise<Ayat[]> {
  const url = (page: number) => `${QC}/verses/by_chapter/${surah}?translations=39&fields=text_uthmani&per_page=50&page=${page}`;
  const first = await fetch(url(1)).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  });
  const pages: number = first.pagination?.total_pages ?? 1;
  const rest = await Promise.all(Array.from({ length: pages - 1 }, (_, i) => fetch(url(i + 2)).then((r) => r.json())));
  const verses = [first, ...rest].flatMap((p) => p.verses as { verse_number: number; text_uthmani: string; translations: { text: string }[] }[]);
  return verses.map((v) => ({ n: v.verse_number, ar: v.text_uthmani, tr: bersih(v.translations?.[0]?.text || '') }));
}

const BASMALAH = /^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/;
async function dariAlquranCloud(surah: number): Promise<Ayat[]> {
  const r = await fetch(`${ALQ}/surah/${surah}/editions/quran-uthmani,ms.basmeih`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const j = await r.json();
  const [ar, ms] = j.data as { ayahs: { numberInSurah: number; text: string }[] }[];
  return ar.ayahs.map((a, i) => ({
    n: a.numberInSurah,
    ar: i === 0 && surah !== 1 && surah !== 9 ? a.text.replace(BASMALAH, '') : a.text,
    tr: ms.ayahs[i]?.text || ''
  }));
}

export async function muatSurah(surah: number): Promise<Ayat[]> {
  const ada = MEM.get(surah);
  if (ada) return ada;
  let data: Ayat[];
  try {
    data = await dariQuranCom(surah);
  } catch {
    data = await dariAlquranCloud(surah);
  }
  if (!data.length) throw new Error('Tiada data');
  MEM.set(surah, data);
  return data;
}

export const audioAyat = (surah: number, ayat: number) => `https://everyayah.com/data/Husary_128kbps/${String(surah).padStart(3, '0')}${String(ayat).padStart(3, '0')}.mp3`;

export const SUMBER_TERJEMAHAN = 'Terjemahan: Abdullah Muhammad Basmeih (Tafsir Pimpinan Ar-Rahman) melalui Quran.com';

// Tanda terakhir dibaca
export interface TerakhirDibaca {
  surah: number;
  ayat: number;
  masa: string;
}
const KEY = 'sam:quran-terakhir';
export const bacaTerakhir = (): TerakhirDibaca | null => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
};
export const simpanTerakhir = (surah: number, ayat: number) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ surah, ayat, masa: new Date().toISOString() }));
  } catch {
    /* abaikan */
  }
};
