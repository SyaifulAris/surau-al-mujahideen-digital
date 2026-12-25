import { Link } from 'react-router-dom';
import { ChevronRight, Info, MoonStar } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { PANDUAN_UMUM, SOLAT_SUNAT } from '../data/solatSunat';

export default function SolatSunat() {
  return (
    <div>
      <PageHeader title="Solat Sunat Pilihan" subtitle={`${SOLAT_SUNAT.length} solat · waktu, niat & tatacara`} icon={MoonStar} c={['#a5b4fc', '#4338ca']} />
      <div className="clay mb-4 bg-gradient-to-br from-navy-700 to-indigo-700 p-5! text-white">
        <p className="text-xl font-extrabold text-gold-200">Tahajjud, Taubat, Hajat, Istikharah, Tasbih, Gerhana…</p>
        <p className="mt-1 text-sm text-white/85">Tatacara mengikut mazhab Syafie berpandukan JAKIM dan Pejabat Mufti Wilayah Persekutuan — lengkap dengan lafaz niat, bacaan, doa dan dalil.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SOLAT_SUNAT.map((s, n) => (
          <Link key={s.id} to={`/ilmu/solat-sunat/${s.id}`} className="clay tilt press flex items-center gap-3 p-4 animate-fade-up" style={{ animationDelay: `${n * 30}ms` }}>
            <span className="icon3d text-2xl" style={{ width: 54, height: 54, ['--c1' as string]: s.c[0], ['--c2' as string]: s.c[1] }} aria-hidden>
              {s.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-extrabold text-navy-700 dark:text-white">{s.nama}</p>
                <Arabic size="text-base" className="shrink-0 leading-none">
                  {s.ar}
                </Arabic>
              </div>
              <p className="line-clamp-2 text-sm text-navy-500 dark:text-navy-100">{s.ringkas}</p>
              <p className="mt-1 text-xs font-bold text-indigo-700 dark:text-indigo-200">🕋 {s.rakaat}</p>
            </div>
            <ChevronRight className="shrink-0 text-navy-300" size={18} />
          </Link>
        ))}
      </div>

      <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-extrabold">
        <Info size={18} className="text-indigo-600" /> Panduan umum
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {PANDUAN_UMUM.map((p) => (
          <div key={p.tajuk} className="clay p-4">
            <p className="font-extrabold text-navy-700 dark:text-white">{p.tajuk}</p>
            <p className="mt-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{p.isi}</p>
            <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {p.sumber}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <ReviewBadge text="Tatacara menunggu semakan ustaz" />
      </div>
    </div>
  );
}
