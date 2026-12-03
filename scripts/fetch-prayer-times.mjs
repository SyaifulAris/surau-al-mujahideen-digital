// Muat turun takwim waktu solat rasmi JAKIM e-Solat (zon WLY01 — Kuala Lumpur & Putrajaya)
// ke public/data/waktu-solat.json semasa deployment (GitHub Actions). Tiada isu CORS kerana
// fail ini dihoskan bersama aplikasi. Jika JAKIM tidak dapat dihubungi, cuba api.waktusolat.app
// (yang menggunakan data JAKIM). Jika kedua-duanya gagal, fail sedia ada dikekalkan dan deployment diteruskan.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const ZONE = 'WLY01';
const OUT = new URL('../public/data/waktu-solat.json', import.meta.url);
const MONTHS = { jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 };
const pad = (n) => String(n).padStart(2, '0');
const hm = (s) => String(s).slice(0, 5);

async function get(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(url, { signal: ctl.signal, headers: { 'User-Agent': 'SurauAlMujahideenDigital/1.0 (+github pages)' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

function fromJakim(j) {
  return (j.prayerTime || [])
    .map((r) => {
      const [dd, mon, yyyy] = String(r.date).split('-');
      const m = MONTHS[String(mon).toLowerCase().slice(0, 3)];
      if (!m) return null;
      return { date: `${yyyy}-${pad(m)}-${pad(Number(dd))}`, hijri: r.hijri, imsak: hm(r.imsak), subuh: hm(r.fajr), syuruk: hm(r.syuruk), zohor: hm(r.dhuhr), asar: hm(r.asr), maghrib: hm(r.maghrib), isyak: hm(r.isha) };
    })
    .filter(Boolean);
}

function klHM(unix) {
  const d = new Date(unix * 1000 + 8 * 3600 * 1000);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}
function fromApp(j) {
  return (j.prayers || []).map((r) => ({ date: `${j.year}-${pad(j.month_number)}-${pad(r.day)}`, hijri: r.hijri, imsak: klHM(r.imsak), subuh: klHM(r.fajr), syuruk: klHM(r.syuruk), zohor: klHM(r.dhuhr), asar: klHM(r.asr), maghrib: klHM(r.maghrib), isyak: klHM(r.isha) }));
}

const now = new Date(Date.now() + 8 * 3600 * 1000);
const y = now.getUTCFullYear();
const m = now.getUTCMonth() + 1;
let days = [];
let source = '';
let sourceUrl = '';

try {
  const j = await get(`https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=year&zone=${ZONE}`);
  days = fromJakim(j);
  source = 'JAKIM e-Solat';
  sourceUrl = 'https://www.e-solat.gov.my/';
  console.log(`JAKIM: ${days.length} hari`);
} catch (e) {
  console.warn('JAKIM e-Solat gagal:', e.message);
}

// Tahun hadapan (untuk Disember → Januari) atau sandaran
const need = [[y, m], [m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1]];
for (const [yy, mm] of need) {
  const key = `${yy}-${pad(mm)}`;
  if (days.some((d) => d.date.startsWith(key))) continue;
  try {
    const j = await get(`https://api.waktusolat.app/v2/solat/${ZONE}?year=${yy}&month=${mm}`);
    const add = fromApp(j);
    days.push(...add);
    if (!source) {
      source = 'JAKIM e-Solat melalui api.waktusolat.app';
      sourceUrl = 'https://api.waktusolat.app';
    }
    console.log(`waktusolat.app ${key}: ${add.length} hari`);
  } catch (e) {
    console.warn(`waktusolat.app ${key} gagal:`, e.message);
  }
}

if (!days.length) {
  try {
    await readFile(OUT);
    console.warn('Tiada data baharu — fail sedia ada dikekalkan.');
  } catch {
    console.warn('Tiada data waktu solat statik. Aplikasi akan menggunakan API secara langsung.');
  }
  process.exit(0);
}

const map = new Map(days.map((d) => [d.date, d]));
const sorted = [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
await mkdir(new URL('../public/data/', import.meta.url), { recursive: true });
await writeFile(OUT, JSON.stringify({ zone: ZONE, source, sourceUrl, fetchedAt: new Date().toISOString(), days: sorted }));
console.log(`Ditulis ${sorted.length} hari (${sorted[0].date} → ${sorted[sorted.length - 1].date}) daripada ${source}`);
