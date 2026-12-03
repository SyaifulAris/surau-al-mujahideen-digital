import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, ChevronDown, Clapperboard, EyeOff, Eye, Pause, Play, Puzzle, Volume2 } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge, Sources } from '../components/ui';
import { BACAAN_SOLAT, NOTA_TRANSLITERASI } from '../data/bacaanSolat';
import { ytSearch } from '../data/fiqh';
import { useSettings } from '../hooks/useSettings';
import { cx } from '../utils/misc';

export default function BacaanSolat() {
  const [open, setOpen] = useState<string | null>(BACAAN_SOLAT[0].id);
  const [hideMs, setHideMs] = useState(false);
  const { settings, update } = useSettings();
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  const play = (src: string, key: string) => {
    if (playing === key) {
      audio.current?.pause();
      setPlaying(null);
      return;
    }
    audio.current?.pause();
    const a = new Audio(src);
    audio.current = a;
    a.onended = () => setPlaying(null);
    a.onerror = () => setPlaying(null);
    a.play().then(() => setPlaying(key)).catch(() => setPlaying(null));
  };

  return (
    <div>
      <PageHeader title="Maksud Bacaan Solat" subtitle="Fahami apa yang kita baca, ayat demi ayat" icon={BookMarked} c={['#7dd3fc', '#0369a1']} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <ReviewBadge text="Transliterasi & terjemahan menunggu semakan" />
        <button className={cx('btn3d sm', !settings.showRumi && 'ghost')} onClick={() => update({ showRumi: !settings.showRumi })}>
          {settings.showRumi ? <Eye size={16} /> : <EyeOff size={16} />} Rumi
        </button>
        <button className={cx('btn3d sm', hideMs && 'gold')} onClick={() => setHideMs((v) => !v)}>
          {hideMs ? <EyeOff size={16} /> : <Eye size={16} />} Mod hafazan
        </button>
        <Link to="/permainan/padan" className="btn3d navy sm">
          <Puzzle size={16} /> Permainan padanan
        </Link>
      </div>
      <p className="mb-4 text-xs text-navy-400 dark:text-navy-200">{NOTA_TRANSLITERASI}</p>
      <div className="space-y-3">
        {BACAAN_SOLAT.map((b, i) => {
          const isOpen = open === b.id;
          return (
            <section key={b.id} className="clay overflow-hidden p-0!">
              <button onClick={() => setOpen(isOpen ? null : b.id)} className="flex w-full items-center gap-3 p-4 text-left" aria-expanded={isOpen}>
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-sky-100 font-extrabold text-sky-700 dark:bg-sky-900/40 dark:text-sky-200">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-extrabold text-navy-700 dark:text-white">{b.tajuk}</p>
                  <p className="text-xs text-navy-400 dark:text-navy-200">{b.bila}</p>
                </div>
                <ChevronDown className={cx('transition', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div className="border-t border-navy-50 px-4 pb-4 dark:border-navy-600">
                  <ol className="mt-3 space-y-3">
                    {b.segmen.map((s, j) => {
                      const key = `${b.id}-${j}`;
                      return (
                        <li key={j} className="clay-inset p-3.5">
                          <div className="flex items-start gap-2">
                            <span className="mt-2 grid size-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-navy-400 dark:bg-navy-700">{j + 1}</span>
                            <div className="min-w-0 flex-1">
                              <Arabic size="text-2xl sm:text-3xl">{s.ar}</Arabic>
                              {settings.showRumi && <p className="mt-1 text-sm italic text-brand-700 dark:text-brand-200">{s.rumi}</p>}
                              <p className={cx('mt-1 text-[0.95rem] text-navy-600 transition dark:text-navy-50', hideMs && 'select-none blur-sm hover:blur-none')} onClick={(e) => hideMs && e.currentTarget.classList.toggle('blur-sm')}>
                                {s.ms}
                              </p>
                            </div>
                            {s.audio && (
                              <button onClick={() => play(s.audio!, key)} className="btn3d sm shrink-0" aria-label={playing === key ? 'Henti audio' : 'Main audio'}>
                                {playing === key ? <Pause size={16} /> : <Play size={16} />}
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-50">{b.penerangan}</p>
                  {b.nota && <p className="mt-2 rounded-2xl bg-navy-50 p-3 text-sm dark:bg-navy-800">⚖️ {b.nota}</p>}
                  {!b.segmen.some((s) => s.audio) && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-navy-400">
                      <Volume2 size={14} /> Audio daripada sumber yang sah belum tersedia untuk bacaan ini.
                    </p>
                  )}
                  <Sources items={b.sumber} />
                  <a href={ytSearch(b.videoQuery)} target="_blank" rel="noopener noreferrer" className="btn3d red sm mt-3">
                    <Clapperboard size={16} /> Video penerangan (carian Mufti WP)
                  </a>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
