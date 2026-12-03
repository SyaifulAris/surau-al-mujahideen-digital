import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Landmark, Search } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { KATEGORI_PANDUAN, PANDUAN_SOLAT } from '../data/panduanSolat';
import { cx } from '../utils/misc';

export default function PanduanSolat() {
  const [cat, setCat] = useState<'semua' | keyof typeof KATEGORI_PANDUAN>('semua');
  const [q, setQ] = useState('');
  const list = PANDUAN_SOLAT.filter((t) => (cat === 'semua' || t.kategori === cat) && (t.tajuk + t.ringkasan + t.poin.join(' ')).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader title="Panduan Solat" subtitle="Mazhab Syafie · rujukan pihak berautoriti" icon={Landmark} />
      <ReviewBadge className="mb-3" text="Kandungan menunggu semakan ustaz surau" />
      <label className="relative mb-3 block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" size={20} />
        <input className="input pl-12" placeholder="Cari topik… (cth: masbuk, sujud sahwi)" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {(['semua', 'asas', 'jemaah', 'masalah'] as const).map((k) => (
          <button key={k} onClick={() => setCat(k)} className={cx('btn3d sm shrink-0', cat !== k && 'ghost')}>
            {k === 'semua' ? '✨ Semua' : `${KATEGORI_PANDUAN[k].emoji} ${KATEGORI_PANDUAN[k].label}`}
          </button>
        ))}
      </div>
      {(['asas', 'jemaah', 'masalah'] as const)
        .filter((k) => cat === 'semua' || cat === k)
        .map((k) => {
          const items = list.filter((t) => t.kategori === k);
          if (!items.length) return null;
          return (
            <section key={k} className="mb-6">
              <h2 className="mb-2 text-lg font-extrabold">
                {KATEGORI_PANDUAN[k].emoji} {KATEGORI_PANDUAN[k].label}
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {items.map((t) => (
                  <Link key={t.id} to={`/ilmu/panduan-solat/${t.id}`} className="clay press flex items-center gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-extrabold text-navy-700 dark:text-white">{t.tajuk}</p>
                      <p className="line-clamp-2 text-sm text-navy-400 dark:text-navy-200">{t.ringkasan}</p>
                    </div>
                    <ChevronRight className="shrink-0 text-navy-300" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      {!list.length && <p className="text-center text-navy-400">Tiada topik sepadan.</p>}
    </div>
  );
}
