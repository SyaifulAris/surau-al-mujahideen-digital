import { useMemo, useState } from 'react';
import { Puzzle } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { BACAAN_SOLAT } from '../data/bacaanSolat';
import type { Level } from '../types';
import { cx, shuffle, vibrate } from '../utils/misc';
import { LevelPicker, ResultPanel, useFinish } from './shared';

const PAIRS = [
  ['takbiratul-ihram', 0],
  ['rukuk', 0],
  ['sujud', 0],
  ['iktidal', 0],
  ['salam', 0],
  ['al-fatihah', 5],
  ['duduk-dua-sujud', 0],
  ['al-fatihah', 4],
  ['qunut', 0],
  ['tahiyat-awal', 3],
  ['al-fatihah', 1],
  ['doa-iftitah', 2]
].map(([id, seg]) => {
  const b = BACAAN_SOLAT.find((x) => x.id === id)!;
  const s = b.segmen[seg as number];
  return { id: `${id}-${seg}`, tajuk: b.tajuk, ar: s.ar, rumi: s.rumi, ms: s.ms };
});
const COUNT: Record<Level, number> = { junior: 4, intermediate: 6, advanced: 8 };

export default function PadanGame() {
  const [level, setLevel] = useState<Level>('junior');
  const [round, setRound] = useState(0);
  const items = useMemo(() => shuffle(PAIRS).slice(0, COUNT[level]), [level, round]);
  const right = useMemo(() => shuffle(items), [items]);
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const { finish, granted, reset } = useFinish('padan');
  const done = matched.length === items.length;
  const restart = () => {
    setRound((r) => r + 1);
    setMatched([]);
    setMistakes(0);
    setLeft(null);
    reset();
  };
  const pick = (id: string) => {
    if (!left) return;
    if (id === left) {
      const m = [...matched, id];
      setMatched(m);
      vibrate(20);
      if (m.length === items.length) {
        const pct = Math.max(0, 100 - mistakes * 10);
        finish(pct, items.length * 5 + (pct === 100 ? 10 : 0));
      }
    } else {
      setWrong(id);
      setMistakes((x) => x + 1);
      setTimeout(() => setWrong(null), 500);
    }
    setLeft(null);
  };
  return (
    <div>
      <PageHeader title="Padankan Maksud Bacaan" subtitle="Ketik bacaan, kemudian ketik maksudnya" icon={Puzzle} c={['#93c5fd', '#1d4ed8']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); restart(); }} />
      {done ? (
        <ResultPanel pct={Math.max(0, 100 - mistakes * 10)} granted={granted} onRetry={restart}>
          <p className="mt-1 text-sm text-navy-400">Kesilapan: {mistakes}</p>
        </ResultPanel>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2.5">
            {items.map((it) => (
              <button
                key={it.id}
                disabled={matched.includes(it.id)}
                onClick={() => setLeft(it.id)}
                className={cx('clay press w-full p-3 text-right transition', left === it.id && 'ring-4 ring-gold-400', matched.includes(it.id) && 'opacity-40')}
              >
                <span lang="ar" dir="rtl" className="arabic block text-xl leading-loose">
                  {it.ar}
                </span>
                <span className="block text-left text-[11px] font-semibold text-navy-400">{it.tajuk}</span>
              </button>
            ))}
          </div>
          <div className="space-y-2.5">
            {right.map((it) => (
              <button
                key={it.id}
                disabled={matched.includes(it.id) || !left}
                onClick={() => pick(it.id)}
                className={cx('clay press w-full p-3 text-left text-sm font-semibold transition', matched.includes(it.id) && 'bg-brand-50! opacity-60 dark:bg-brand-900/40!', wrong === it.id && 'animate-wiggle ring-4 ring-red-300', !left && !matched.includes(it.id) && 'opacity-80')}
              >
                {it.ms}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
