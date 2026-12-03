import { useEffect, useMemo, useState } from 'react';
import { Layers3 } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { MEMORI_SETS } from '../data/permainan';
import type { Level } from '../types';
import { cx, shuffle, vibrate } from '../utils/misc';
import { LevelPicker, ResultPanel, useFinish } from './shared';

const N: Record<Level, number> = { junior: 4, intermediate: 6, advanced: 8 };

export default function MemoriGame() {
  const [level, setLevel] = useState<Level>('junior');
  const [set, setSet] = useState('campur');
  const [round, setRound] = useState(0);
  const cards = useMemo(() => {
    const src = set === 'campur' ? MEMORI_SETS.flatMap((s) => s.pairs) : MEMORI_SETS.find((s) => s.id === set)!.pairs;
    const pairs = shuffle(src).slice(0, N[level]);
    return shuffle(pairs.flatMap(([a, b], i) => [{ k: `${i}a`, p: i, t: a, side: 'a' }, { k: `${i}b`, p: i, t: b, side: 'b' }]));
  }, [level, set, round]);
  const [open, setOpen] = useState<string[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const { finish, granted, reset } = useFinish('memori');
  const pairs = cards.length / 2;
  const done = found.length === pairs && pairs > 0;
  const pct = Math.max(30, Math.min(100, Math.round((pairs / Math.max(moves, pairs)) * 100) + 10));

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open.map((k) => cards.find((c) => c.k === k)!);
    const t = setTimeout(() => {
      if (a.p === b.p) {
        setFound((f) => [...f, a.p]);
        vibrate(25);
      }
      setOpen([]);
    }, a.p === b.p ? 350 : 900);
    return () => clearTimeout(t);
  }, [open, cards]);

  useEffect(() => {
    if (done) finish(pct, pairs * 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const restart = () => {
    setRound((r) => r + 1);
    setOpen([]);
    setFound([]);
    setMoves(0);
    reset();
  };
  const flip = (k: string) => {
    if (open.length >= 2 || open.includes(k)) return;
    const c = cards.find((x) => x.k === k)!;
    if (found.includes(c.p)) return;
    setOpen((o) => [...o, k]);
    if (open.length === 1) setMoves((m) => m + 1);
  };

  return (
    <div>
      <PageHeader title="Memori Islam" subtitle="Terbalikkan kad & cari pasangannya" icon={Layers3} c={['#f9a8d4', '#be185d']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); restart(); }} />
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {[{ id: 'campur', tajuk: 'Campur' }, ...MEMORI_SETS].map((s) => (
          <button key={s.id} onClick={() => { setSet(s.id); restart(); }} className={cx('btn3d sm shrink-0', set !== s.id && 'ghost')}>
            {s.tajuk}
          </button>
        ))}
      </div>
      <p className="mb-3 text-center text-sm font-bold text-navy-400">
        Langkah: {moves} · Pasangan: {found.length}/{pairs}
      </p>
      {done ? (
        <ResultPanel pct={pct} granted={granted} onRetry={restart} />
      ) : (
        <div className={cx('mx-auto grid max-w-lg gap-2.5', cards.length > 12 ? 'grid-cols-4' : 'grid-cols-3 sm:grid-cols-4')}>
          {cards.map((c) => {
            const on = open.includes(c.k) || found.includes(c.p);
            return (
              <button key={c.k} onClick={() => flip(c.k)} className={cx('flip aspect-[3/4] w-full', on && 'on')} aria-label={on ? c.t : 'Kad tertutup'}>
                <div className="flip-inner">
                  <div className="flip-face icon3d grid! place-items-center rounded-2xl! text-3xl" style={{ ['--c1' as string]: '#f9a8d4', ['--c2' as string]: '#9d174d' }}>
                    ✦
                  </div>
                  <div className={cx('flip-face flip-back grid place-items-center rounded-2xl p-1.5 text-center text-[13px] font-extrabold leading-tight shadow-lg', found.includes(c.p) ? 'bg-brand-100 text-brand-800' : c.side === 'a' ? 'bg-white text-navy-700' : 'bg-gold-50 text-gold-700')}>
                    {c.t}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
