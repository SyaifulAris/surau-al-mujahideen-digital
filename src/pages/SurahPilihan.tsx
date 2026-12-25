import { Link } from 'react-router-dom';
import { BookHeart, PlayCircle } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { NomborBintang } from '../components/QuranUI';
import { StatusPill } from '../components/IlmuUI';
import { SURAH } from '../data/quran';
import { NOTA_SURAH, SURAH_PILIHAN } from '../data/surahPilihan';

export default function SurahPilihan() {
  return (
    <div>
      <PageHeader title="Surah Pilihan" subtitle="Amalan, kelebihan & status hadis" icon={BookHeart} c={['#6ee7b7', '#145a46']} />
      <div className="clay mb-4 bg-gradient-to-br from-brand-600 to-navy-700 p-5! text-white">
        <p className="text-xl font-extrabold text-gold-200">Al-Kahfi, Yasin, as-Sajdah, ar-Rahman, al-Waqi‘ah, al-Mulk…</p>
        <p className="mt-1 text-sm text-white/85">Surah yang lazim diamalkan — bila dibaca dan apa kelebihannya menurut hadis. Ketik “Baca & dengar” untuk teks penuh, terjemahan Melayu dan audio.</p>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {SURAH_PILIHAN.map((p) => {
          const s = SURAH[p.no - 1];
          return (
            <article key={p.id} id={p.id} className="clay scroll-mt-24 p-4 animate-fade-up">
              <div className="flex items-start gap-3">
                <NomborBintang n={p.no} size={46} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-extrabold leading-snug text-navy-700 dark:text-white">{p.tajuk || `Surah ${s.nama}`}</h2>
                      <p className="text-xs text-navy-400 dark:text-navy-200">
                        {s.maksud} · {s.ayat} ayat · {s.jenis === 'M' ? 'Makkiyyah' : 'Madaniyyah'}
                      </p>
                    </div>
                    <Arabic size="text-2xl" className="shrink-0 leading-none">
                      {s.ar}
                    </Arabic>
                  </div>
                  {p.julukan && <p className="mt-1 text-sm font-bold text-brand-700 dark:text-brand-200">{p.julukan}</p>}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.amalan.map((a) => (
                  <span key={a} className="chip bg-gold-100 text-gold-800 dark:bg-gold-700/30 dark:text-gold-100">
                    🕰️ {a}
                  </span>
                ))}
              </div>
              <ul className="mt-3 space-y-2.5">
                {p.kelebihan.map((k) => (
                  <li key={k.teks} className="rounded-2xl bg-ivory p-3 dark:bg-navy-800">
                    <div className="mb-1">
                      <StatusPill s={k.status} />
                    </div>
                    <p className="text-sm leading-relaxed text-navy-700 dark:text-navy-50">{k.teks}</p>
                    <p className="mt-1 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {k.sumber}</p>
                  </li>
                ))}
              </ul>
              {p.nota && <p className="mt-2 text-sm text-navy-500 dark:text-navy-100">📝 {p.nota}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to={`/ilmu/quran/${p.no}${p.ayat ? `?ayat=${p.ayat}` : ''}`} className="btn3d sm">
                  <PlayCircle size={16} /> Baca & dengar
                </Link>
                {p.id === 'muawwidzatain' && (
                  <Link to="/ilmu/quran/114" className="btn3d ghost sm">
                    An-Nas
                  </Link>
                )}
                {p.id === 'kahfi' && (
                  <Link to="/ilmu/quran/18?ayat=1" className="btn3d ghost sm">
                    10 ayat awal
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ReviewBadge text="Kandungan menunggu semakan ustaz" />
      </div>
      <p className="mt-2 text-xs text-navy-400">{NOTA_SURAH}</p>
    </div>
  );
}
