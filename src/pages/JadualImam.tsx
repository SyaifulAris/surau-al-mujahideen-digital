import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { DataStatus } from '../components/DataStatus';
import { EmptyState, PageHeader, PendaftarButton } from '../components/ui';
import { useTable } from '../hooks/useTable';
import { qImamRange } from '../services/content';
import type { ImamSchedule } from '../types';
import { addDays, BULAN, dowOf, formatTarikh, HARI, mondayOf, parseKey, todayKey } from '../utils/date';
import { cx } from '../utils/misc';

export const SLOTS = [
  { k: 'subuh', l: 'Subuh' },
  { k: 'zohor', l: 'Zohor' },
  { k: 'asar', l: 'Asar' },
  { k: 'maghrib', l: 'Maghrib' },
  { k: 'isyak', l: 'Isyak' }
] as const;

export default function JadualImam() {
  const today = todayKey();
  const [mode, setMode] = useState<'minggu' | 'bulan'>('minggu');
  const [anchor, setAnchor] = useState(today);
  const range = useMemo(() => {
    if (mode === 'minggu') {
      const s = mondayOf(anchor);
      return { from: s, to: addDays(s, 6) };
    }
    const { y, m } = parseKey(anchor);
    const from = `${y}-${String(m).padStart(2, '0')}-01`;
    const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return { from, to: `${y}-${String(m).padStart(2, '0')}-${last}` };
  }, [mode, anchor]);
  const { rows, status, updatedAt, reload } = useTable<ImamSchedule>(`imam-${range.from}-${range.to}`, qImamRange(range.from, range.to), { realtime: ['imam_schedules'] });

  const days: string[] = [];
  for (let d = range.from; d <= range.to; d = addDays(d, 1)) days.push(d);
  const get = (d: string, k: string) => rows.find((r) => r.date === d && (r.prayer === k || (k === 'zohor' && r.prayer === 'jumaat')));
  const notes = rows.filter((r) => r.note);
  const step = (dir: number) => setAnchor((a) => (mode === 'minggu' ? addDays(a, 7 * dir) : (() => {
    const { y, m } = parseKey(a);
    const t = new Date(Date.UTC(y, m - 1 + dir, 1));
    return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-01`;
  })()));
  const { y, m } = parseKey(anchor);

  return (
    <div>
      <PageHeader title="Jadual Imam Bertugas" subtitle="Dikemas kini oleh wakil surau" icon={Users} c={['#86efac', '#15803d']} right={<PendaftarButton label="Kemas kini" compact />} />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button className={cx('btn3d sm', mode !== 'minggu' && 'ghost')} onClick={() => setMode('minggu')}>
          Mingguan
        </button>
        <button className={cx('btn3d sm', mode !== 'bulan' && 'ghost')} onClick={() => setMode('bulan')}>
          Bulanan
        </button>
        <div className="ml-auto flex items-center gap-1">
          <button className="btn3d ghost sm" onClick={() => step(-1)} aria-label="Sebelum">
            <ChevronLeft size={18} />
          </button>
          <button className="btn3d ghost sm" onClick={() => setAnchor(today)}>
            Hari ini
          </button>
          <button className="btn3d ghost sm" onClick={() => step(1)} aria-label="Seterusnya">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <p className="mb-3 font-bold text-navy-500 dark:text-navy-100">{mode === 'minggu' ? `${formatTarikh(range.from, { pendek: true })} – ${formatTarikh(range.to, { pendek: true })}` : `${BULAN[m - 1]} ${y}`}</p>

      {rows.length ? (
        <div className="clay overflow-hidden p-0!">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="bg-brand-600 text-left text-xs uppercase tracking-wide text-white">
                  <th className="px-3 py-2.5">Tarikh</th>
                  {SLOTS.map((s) => (
                    <th key={s.k} className="px-2 py-2.5">
                      {s.l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {days.map((d) => {
                  const isToday = d === today;
                  const fri = dowOf(d) === 5;
                  return (
                    <tr key={d} className={cx('border-t border-navy-50 align-top dark:border-navy-600', isToday && 'bg-gold-100 dark:bg-gold-700/25')}>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <p className="font-bold">{HARI[dowOf(d)]}</p>
                        <p className="text-xs text-navy-400">{formatTarikh(d, { pendek: true })}</p>
                      </td>
                      {SLOTS.map((s) => {
                        const r = get(d, s.k);
                        return (
                          <td key={s.k} className="px-2 py-2.5">
                            {r ? (
                              <>
                                <p className="font-semibold">{r.imam_profiles?.name || r.imam_name || '—'}</p>
                                {r.prayer === 'jumaat' && <p className="text-[11px] font-bold text-brand-600">Jumaat</p>}
                                {r.note && <p className="text-[11px] text-gold-700 dark:text-gold-200">⚠ {r.note}</p>}
                              </>
                            ) : (
                              <span className="text-navy-200">{fri && s.k === 'zohor' ? 'Jumaat' : '—'}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={Users} title="Jadual belum diterbitkan untuk tempoh ini" text="Wakil surau menerbitkan jadual melalui Login Pendaftar. Perubahan dipaparkan kepada semua jemaah secara automatik." />
      )}
      {notes.length > 0 && (
        <div className="clay mt-4 p-4">
          <p className="mb-2 font-extrabold">📝 Catatan perubahan jadual</p>
          <ul className="space-y-1 text-sm">
            {notes.map((n) => (
              <li key={n.id}>
                <b>
                  {formatTarikh(n.date, { pendek: true })} · {SLOTS.find((s) => s.k === n.prayer)?.l || 'Jumaat'}:
                </b>{' '}
                {n.note}
              </li>
            ))}
          </ul>
        </div>
      )}
      <DataStatus status={status} updatedAt={updatedAt} onRetry={reload} />
    </div>
  );
}
