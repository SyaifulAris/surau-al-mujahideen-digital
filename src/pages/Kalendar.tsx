import { useMemo, useState } from 'react';
import { CalendarDays, CalendarPlus, ChevronLeft, ChevronRight, Clock, Download, MapPin, Share2 } from 'lucide-react';
import { DataStatus } from '../components/DataStatus';
import { EmptyState, PageHeader, Pill } from '../components/ui';
import { useTable } from '../hooks/useTable';
import { qEvents } from '../services/content';
import type { EventItem } from '../types';
import { BULAN, dowOf, format12, formatTarikh, HARI, parseKey, todayKey } from '../utils/date';
import { buildIcs, downloadFile } from '../utils/ics';
import { cx, safeUrl } from '../utils/misc';
import { APP_URL, shareWhatsApp } from '../utils/share';

export const KATEGORI_AKTIVITI = ['Kuliah agama', 'Program komuniti', 'Aktiviti kanak-kanak', 'Program Ramadan', 'Majlis ilmu', 'Hari kebesaran Islam', 'Gotong-royong', 'Program kebajikan'];

export default function Kalendar() {
  const today = todayKey();
  const t = parseKey(today);
  const [ym, setYm] = useState({ y: t.y, m: t.m });
  const [sel, setSel] = useState<string | null>(null);
  const from = `${ym.y}-${String(ym.m).padStart(2, '0')}-01`;
  const lastDay = new Date(Date.UTC(ym.y, ym.m, 0)).getUTCDate();
  const to = `${ym.y}-${String(ym.m).padStart(2, '0')}-${lastDay}`;
  const month = useTable<EventItem>(`events-${from}`, qEvents(from, to), { realtime: ['events'] });
  const upcoming = useTable<EventItem>('events-upcoming', qEvents(today), { realtime: ['events'] });

  const cells = useMemo(() => {
    const first = dowOf(from);
    const lead = (first + 6) % 7; // mula Isnin
    const arr: (string | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= lastDay; d++) arr.push(`${ym.y}-${String(ym.m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    while (arr.length % 7) arr.push(null);
    return arr;
  }, [from, lastDay, ym]);

  const on = (d: string) => month.rows.filter((e) => e.start_date <= d && (e.end_date || e.start_date) >= d);
  const list = sel ? on(sel) : upcoming.rows.slice(0, 20);
  const move = (n: number) => {
    const d = new Date(Date.UTC(ym.y, ym.m - 1 + n, 1));
    setYm({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1 });
    setSel(null);
  };

  return (
    <div>
      <PageHeader
        title="Kalendar Aktiviti"
        subtitle="Program & majlis ilmu surau"
        icon={CalendarDays}
        c={['#fdba74', '#c2410c']}
        right={
          upcoming.rows.length > 0 && (
            <button className="btn3d ghost sm" onClick={() => downloadFile('aktiviti-surau-al-mujahideen.ics', buildIcs(upcoming.rows), 'text/calendar')} title="Eksport semua ke kalendar">
              <Download size={17} />
            </button>
          )
        }
      />
      <div className="clay p-4">
        <div className="mb-3 flex items-center justify-between">
          <button className="btn3d ghost sm" onClick={() => move(-1)} aria-label="Bulan sebelum">
            <ChevronLeft size={18} />
          </button>
          <p className="font-extrabold">
            {BULAN[ym.m - 1]} {ym.y}
          </p>
          <button className="btn3d ghost sm" onClick={() => move(1)} aria-label="Bulan seterusnya">
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-navy-400">
          {['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            if (!d) return <span key={i} />;
            const ev = on(d);
            const isT = d === today;
            return (
              <button
                key={d}
                onClick={() => setSel(sel === d ? null : d)}
                className={cx('press relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm font-bold', sel === d ? 'bg-brand-600 text-white' : isT ? 'bg-gold-200 text-navy-800' : 'clay-inset', dowOf(d) === 5 && sel !== d && !isT && 'text-brand-600')}
                aria-label={`${formatTarikh(d)}${ev.length ? `, ${ev.length} aktiviti` : ''}`}
              >
                {parseKey(d).d}
                {ev.length > 0 && <span className={cx('absolute bottom-1 size-1.5 rounded-full', sel === d ? 'bg-white' : 'bg-orange-500')} />}
              </button>
            );
          })}
        </div>
      </div>
      <h2 className="mb-2 mt-5 text-lg font-extrabold">{sel ? `Aktiviti ${formatTarikh(sel, { hari: true })}` : 'Program akan datang'}</h2>
      <div className="grid gap-3">
        {list.map((e) => (
          <EventCard key={e.id} e={e} />
        ))}
      </div>
      {!list.length && <EmptyState icon={CalendarDays} title={sel ? 'Tiada aktiviti pada tarikh ini' : 'Belum ada program akan datang'} text="Aktiviti diterbitkan oleh wakil surau melalui Portal Pentadbir." />}
      <DataStatus status={upcoming.status} updatedAt={upcoming.updatedAt} onRetry={upcoming.reload} />
    </div>
  );
}

function EventCard({ e }: { e: EventItem }) {
  const poster = safeUrl(e.poster_url);
  const link = safeUrl(e.link_url);
  const share = `🗓 *${e.title}*\n${formatTarikh(e.start_date, { hari: true })}${e.start_time ? `, ${format12(e.start_time)}` : ''}\n📍 ${e.location || 'Surau Al-Mujahideen'}\n${e.description || ''}\n\n— Surau Al-Mujahideen Digital\n${APP_URL()}`;
  return (
    <article className="clay overflow-hidden p-0!">
      {poster && <img src={poster} alt={`Poster ${e.title}`} loading="lazy" className="max-h-96 w-full bg-navy-50 object-contain dark:bg-navy-800" />}
      <div className="flex gap-3 p-4">
        <div className="flex w-14 shrink-0 flex-col items-center rounded-2xl bg-orange-100 py-2 text-orange-700 dark:bg-orange-900/30 dark:text-orange-200">
          <span className="text-xl font-extrabold leading-none">{parseKey(e.start_date).d}</span>
          <span className="text-[11px] font-bold uppercase">{BULAN[parseKey(e.start_date).m - 1].slice(0, 3)}</span>
          <span className="text-[10px]">{HARI[dowOf(e.start_date)].slice(0, 3)}</span>
        </div>
        <div className="min-w-0 flex-1">
          <Pill tone="gold">{e.category}</Pill>
          <p className="mt-1 font-extrabold leading-snug">{e.title}</p>
          <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-navy-500 dark:text-navy-100">
            {e.start_time && (
              <span className="flex items-center gap-1">
                <Clock size={14} /> {format12(e.start_time)}
                {e.end_time ? ` – ${format12(e.end_time)}` : ''}
              </span>
            )}
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {e.location || 'Surau Al-Mujahideen'}
            </span>
          </div>
          {e.description && <p className="mt-1 whitespace-pre-line text-sm text-navy-500 dark:text-navy-100">{e.description}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn3d sm" onClick={() => downloadFile(`${e.title.replace(/[^\w\s-]/g, '').slice(0, 40) || 'aktiviti'}.ics`, buildIcs([e]), 'text/calendar')}>
              <CalendarPlus size={16} /> Simpan ke kalendar
            </button>
            <button className="btn3d sm" style={{ ['--b' as string]: '#25D366', ['--bs' as string]: '#128C7E' }} onClick={() => shareWhatsApp(share)}>
              <Share2 size={16} /> WhatsApp
            </button>
            {link && (
              <a className="btn3d ghost sm" href={link} target="_blank" rel="noopener noreferrer">
                Pautan
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
