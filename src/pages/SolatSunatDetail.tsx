import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CircleDot, Clock, ExternalLink, Layers, MoonStar, Scale } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { DoaKad, StatusPill } from '../components/IlmuUI';
import { SOLAT_SUNAT } from '../data/solatSunat';
import { useSettings } from '../hooks/useSettings';
import { cx, safeUrl } from '../utils/misc';

export default function SolatSunatDetail() {
  const { id } = useParams();
  const s = SOLAT_SUNAT.find((x) => x.id === id);
  const { settings } = useSettings();
  const [niatI, setNiatI] = useState(0);
  if (!s) return <Navigate to="/ilmu/solat-sunat" replace />;
  const niat = s.niat[Math.min(niatI, s.niat.length - 1)];
  const idx = SOLAT_SUNAT.indexOf(s);
  const seterus = SOLAT_SUNAT[(idx + 1) % SOLAT_SUNAT.length];

  return (
    <div>
      <PageHeader title={s.nama} subtitle={s.ringkas} icon={MoonStar} c={s.c} back="/ilmu/solat-sunat" />
      <div className="clay mb-4 flex items-center gap-4 p-4!" style={{ background: `linear-gradient(135deg, ${s.c[0]}33, transparent)` }}>
        <span className="text-5xl" aria-hidden>
          {s.emoji}
        </span>
        <Arabic size="text-3xl sm:text-4xl" className="flex-1 text-right">
          {s.ar}
        </Arabic>
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-3">
        {(
          [
            ['Hukum', s.hukum, Scale],
            ['Waktu', s.waktu, Clock],
            ['Rakaat', s.rakaat, Layers]
          ] as const
        ).map(([t, v, I]) => (
          <div key={t} className="clay p-3.5!">
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-200">
              <I size={14} /> {t}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-navy-700 dark:text-navy-50">{v}</p>
          </div>
        ))}
      </div>

      <section className="clay mb-4 p-4">
        <h2 className="mb-2 font-extrabold">🎯 Lafaz niat</h2>
        {s.niat.length > 1 && (
          <div className="mb-3 flex flex-wrap gap-1.5" role="tablist">
            {s.niat.map((n, k) => (
              <button key={k} role="tab" aria-selected={k === niatI} onClick={() => setNiatI(k)} className={cx('btn3d sm', k !== niatI && 'ghost')}>
                {n.label || `Niat ${k + 1}`}
              </button>
            ))}
          </div>
        )}
        <Arabic size="text-2xl sm:text-3xl" className="leading-[2.1]">
          {niat.ar}
        </Arabic>
        {settings.showRumi && <p className="mt-1 text-sm italic text-brand-700 dark:text-brand-200">{niat.rumi}</p>}
        <p className="mt-1 text-[0.95rem] text-navy-600 dark:text-navy-50">“{niat.ms}”</p>
        <p className="mt-2 text-xs text-navy-400 dark:text-navy-200">Niat di dalam hati ketika takbiratul ihram; melafazkannya sebelum takbir adalah sunat menurut mazhab Syafie.</p>
      </section>

      <section className="clay mb-4 p-4">
        <h2 className="mb-2 font-extrabold">🧎 Tatacara</h2>
        <ol className="space-y-2">
          {s.langkah.map((l, k) => (
            <li key={k} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-indigo-600 text-xs font-extrabold text-white">{k + 1}</span>
              <p className="pt-0.5 text-[0.95rem] leading-relaxed text-navy-700 dark:text-navy-50">{l}</p>
            </li>
          ))}
        </ol>
        {s.bacaan && <p className="mt-3 rounded-2xl bg-ivory p-3 text-sm dark:bg-navy-800">📖 {s.bacaan}</p>}
        {s.jadual && (
          <div className="mt-3 overflow-hidden rounded-2xl border border-navy-100 dark:border-navy-600">
            <p className="bg-indigo-50 px-3 py-2 text-sm font-extrabold text-indigo-800 dark:bg-navy-700 dark:text-indigo-100">{s.jadual.tajuk}</p>
            <table className="w-full text-sm">
              <tbody>
                {s.jadual.baris.map(([a, b]) => (
                  <tr key={a} className="border-t border-navy-100 dark:border-navy-600">
                    <td className="px-3 py-2 text-navy-700 dark:text-navy-50">{a}</td>
                    <td className="px-3 py-2 text-right font-bold text-navy-700 dark:text-white">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {s.id === 'tarawih' && (
          <Link to="/ilmu/puasa?t=tarawih" className="btn3d ghost sm mt-3">
            📢 Bacaan bilal, Doa Kamilin & tahlil witir
          </Link>
        )}
        {s.id === 'tasbih' && (
          <Link to="/ilmu/tasbih" className="btn3d ghost sm mt-3">
            <CircleDot size={16} /> Buka tasbih digital
          </Link>
        )}
      </section>

      {s.zikirDoa && s.zikirDoa.length > 0 && (
        <section className="mb-4">
          <h2 className="mb-2 font-extrabold">🤲 Bacaan & doa</h2>
          <div className="space-y-3">
            {s.zikirDoa.map((d) => (
              <DoaKad key={d.tajuk} tajuk={d.tajuk} ar={d.ar} rumi={d.rumi} ms={d.ms} sumber={d.sumber} bilangan={d.bilangan} status={d.status} />
            ))}
          </div>
        </section>
      )}

      <section className="clay mb-4 p-4">
        <h2 className="mb-2 font-extrabold">📜 Dalil</h2>
        <ul className="space-y-2.5">
          {s.dalil.map((d) => (
            <li key={d.sumber} className="rounded-2xl bg-ivory p-3 dark:bg-navy-800">
              <div className="mb-1">
                <StatusPill s={d.status} />
              </div>
              {d.ar && (
                <Arabic size="text-xl" className="mb-1 leading-[2]">
                  {d.ar}
                </Arabic>
              )}
              <p className="text-sm leading-relaxed text-navy-700 dark:text-navy-50">{d.teks}</p>
              <p className="mt-1 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {d.sumber}</p>
            </li>
          ))}
        </ul>
      </section>

      {s.catatan && s.catatan.length > 0 && (
        <section className="clay mb-4 p-4">
          <h2 className="mb-2 font-extrabold">📝 Catatan</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-navy-700 dark:text-navy-50">
            {s.catatan.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="clay mb-4 p-4">
        <h2 className="mb-2 font-extrabold">🔗 Rujukan</h2>
        <ul className="space-y-1.5 text-sm">
          {s.rujukan.map((r) => {
            const u = safeUrl(r.url);
            return (
              <li key={r.label}>
                {u ? (
                  <a href={u} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-700 underline-offset-2 hover:underline dark:text-brand-200">
                    {r.label} <ExternalLink size={13} />
                  </a>
                ) : (
                  r.label
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <ReviewBadge text="Tatacara menunggu semakan ustaz" />
        <Link to={`/ilmu/solat-sunat/${seterus.id}`} className="btn3d ghost sm">
          Seterusnya: {seterus.nama} →
        </Link>
      </div>
    </div>
  );
}
