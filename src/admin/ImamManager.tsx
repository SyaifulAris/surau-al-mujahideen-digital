import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarSync, ChevronLeft, ChevronRight, CopyPlus, Download, Eye, Loader2, Plus, Save, Send, Upload, UserPlus } from 'lucide-react';
import { supabase } from '../services/supabase';
import { Modal } from '../components/ui';
import { useToast } from '../components/Feedback';
import type { ImamProfile, PrayerSlot } from '../types';
import { addDays, dowOf, formatTarikh, HARI, mondayOf, todayKey } from '../utils/date';
import { parseCsv, toCsv } from '../utils/csv';
import { downloadFile } from '../utils/ics';
import { cx } from '../utils/misc';

const SLOTS: PrayerSlot[] = ['subuh', 'zohor', 'asar', 'maghrib', 'isyak'];
const LBL: Record<PrayerSlot, string> = { subuh: 'Subuh', zohor: 'Zohor', asar: 'Asar', maghrib: 'Maghrib', isyak: 'Isyak', jumaat: 'Jumaat' };
interface Cell {
  imam_id: string | null;
  imam_name: string | null;
  note: string | null;
  status?: string;
}
type Grid = Record<string, Cell>; // kunci: `${date}|${prayer}`

export function ImamManager() {
  const toast = useToast();
  const [imams, setImams] = useState<ImamProfile[]>([]);
  const [week, setWeek] = useState(mondayOf(todayKey()));
  const [grid, setGrid] = useState<Grid>({});
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);
  const [newImam, setNewImam] = useState('');
  const [repeat, setRepeat] = useState(4);
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(week, i)), [week]);
  const slotFor = (d: string, s: PrayerSlot): PrayerSlot => (dowOf(d) === 5 && s === 'zohor' ? 'jumaat' : s);

  const loadImams = useCallback(async () => {
    const { data } = await supabase!.from('imam_profiles').select('*').order('name');
    setImams((data as ImamProfile[]) || []);
  }, []);
  const loadWeek = useCallback(async () => {
    const { data, error } = await supabase!.from('imam_schedules').select('*').gte('date', week).lte('date', addDays(week, 6));
    if (error) toast(error.message, 'warn');
    const g: Grid = {};
    for (const r of data || []) g[`${r.date}|${r.prayer}`] = { imam_id: r.imam_id, imam_name: r.imam_name, note: r.note, status: r.status };
    setGrid(g);
    setDirty(false);
  }, [week, toast]);
  useEffect(() => {
    loadImams();
  }, [loadImams]);
  useEffect(() => {
    loadWeek();
  }, [loadWeek]);

  const setCell = (k: string, patch: Partial<Cell>) => {
    setGrid((g) => ({ ...g, [k]: { ...(g[k] || { imam_id: null, imam_name: null, note: null }), ...patch, status: 'draft' } }));
    setDirty(true);
  };
  const nameOf = (c?: Cell) => (c ? imams.find((i) => i.id === c.imam_id)?.name || c.imam_name || '' : '');

  const rowsFrom = (g: Grid, status: string) =>
    Object.entries(g)
      .filter(([, c]) => c.imam_id || c.imam_name?.trim())
      .map(([k, c]) => {
        const [date, prayer] = k.split('|');
        return { date, prayer, imam_id: c.imam_id, imam_name: c.imam_id ? null : c.imam_name!.trim(), note: c.note?.trim() || null, status };
      });

  const persist = async (status: 'draft' | 'published', g: Grid = grid) => {
    setBusy(true);
    const rows = rowsFrom(g, status);
    // padam slot yang dikosongkan
    const cleared = Object.entries(g).filter(([, c]) => !c.imam_id && !c.imam_name?.trim()).map(([k]) => k.split('|'));
    for (const [date, prayer] of cleared) await supabase!.from('imam_schedules').delete().eq('date', date).eq('prayer', prayer);
    const { error } = rows.length ? await supabase!.from('imam_schedules').upsert(rows, { onConflict: 'date,prayer' }) : { error: null };
    setBusy(false);
    if (error) return toast(error.message, 'warn');
    toast(status === 'published' ? `Jadual diterbitkan (${rows.length} slot) — semua peranti dikemas kini.` : 'Draf disimpan.');
    loadWeek();
  };

  const copyPrev = async () => {
    const prev = addDays(week, -7);
    const { data } = await supabase!.from('imam_schedules').select('*').gte('date', prev).lte('date', addDays(prev, 6));
    if (!data?.length) return toast('Tiada jadual pada minggu sebelumnya.', 'info');
    const g: Grid = { ...grid };
    for (const r of data) {
      const d = addDays(r.date, 7);
      g[`${d}|${r.prayer}`] = { imam_id: r.imam_id, imam_name: r.imam_name, note: null, status: 'draft' };
    }
    setGrid(g);
    setDirty(true);
    toast(`${data.length} slot disalin daripada minggu lepas. Semak dan simpan.`);
  };

  const repeatWeeks = async () => {
    const base = rowsFrom(grid, 'draft');
    if (!base.length) return toast('Isi jadual minggu ini dahulu.', 'info');
    const rows = [];
    for (let w = 1; w <= repeat; w++) for (const r of base) rows.push({ ...r, date: addDays(r.date, 7 * w), note: null });
    setBusy(true);
    const { error } = await supabase!.from('imam_schedules').upsert(rows, { onConflict: 'date,prayer' });
    setBusy(false);
    toast(error ? error.message : `Corak minggu ini diulang untuk ${repeat} minggu (sebagai draf). Terbitkan setiap minggu selepas semakan.`, error ? 'warn' : 'ok');
  };

  const addImam = async () => {
    const name = newImam.trim();
    if (name.length < 2) return;
    const { error } = await supabase!.from('imam_profiles').insert({ name });
    if (error) return toast(error.message, 'warn');
    setNewImam('');
    loadImams();
  };
  const toggleImam = async (i: ImamProfile) => {
    await supabase!.from('imam_profiles').update({ active: !i.active }).eq('id', i.id);
    loadImams();
  };

  const exportCsv = async () => {
    const { data } = await supabase!.from('imam_schedules').select('date,prayer,imam_name,note,status,imam_profiles(name)').gte('date', addDays(week, -28)).lte('date', addDays(week, 34)).order('date');
    const rows = (data || []).map((r: any) => ({ tarikh: r.date, waktu: r.prayer, imam: r.imam_profiles?.name || r.imam_name, catatan: r.note || '', status: r.status }));
    downloadFile(`jadual-imam-${week}.csv`, '﻿' + toCsv(rows, ['tarikh', 'waktu', 'imam', 'catatan', 'status']), 'text/csv');
  };
  const importCsv = async (file: File) => {
    const rows = parseCsv(await file.text());
    const valid: { date: string; prayer: string; imam_id: string | null; imam_name: string | null; note: string | null; status: string }[] = [];
    const bad: number[] = [];
    rows.forEach((r, i) => {
      const date = r.tarikh || r.date;
      const prayer = (r.waktu || r.prayer || '').toLowerCase();
      const name = r.imam || r.nama || '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !['subuh', 'zohor', 'asar', 'maghrib', 'isyak', 'jumaat'].includes(prayer) || !name) return bad.push(i + 2);
      const im = imams.find((x) => x.name.toLowerCase() === name.toLowerCase());
      valid.push({ date, prayer, imam_id: im?.id || null, imam_name: im ? null : name, note: r.catatan || r.note || null, status: 'draft' });
    });
    if (!valid.length) return toast('Tiada baris sah. Format: tarikh (YYYY-MM-DD), waktu, imam, catatan.', 'warn');
    const { error } = await supabase!.from('imam_schedules').upsert(valid, { onConflict: 'date,prayer' });
    toast(error ? error.message : `${valid.length} baris diimport sebagai draf${bad.length ? `; baris tidak sah: ${bad.slice(0, 8).join(', ')}` : ''}.`, error ? 'warn' : 'ok');
    loadWeek();
  };

  const active = imams.filter((i) => i.active);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-extrabold">Jadual Imam</h1>
        <button className="btn3d ghost sm" onClick={() => setWeek(addDays(week, -7))} aria-label="Minggu sebelum">
          <ChevronLeft size={16} />
        </button>
        <span className="font-bold">
          {formatTarikh(week, { pendek: true })} – {formatTarikh(addDays(week, 6), { pendek: true })}
        </span>
        <button className="btn3d ghost sm" onClick={() => setWeek(addDays(week, 7))} aria-label="Minggu seterusnya">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="clay mb-4 flex flex-wrap gap-2 p-3">
        <button className="btn3d ghost sm" onClick={copyPrev}>
          <CopyPlus size={16} /> Salin minggu lepas
        </button>
        <span className="flex items-center gap-1">
          <button className="btn3d ghost sm" onClick={repeatWeeks} disabled={busy}>
            <CalendarSync size={16} /> Ulang corak
          </button>
          <select className="input w-auto py-1.5 text-sm" value={repeat} onChange={(e) => setRepeat(Number(e.target.value))} aria-label="Bilangan minggu">
            {[1, 2, 4, 8, 12].map((n) => (
              <option key={n} value={n}>
                {n} minggu
              </option>
            ))}
          </select>
        </span>
        <label className="btn3d ghost sm cursor-pointer">
          <Upload size={16} /> Import CSV
          <input type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => e.target.files?.[0] && importCsv(e.target.files[0])} />
        </label>
        <button className="btn3d ghost sm" onClick={exportCsv}>
          <Download size={16} /> Eksport CSV
        </button>
        <button className="btn3d ghost sm" onClick={() => setPreview(true)}>
          <Eye size={16} /> Pratonton
        </button>
      </div>

      <div className="clay overflow-x-auto p-0!">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="bg-brand-600 text-left text-xs uppercase text-white">
              <th className="px-3 py-2">Tarikh</th>
              {SLOTS.map((s) => (
                <th key={s} className="px-2 py-2">
                  {LBL[s]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d} className="border-t border-navy-50 align-top dark:border-navy-600">
                <td className="whitespace-nowrap px-3 py-2">
                  <b>{HARI[dowOf(d)]}</b>
                  <br />
                  <span className="text-xs text-navy-400">{formatTarikh(d, { pendek: true })}</span>
                </td>
                {SLOTS.map((s) => {
                  const slot = slotFor(d, s);
                  const k = `${d}|${slot}`;
                  const c = grid[k];
                  const known = c?.imam_id ? c.imam_id : c?.imam_name ? '__lain' : '';
                  return (
                    <td key={s} className={cx('px-1.5 py-2', c?.status === 'published' && 'bg-brand-50/60 dark:bg-brand-900/20', c?.status === 'draft' && 'bg-gold-50/70 dark:bg-gold-700/10')}>
                      {slot === 'jumaat' && <span className="mb-0.5 block text-[10px] font-bold text-brand-600">JUMAAT</span>}
                      <select
                        className="input px-2 py-1.5 text-sm"
                        value={known}
                        onChange={(e) => {
                          const v = e.target.value;
                          if (v === '__lain') setCell(k, { imam_id: null, imam_name: c?.imam_name || ' ' });
                          else setCell(k, { imam_id: v || null, imam_name: null });
                        }}
                        aria-label={`${LBL[slot]} ${d}`}
                      >
                        <option value="">—</option>
                        {active.map((i) => (
                          <option key={i.id} value={i.id}>
                            {i.name}
                          </option>
                        ))}
                        <option value="__lain">Lain-lain…</option>
                      </select>
                      {known === '__lain' && <input className="input mt-1 px-2 py-1 text-sm" placeholder="Nama imam" value={c?.imam_name?.trimStart() || ''} onChange={(e) => setCell(k, { imam_id: null, imam_name: e.target.value || ' ' })} />}
                      {(c?.imam_id || c?.imam_name) && <input className="input mt-1 px-2 py-1 text-xs" placeholder="Catatan perubahan" value={c?.note || ''} onChange={(e) => setCell(k, { note: e.target.value })} />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-navy-400">Latar kuning = draf (belum dilihat awam). Latar hijau = telah diterbitkan. Untuk perubahan saat akhir, ubah slot, isi catatan, kemudian tekan "Terbitkan".</p>
      <div className="sticky bottom-3 z-10 mt-4 flex flex-wrap gap-2">
        <button className="btn3d ghost" disabled={busy} onClick={() => persist('draft')}>
          {busy ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Simpan draf
        </button>
        <button className="btn3d" disabled={busy} onClick={() => persist('published')}>
          <Send size={16} /> Terbitkan minggu ini
        </button>
        {dirty && <span className="chip self-center bg-gold-100 text-gold-700">Ada perubahan belum disimpan</span>}
      </div>

      <div className="clay mt-6 p-4">
        <p className="mb-2 flex items-center gap-2 font-extrabold">
          <UserPlus size={18} /> Senarai imam
        </p>
        <div className="mb-3 flex gap-2">
          <input className="input py-2" placeholder="Nama imam (cth: Ustaz Ahmad)" value={newImam} onChange={(e) => setNewImam(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addImam()} />
          <button className="btn3d sm" onClick={addImam}>
            <Plus size={16} /> Tambah
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {imams.map((i) => (
            <button key={i.id} onClick={() => toggleImam(i)} className={cx('chip py-2', i.active ? 'bg-brand-100 text-brand-700' : 'bg-navy-100 text-navy-400 line-through')} title={i.active ? 'Klik untuk nyahaktif' : 'Klik untuk aktifkan'}>
              {i.name}
            </button>
          ))}
          {!imams.length && <p className="text-sm text-navy-400">Belum ada imam. Tambah nama imam yang bertugas di surau.</p>}
        </div>
      </div>

      <Modal open={preview} onClose={() => setPreview(false)} title="Pratonton paparan awam" wide>
        <table className="w-full text-sm">
          <tbody>
            {days.map((d) => (
              <tr key={d} className="border-b border-navy-50">
                <td className="py-1.5 pr-2 font-bold">
                  {HARI[dowOf(d)]} <span className="text-xs font-normal text-navy-400">{formatTarikh(d, { pendek: true })}</span>
                </td>
                {SLOTS.map((s) => {
                  const c = grid[`${d}|${slotFor(d, s)}`];
                  return (
                    <td key={s} className="px-1 py-1.5">
                      <span className="text-[10px] text-navy-400">{LBL[slotFor(d, s)]}</span>
                      <br />
                      {nameOf(c) || '—'}
                      {c?.note && <span className="block text-[10px] text-gold-700">⚠ {c.note}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </div>
  );
}
