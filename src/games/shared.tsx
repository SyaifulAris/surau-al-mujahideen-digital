import { useState, type ReactNode } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import { LEVELS } from '../data/permainan';
import type { Level } from '../types';
import { useProgress } from '../hooks/useProgress';
import { cx } from '../utils/misc';
import { Confetti } from '../components/Feedback';
import { Mascot } from '../components/Illustrations';
import type { BadgeId } from '../data/permainan';

export function LevelPicker({ value, onChange }: { value: Level; onChange: (l: Level) => void }) {
  return (
    <div className="mb-4 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tahap kesukaran">
      {LEVELS.map((l) => (
        <button key={l.id} role="radio" aria-checked={value === l.id} onClick={() => onChange(l.id)} className={cx('btn3d sm flex-col gap-0! py-2!', value !== l.id && 'ghost')}>
          <span className="text-base">
            {l.emoji} {l.label}
          </span>
          <span className="text-[10px] font-semibold opacity-80">{l.umur}</span>
        </button>
      ))}
    </div>
  );
}

export const levelRank = (l: Level) => ({ junior: 0, intermediate: 1, advanced: 2 })[l];

/** Simpan rekod, tambah XP & anugerah lencana selepas permainan tamat */
export function useFinish(game: string) {
  const { record, addXp, award } = useProgress();
  const [granted, setGranted] = useState<number | null>(null);
  const finish = (pct: number, xp: number, badge?: BadgeId | false) => {
    record(game, Math.round(pct));
    setGranted(addXp(xp));
    if (badge) award(badge);
  };
  return { finish, granted, reset: () => setGranted(null) };
}

export function ResultPanel({ pct, granted, onRetry, children, next }: { pct: number; granted: number | null; onRetry: () => void; children?: ReactNode; next?: ReactNode }) {
  const great = pct >= 80;
  return (
    <div className="clay p-5 text-center animate-pop">
      <Confetti show={great} />
      <div className="mx-auto w-24">
        <Mascot mood={great ? 'wow' : 'happy'} />
      </div>
      <p className="mt-2 text-2xl font-extrabold">{great ? 'MasyaAllah, hebat!' : pct >= 50 ? 'Bagus! Teruskan usaha.' : 'Tidak mengapa, jom cuba lagi!'}</p>
      <p className="mt-1 text-4xl font-extrabold text-brand-600 dark:text-brand-200">{Math.round(pct)}%</p>
      {granted !== null && (
        <p className="mt-1 flex items-center justify-center gap-1 font-bold text-gold-600">
          <Trophy size={18} /> {granted > 0 ? `+${granted} XP pembelajaran` : 'Had XP harian dicapai — rehat dahulu, sambung esok! 🌙'}
        </p>
      )}
      {children}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button className="btn3d ghost" onClick={onRetry}>
          <RotateCcw size={18} /> Main semula
        </button>
        {next}
      </div>
    </div>
  );
}

export function ProgressDots({ total, index, results }: { total: number; index: number; results: (boolean | null)[] }) {
  return (
    <div className="mb-3 flex flex-wrap gap-1.5" aria-label={`Soalan ${index + 1} daripada ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={cx('h-2.5 flex-1 rounded-full', results[i] === true ? 'bg-brand-500' : results[i] === false ? 'bg-red-400' : i === index ? 'bg-gold-400' : 'bg-navy-100 dark:bg-navy-700')} />
      ))}
    </div>
  );
}
