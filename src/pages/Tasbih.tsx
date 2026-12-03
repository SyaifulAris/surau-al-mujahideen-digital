import { useEffect, useState } from 'react';
import { CircleDot, RotateCcw, Vibrate } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { load, save } from '../services/cache';
import { useSettings } from '../hooks/useSettings';
import { cx, vibrate } from '../utils/misc';

const ZIKIR = ['Subḥānallāh', 'Alḥamdulillāh', 'Allāhu akbar', 'Astaghfirullāh', 'Lā ilāha illallāh', 'Selawat'];

export default function Tasbih() {
  const saved = load('tasbih', { count: 0, target: 33, label: ZIKIR[0], rounds: 0 });
  const [count, setCount] = useState(saved.count);
  const [target, setTarget] = useState(saved.target);
  const [label, setLabel] = useState(saved.label);
  const [rounds, setRounds] = useState(saved.rounds);
  const [custom, setCustom] = useState('');
  const [bump, setBump] = useState(false);
  const { settings, update } = useSettings();

  useEffect(() => save('tasbih', { count, target, label, rounds }), [count, target, label, rounds]);

  const tap = () => {
    const n = count + 1;
    setBump(true);
    setTimeout(() => setBump(false), 120);
    if (n >= target) {
      setCount(0);
      setRounds((r: number) => r + 1);
      if (settings.haptics) vibrate([60, 60, 120]);
    } else {
      setCount(n);
      if (settings.haptics) vibrate(15);
    }
  };
  const pct = Math.min(100, (count / target) * 100);
  const R = 120;
  const C = 2 * Math.PI * R;

  return (
    <div>
      <PageHeader title="Tasbih Digital" subtitle="Ketik bulatan untuk mengira" icon={CircleDot} c={['#86efac', '#15803d']} />
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {ZIKIR.map((z) => (
          <button key={z} onClick={() => setLabel(z)} className={cx('btn3d sm shrink-0', label !== z && 'ghost')}>
            {z}
          </button>
        ))}
      </div>
      <div className="flex flex-col items-center">
        <button onClick={tap} className="relative grid place-items-center rounded-full outline-none" style={{ width: 280, height: 280 }} aria-label={`Kira ${label}. Kiraan semasa ${count} daripada ${target}`}>
          <svg width="280" height="280" className="absolute inset-0 -rotate-90">
            <circle cx="140" cy="140" r={R} stroke="currentColor" className="text-navy-100 dark:text-navy-700" strokeWidth="18" fill="none" />
            <circle cx="140" cy="140" r={R} stroke="url(#tg)" strokeWidth="18" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C - (pct / 100) * C} style={{ transition: 'stroke-dashoffset .2s' }} />
            <defs>
              <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#34d399" />
                <stop offset="1" stopColor="#d4af37" />
              </linearGradient>
            </defs>
          </svg>
          <span
            className={cx('icon3d grid place-items-center rounded-full! transition-transform', bump && 'scale-95')}
            style={{ width: 200, height: 200, ['--c1' as string]: '#6ee7b7', ['--c2' as string]: '#145a46' }}
          >
            <span className="flex flex-col items-center">
              <span className="text-6xl font-extrabold tabular-nums">{count}</span>
              <span className="text-sm font-bold text-brand-100">/ {target}</span>
            </span>
          </span>
        </button>
        <p className="mt-4 text-xl font-extrabold text-brand-700 dark:text-brand-200">{label}</p>
        <p className="text-sm text-navy-400">Pusingan lengkap: {rounds}</p>
      </div>
      <div className="clay mt-6 p-4">
        <p className="label">Sasaran</p>
        <div className="flex flex-wrap gap-2">
          {[33, 100].map((t) => (
            <button key={t} onClick={() => { setTarget(t); setCount(0); }} className={cx('btn3d sm', target !== t && 'ghost')}>
              {t}
            </button>
          ))}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const n = parseInt(custom, 10);
              if (n > 0 && n <= 10000) {
                setTarget(n);
                setCount(0);
              }
            }}
          >
            <input className="input w-28 py-2" inputMode="numeric" placeholder="Tersuai" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, ''))} />
            <button className="btn3d navy sm">Tetap</button>
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => { setCount(0); setRounds(0); }} className="btn3d red sm">
            <RotateCcw size={16} /> Reset
          </button>
          <button onClick={() => update({ haptics: !settings.haptics })} className={cx('btn3d sm', !settings.haptics && 'ghost')}>
            <Vibrate size={16} /> Getaran {settings.haptics ? 'ON' : 'OFF'}
          </button>
        </div>
        <p className="mt-3 text-xs text-navy-400">Getaran berfungsi pada peranti Android yang menyokongnya. iPhone tidak menyokong getaran daripada laman web. Bilangan zikir yang dicadangkan mengikut sumber dalam modul Zikir & Doa.</p>
      </div>
    </div>
  );
}
