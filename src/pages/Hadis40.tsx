import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookmarkCheck, Heart, PlayCircle, ScrollText, Search } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { HADIS40, HADIS40_STATUS_SEMAKAN } from '../data/hadis40';
import { useProgress } from '../hooks/useProgress';
import { cx } from '../utils/misc';

export default function Hadis40() {
  const { p } = useProgress();
  const [q, setQ] = useState('');
  const [fav, setFav] = useState(false);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return HADIS40.filter((h) => (!fav || p.favorites.includes(h.no)) && (!s || `${h.no} ${h.tema} ${h.terjemahan} ${h.perawi}`.toLowerCase().includes(s)));
  }, [q, fav, p.favorites]);
  const pct = Math.round((p.hadithRead.length / HADIS40.length) * 100);
  return (
    <div>
      <PageHeader title="Hadis 40 Imam Nawawi" subtitle="42 hadis · al-Arba‘in al-Nawawiyyah" icon={ScrollText} c={['#fde68a', '#b45309']} />
      <div className="clay mb-4 p-4">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>Kemajuan bacaan</span>
          <span className="text-brand-600 dark:text-brand-200">
            {p.hadithRead.length}/{HADIS40.length}
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-navy-50 dark:bg-navy-800">
          <div className="h-full rounded-full bg-gradient-to-r from-gold-400 to-brand-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        {p.lastHadith && (
          <Link to={`/ilmu/hadis-40/${p.lastHadith}`} className="btn3d gold sm mt-3">
            <PlayCircle size={17} /> Sambung bacaan: Hadis {p.lastHadith}
          </Link>
        )}
        <p className="mt-2 text-xs text-navy-400">Kemajuan disimpan pada peranti ini sahaja — tiada pendaftaran.</p>
      </div>
      <ReviewBadge className="mb-2" />
      <p className="mb-3 text-xs text-navy-400 dark:text-navy-200">{HADIS40_STATUS_SEMAKAN}</p>
      <div className="mb-4 flex gap-2">
        <label className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" size={20} />
          <input className="input pl-12" placeholder="Cari hadis (tema, perawi, kata kunci)" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button className={cx('btn3d', !fav && 'ghost')} onClick={() => setFav((v) => !v)} aria-pressed={fav} aria-label="Tapis kegemaran">
          <Heart size={20} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {list.map((h) => {
          const read = p.hadithRead.includes(h.no);
          return (
            <Link key={h.no} to={`/ilmu/hadis-40/${h.no}`} className="clay press flex items-center gap-3 p-3.5">
              <span className={cx('icon3d text-lg font-extrabold', read ? '' : 'grayscale-[0.4]')} style={{ width: 50, height: 50, ['--c1' as string]: read ? '#86efac' : '#fde68a', ['--c2' as string]: read ? '#15803d' : '#b45309' }}>
                {h.no}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold leading-snug text-navy-700 dark:text-white">{h.tema}</p>
                <p className="truncate text-xs text-navy-400 dark:text-navy-200">{h.perawi}</p>
              </div>
              {p.favorites.includes(h.no) && <Heart size={18} className="text-pink-500" fill="currentColor" />}
              {read && <BookmarkCheck size={18} className="text-brand-500" />}
            </Link>
          );
        })}
      </div>
      {!list.length && <p className="text-center text-navy-400">Tiada hadis sepadan.</p>}
    </div>
  );
}
