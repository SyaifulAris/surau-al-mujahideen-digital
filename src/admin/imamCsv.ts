// Import/eksport jadual imam — menyokong DUA format:
//  (1) Format jadual (lebar):  TARIKH,SUBUH,ZOHOR,ASAR,MAGHRIB,ISYAK   (satu baris = satu hari; JUMAAT pilihan)
//  (2) Format senarai (panjang): tarikh,waktu,imam,catatan              (satu baris = satu slot)
// Tarikh diterima: 2026-12-01, 01/12/2026, 1/12/2026, 01-12-2026, 01.12.2026 (hari/bulan/tahun).
import { parseCsv } from '../utils/csv';
import { dowOf } from '../utils/date';
import type { PrayerSlot } from '../types';

export interface ImportRow {
  date: string;
  prayer: PrayerSlot;
  name: string;
  note: string | null;
}
export interface ImportResult {
  format: 'lebar' | 'panjang' | null;
  rows: ImportRow[];
  bad: { line: number; reason: string }[];
}

const WAKTU: PrayerSlot[] = ['subuh', 'zohor', 'jumaat', 'asar', 'maghrib', 'isyak'];
const ALIAS: Record<string, PrayerSlot> = { subuh: 'subuh', suboh: 'subuh', zohor: 'zohor', zuhur: 'zohor', zuhor: 'zohor', jumaat: 'jumaat', "jumu'ah": 'jumaat', jumuah: 'jumaat', asar: 'asar', asr: 'asar', maghrib: 'maghrib', magrib: 'maghrib', isyak: 'isyak', isya: 'isyak', isha: 'isyak' };
const DATE_KEYS = ['tarikh', 'date', 'tarikh (yyyy-mm-dd)'];

const pad = (n: number) => String(n).padStart(2, '0');
function validYmd(y: number, m: number, d: number) {
  if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1) return null;
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return d <= last ? `${y}-${pad(m)}-${pad(d)}` : null;
}
export function normDate(raw: string): string | null {
  const s = raw.trim();
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (m) return validYmd(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
  if (m) return validYmd(+m[3], +m[2], +m[1]); // hari/bulan/tahun (format Malaysia)
  return null;
}
const cleanName = (s: string) => s.replace(/\s+/g, ' ').trim();
const slotKey = (h: string) => ALIAS[h.replace(/[^a-z']/g, '')] ?? null;

export function parseImamCsv(text: string): ImportResult {
  const recs = parseCsv(text);
  if (!recs.length) return { format: null, rows: [], bad: [] };
  const heads = Object.keys(recs[0]);
  const dateKey = heads.find((h) => DATE_KEYS.includes(h) || h.startsWith('tarikh'));
  const isLong = heads.some((h) => h === 'waktu' || h === 'prayer') && heads.some((h) => h === 'imam' || h === 'nama');
  const wideCols = heads.map((h) => [h, slotKey(h)] as const).filter(([, k]) => k) as [string, PrayerSlot][];
  const rows: ImportRow[] = [];
  const bad: ImportResult['bad'] = [];

  if (isLong) {
    recs.forEach((r, i) => {
      const date = normDate(r[dateKey || 'tarikh'] || r.date || '');
      const prayer = slotKey((r.waktu || r.prayer || '').toLowerCase());
      const name = cleanName(r.imam || r.nama || '');
      if (!date) return bad.push({ line: i + 2, reason: 'tarikh tidak sah' });
      if (!prayer) return bad.push({ line: i + 2, reason: 'waktu tidak dikenali' });
      if (!name) return;
      rows.push({ date, prayer: prayer === 'zohor' && dowOf(date) === 5 ? 'jumaat' : prayer, name, note: cleanName(r.catatan || r.note || '') || null });
    });
    return { format: 'panjang', rows, bad };
  }
  if (dateKey && wideCols.length) {
    recs.forEach((r, i) => {
      const date = normDate(r[dateKey] || '');
      if (!date) {
        if (Object.values(r).some((v) => v)) bad.push({ line: i + 2, reason: `tarikh "${r[dateKey]}" tidak sah` });
        return;
      }
      for (const [col, slot] of wideCols) {
        const name = cleanName(r[col] || '');
        if (!name || name === '-' || name === '—') continue;
        const prayer: PrayerSlot = slot === 'zohor' && dowOf(date) === 5 ? 'jumaat' : slot;
        rows.push({ date, prayer, name, note: null });
      }
    });
    return { format: 'lebar', rows: dedupe(rows), bad };
  }
  return { format: null, rows: [], bad: [] };
}

function dedupe(rows: ImportRow[]) {
  const m = new Map<string, ImportRow>();
  for (const r of rows) m.set(`${r.date}|${r.prayer}`, r); // lajur JUMAAT mengatasi ZOHOR pada hari Jumaat
  return [...m.values()].sort((a, b) => a.date.localeCompare(b.date) || WAKTU.indexOf(a.prayer) - WAKTU.indexOf(b.prayer));
}

/** Jana CSV format jadual (lebar) — sama dengan format templat import */
export function toWideCsv(dates: string[], lookup: (date: string, slot: PrayerSlot) => string) {
  const esc = (v: string) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const lines = ['TARIKH,SUBUH,ZOHOR,ASAR,MAGHRIB,ISYAK'];
  for (const d of dates) {
    const z = dowOf(d) === 5 ? 'jumaat' : 'zohor';
    lines.push([d, lookup(d, 'subuh'), lookup(d, z), lookup(d, 'asar'), lookup(d, 'maghrib'), lookup(d, 'isyak')].map(esc).join(','));
  }
  return '﻿' + lines.join('\r\n');
}
