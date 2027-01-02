import { Link } from 'react-router-dom';
import { AlarmClock, BellRing, CalendarRange, RefreshCw, Sunrise, TriangleAlert, Sun, CloudSun, Sunset, MoonStar, Moon } from 'lucide-react';
import { usePrayerData, usePrayerToday } from '../hooks/usePrayerTimes';
import { PRAYERS, ZONE_LABEL, type PrayerKey } from '../services/prayerTimes';
import { countdown, format12, formatISO } from '../utils/date';
import { cx } from '../utils/misc';

const ICONS: Record<PrayerKey, typeof Sun> = { subuh: MoonStar, syuruk: Sunrise, zohor: Sun, asar: CloudSun, maghrib: Sunset, isyak: Moon };
const COLORS: Record<PrayerKey, [string, string]> = {
  subuh: ['#a5b4fc', '#3730a3'],
  syuruk: ['#fdba74', '#ea580c'],
  zohor: ['#fde047', '#ca8a04'],
  asar: ['#fcd34d', '#b45309'],
  maghrib: ['#fda4af', '#be123c'],
  isyak: ['#93c5fd', '#1e3a8a']
};

export function PrayerCard() {
  const { data, status, error, loading, refresh } = usePrayerData();
  const { day, current, next, remainingMs } = usePrayerToday(data);
  const cd = countdown(remainingMs);
  const stale = status === 'cache' && !!error;

  return (
    <section aria-labelledby="ws-title" className="animate-fade-up">
      <div className="clay shine relative overflow-hidden p-0!">
        <div className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-navy-700 p-5 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-gold-400/25 blur-2xl" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p id="ws-title" className="text-xs font-bold uppercase tracking-wider text-brand-100">Solat seterusnya</p>
              {next ? (
                <>
                  <p className="mt-1 text-3xl font-extrabold leading-none sm:text-4xl">{next.label}</p>
                  <p className="mt-1 text-lg font-bold text-gold-200">{format12(next.time)}</p>
                </>
              ) : (
                <p className="mt-1 text-xl font-bold">{loading ? 'Memuatkan…' : 'Data belum tersedia'}</p>
              )}
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 text-right backdrop-blur-sm ring-1 ring-white/20">
              <p className="flex items-center justify-end gap-1 text-[11px] font-bold uppercase tracking-wide text-brand-100">
                <AlarmClock size={13} /> Lagi
              </p>
              <p className="font-mono text-2xl font-extrabold tabular-nums sm:text-3xl" aria-live="off">
                {next ? cd.text : '--'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 p-4 sm:grid-cols-6">
          {PRAYERS.map((p) => {
            const I = ICONS[p.key];
            const active = current?.key === p.key && !!day;
            return (
              <div
                key={p.key}
                className={cx(
                  'relative flex flex-col items-center rounded-2xl px-1 py-3 text-center transition',
                  active ? 'scale-[1.04] bg-gradient-to-b from-gold-100 to-gold-200 text-navy-800 shadow-[0_6px_0_#b28f22,0_14px_24px_-12px_#8a6d18] dark:from-gold-300 dark:to-gold-500' : 'clay-inset'
                )}
              >
                {active && <span className="absolute -top-2 rounded-full bg-navy-700 px-2 py-0.5 text-[10px] font-bold text-white">SEKARANG</span>}
                <span className="icon3d mb-1.5" style={{ width: 34, height: 34, borderRadius: 12, ['--c1' as string]: COLORS[p.key][0], ['--c2' as string]: COLORS[p.key][1] }}>
                  <I size={17} />
                </span>
                <span className={cx('text-xs font-bold', active ? 'text-navy-700' : 'text-navy-400 dark:text-navy-200')}>{p.label}</span>
                <span className={cx('text-lg font-extrabold tabular-nums', active ? 'text-navy-800' : 'text-navy-700 dark:text-white')}>{day ? day[p.key] : '--:--'}</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-100/70 px-4 py-3 text-xs dark:border-navy-600">
          <div className="text-navy-400 dark:text-navy-200">
            <p>
              <span className="font-bold text-navy-600 dark:text-white">Zon {ZONE_LABEL}</span>
            </p>
            <p>
              Sumber: {data?.source || '—'} {data?.fetchedAt ? `· dikemas kini ${formatISO(data.fetchedAt)}` : ''}
            </p>
            {stale && (
              <p className="mt-1 flex items-center gap-1 font-semibold text-gold-700 dark:text-gold-200">
                <TriangleAlert size={13} /> Sambungan gagal — memaparkan data sah terakhir yang tersimpan (belum dikemas kini).
              </p>
            )}
            {status === 'none' && !loading && <p className="mt-1 font-semibold text-red-600">Waktu solat tidak dapat dimuatkan. Semak sambungan internet.</p>}
          </div>
          <div className="flex gap-2">
            <button onClick={() => refresh(true)} className="btn3d ghost sm" aria-label="Muat semula waktu solat">
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
            <Link to="/waktu-solat" className="btn3d ghost sm" aria-label="Notifikasi waktu solat" title="Notifikasi waktu solat">
              <BellRing size={16} />
            </Link>
            <Link to="/waktu-solat" className="btn3d sm">
              <CalendarRange size={16} /> Bulanan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
