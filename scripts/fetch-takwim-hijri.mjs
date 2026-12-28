// Jana public/data/takwim-hijri.json — tarikh 1 haribulan setiap bulan Hijrah mengikut takwim rasmi
// JAKIM e-Solat (zon WLY01), untuk tahun semasa dan tahun hadapan. Digunakan oleh halaman
// "Tarikh Penting Islam" (countdown). Jika JAKIM tidak dapat dihubungi, cuba api.waktusolat.app
// (data JAKIM). Jika semua gagal, tiada fail ditulis dan aplikasi menggunakan salinan terbina.
import { mkdir, writeFile } from 'node:fs/promises';

const ZONE = 'WLY01';
const OUT = new URL('../public/data/takwim-hijri.json', import.meta.url);
const MONTHS = { jan: 1, feb: 2, mar: 3, mac: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 };
const pad = (n) => String(n).padStart(2, '0');
const UA = { 'User-Agent': 'SurauAlMujahideenDigital/1.0 (+github pages)' };

async function req(url, init = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 25000);
  try {
    const r = await fetch(url, { ...init, signal: ctl.signal, headers: { ...UA, ...(init.headers || {}) } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

function fromJakim(j) {
  const out = {};
  for (const r of j.prayerTime || []) {
    const [dd, mon, yyyy] = String(r.date).split('-');
    const m = MONTHS[String(mon).toLowerCase().slice(0, 3)];
    if (m && /^\d{4}-\d{2}-\d{2}$/.test(String(r.hijri))) out[`${yyyy}-${pad(m)}-${pad(Number(dd))}`] = r.hijri;
  }
  return out;
}

const now = new Date(Date.now() + 8 * 3600 * 1000);
const y = now.getUTCFullYear();
const days = {};
let source = '';

try {
  Object.assign(days, fromJakim(await req(`https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=year&zone=${ZONE}`)));
  source = 'Takwim JAKIM e-Solat (WLY01)';
  console.log(`JAKIM ${y}: ${Object.keys(days).length} hari`);
} catch (e) {
  console.warn('JAKIM tahun semasa gagal:', e.message);
}

try {
  const body = new URLSearchParams({ datestart: `${y + 1}-01-01`, dateend: `${y + 1}-12-31` });
  const add = fromJakim(await req(`https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&period=duration&zone=${ZONE}`, { method: 'POST', body }));
  Object.assign(days, add);
  if (Object.keys(add).length) source = 'Takwim JAKIM e-Solat (WLY01)';
  console.log(`JAKIM ${y + 1}: ${Object.keys(add).length} hari`);
} catch (e) {
  console.warn('JAKIM tahun hadapan gagal:', e.message);
}

// Sandaran: api.waktusolat.app untuk bulan yang belum ada (tahun semasa + tahun hadapan)
for (let yy = y; yy <= y + 1; yy++) {
  for (let mm = 1; mm <= 12; mm++) {
    if (Object.keys(days).some((k) => k.startsWith(`${yy}-${pad(mm)}`))) continue;
    try {
      const j = await req(`https://api.waktusolat.app/v2/solat/${ZONE}?year=${yy}&month=${mm}`);
      for (const p of j.prayers || []) if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.hijri))) days[`${yy}-${pad(mm)}-${pad(Number(p.day))}`] = p.hijri;
      if (!source) source = 'Takwim JAKIM melalui api.waktusolat.app (WLY01)';
    } catch {
      /* bulan belum diterbitkan */
    }
  }
}

const keys = Object.keys(days).sort();
if (!keys.length) {
  console.warn('Tiada data takwim — fail tidak ditulis (aplikasi guna salinan terbina).');
  process.exit(0);
}

const mula = {};
for (const g of keys) {
  const h = days[g];
  if (h.endsWith('-01')) mula[h.slice(0, 7)] = g;
}
const out = { sumber: source, sumberUrl: 'https://www.e-solat.gov.my/', diambil: new Date().toISOString(), hingga: keys[keys.length - 1], mula };
await mkdir(new URL('.', OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(out));
console.log(`takwim-hijri.json: ${Object.keys(mula).length} bulan, hingga ${out.hingga}`);
