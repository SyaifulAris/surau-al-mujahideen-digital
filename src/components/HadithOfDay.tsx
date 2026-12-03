import { Link } from 'react-router-dom';
import { BookOpenText, ScrollText } from 'lucide-react';
import { hadisHariIni, HADIS40_SUMBER_TEKS } from '../data/hadis40';
import { useTable } from '../hooks/useTable';
import type { DailyHadithRow } from '../types';
import { todayKey } from '../utils/date';
import { safeUrl } from '../utils/misc';
import { APP_URL } from '../utils/share';
import { Arabic, ReviewBadge, VerifiedBadge } from './ui';
import { ShareRow } from './ShareRow';

export function HadithOfDay() {
  const today = todayKey();
  const { rows } = useTable<DailyHadithRow>('hadis-harian', (sb) => sb.from('daily_hadith').select('*').eq('status', 'published').eq('display_date', today).limit(1));
  const custom = rows.find((r) => r.display_date === today);
  const h = hadisHariIni(today);

  const ar = custom ? custom.arabic_text : h.arab;
  const ms = custom ? custom.translation : h.terjemahan;
  const sumber = custom ? `${custom.source}${custom.hadith_number ? ` (no. ${custom.hadith_number})` : ''}` : `${h.sumber} · Hadis 40 Imam al-Nawawi, no. ${h.no}`;
  const lesson = custom ? custom.lesson : h.pengajaran[0];
  const more = custom ? safeUrl(custom.read_more_url) : null;
  const share = `📜 *Hadis Pilihan Hari Ini*\n\n${ms}\n\n(${sumber})\n\n💡 ${lesson ?? ''}\n\n— Surau Al-Mujahideen Digital\n${APP_URL()}`;

  return (
    <section className="clay p-5 animate-fade-up">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="icon3d" style={{ width: 42, height: 42, borderRadius: 14, ['--c1' as string]: '#fde68a', ['--c2' as string]: '#b45309' }}>
            <ScrollText size={20} />
          </span>
          <div>
            <h2 className="font-extrabold text-navy-700 dark:text-white">Hadis Pilihan Hari Ini</h2>
            <p className="text-xs text-navy-400 dark:text-navy-200">{custom ? 'Dipilih oleh pihak surau' : `Tema: ${h.tema}`}</p>
          </div>
        </div>
        {custom ? <VerifiedBadge text="Disemak surau" /> : <ReviewBadge text="Terjemahan menunggu semakan" />}
      </div>
      <Arabic className="line-clamp-4" size="text-xl sm:text-2xl">
        {ar}
      </Arabic>
      <p className="mt-2 line-clamp-5 text-[0.95rem] leading-relaxed text-navy-600 dark:text-navy-50">{ms}</p>
      <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {sumber}</p>
      {lesson && (
        <p className="mt-3 rounded-2xl bg-brand-50 p-3 text-sm font-semibold text-brand-800 dark:bg-brand-900/40 dark:text-brand-100">
          💡 Pengajaran: {lesson}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {more ? (
          <a href={more} target="_blank" rel="noopener noreferrer" className="btn3d sm">
            <BookOpenText size={17} /> Baca selanjutnya
          </a>
        ) : (
          <Link to={`/ilmu/hadis-40/${h.no}`} className="btn3d sm">
            <BookOpenText size={17} /> Baca selanjutnya
          </Link>
        )}
        <ShareRow text={share} title="Hadis Pilihan Hari Ini" />
      </div>
      {!custom && <p className="mt-3 text-[11px] text-navy-300">{HADIS40_SUMBER_TEKS.label}</p>}
    </section>
  );
}
