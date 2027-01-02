import { CalendarRange, ExternalLink, Printer } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { NotifikasiSolat } from '../components/NotifikasiSolat';
import { usePrayerData } from '../hooks/usePrayerTimes';
import { JAKIM_PAGE, PRAYERS, ZONE_LABEL } from '../services/prayerTimes';
import { formatHijri, formatISO, formatTarikh, HARI, dowOf, klParts, todayKey } from '../utils/date';
import { cx } from '../utils/misc';

export default function WaktuSolat() {
  const { data, loading } = usePrayerData();
  const p = klParts();
  const ym = `${p.y}-${String(p.m).padStart(2, '0')}`;
  const today = todayKey();
  const days = (data?.days || []).filter((d) => d.date.startsWith(ym));
  const nextMonth = (data?.days || []).filter((d) => d.date > `${ym}-31`).slice(0, 31);

  return (
    <div>
      <PageHeader title="Jadual Waktu Solat" subtitle={`Zon ${ZONE_LABEL}`} icon={CalendarRange} c={['#a5b4fc', '#3730a3']} right={<button onClick={() => window.print()} className="btn3d ghost sm no-print" aria-label="Cetak"><Printer size={18} /></button>} />
      <NotifikasiSolat className="no-print mb-4" />
      <div className="clay mb-4 p-4 text-sm text-navy-500 dark:text-navy-100">
        <p>
          Sumber: <b>{data?.source || '—'}</b>
          {data?.fetchedAt && <> · dikemas kini {formatISO(data.fetchedAt)}</>}
        </p>
        <p className="mt-1">
          Kod zon <b>WLY01</b> meliputi Kuala Lumpur dan Putrajaya — termasuk kawasan Residensi Desa Satumas, Kuala Lumpur. Sahkan juga di{' '}
          <a className="inline-flex items-center gap-0.5 font-bold text-brand-600 underline dark:text-brand-200" href={JAKIM_PAGE} target="_blank" rel="noopener noreferrer">
            portal e-Solat JAKIM <ExternalLink size={12} />
          </a>
          .
        </p>
      </div>
      {loading && !days.length && <p className="text-center text-navy-400">Memuatkan…</p>}
      {[{ title: 'Bulan ini', list: days }, { title: 'Bulan hadapan', list: nextMonth }]
        .filter((s) => s.list.length)
        .map((s) => (
          <div key={s.title} className="clay mb-5 overflow-hidden p-0!">
            <p className="bg-brand-600 px-4 py-2.5 font-extrabold text-white">{s.title}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-brand-50 text-left text-xs uppercase tracking-wide text-brand-700 dark:bg-navy-800 dark:text-brand-100">
                    <th className="px-3 py-2">Tarikh</th>
                    <th className="px-2 py-2">Hijrah</th>
                    {PRAYERS.map((pr) => (
                      <th key={pr.key} className="px-2 py-2 text-center">
                        {pr.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.list.map((d) => {
                    const isToday = d.date === today;
                    const fri = dowOf(d.date) === 5;
                    return (
                      <tr key={d.date} className={cx('border-t border-navy-50 dark:border-navy-600', isToday && 'bg-gold-100 font-bold dark:bg-gold-700/30', fri && !isToday && 'bg-brand-50/50 dark:bg-brand-900/20')}>
                        <td className="whitespace-nowrap px-3 py-2">
                          <span className="font-semibold">{formatTarikh(d.date, { pendek: true })}</span> <span className="text-xs text-navy-400">{HARI[dowOf(d.date)].slice(0, 3)}</span>
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-xs text-navy-400 dark:text-navy-200">{formatHijri(d.hijri)}</td>
                        {PRAYERS.map((pr) => (
                          <td key={pr.key} className="px-2 py-2 text-center tabular-nums">
                            {d[pr.key]}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      {!loading && !days.length && <p className="clay p-4 text-center text-sm">Jadual bulanan belum dapat dimuatkan. Semak sambungan internet dan cuba lagi.</p>}
    </div>
  );
}
