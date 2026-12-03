import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Droplets, Landmark, X } from 'lucide-react';
import { PageHeader, Sources } from '../components/ui';
import { SOLAT_SEQUENCES, WUDUK_STEPS, type StepItem } from '../data/permainan';
import type { Level } from '../types';
import { cx, shuffle } from '../utils/misc';
import { LevelPicker, ResultPanel, useFinish } from './shared';

export default function SusunGame({ mode }: { mode: 'wuduk' | 'solat' }) {
  const [level, setLevel] = useState<Level>('junior');
  const steps: StepItem[] = mode === 'wuduk' ? WUDUK_STEPS[level] : SOLAT_SEQUENCES[level].steps;
  const [seed, setSeed] = useState(0);
  const pool = useMemo(() => {
    let s = shuffle(steps);
    if (s.every((x, i) => x.id === steps[i].id) && s.length > 1) s = [...s.slice(1), s[0]];
    return s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [steps, seed]);
  const [order, setOrder] = useState<StepItem[]>([]);
  const [checked, setChecked] = useState(false);
  const { finish, granted, reset } = useFinish(mode);

  const restart = () => {
    setOrder([]);
    setChecked(false);
    setSeed((s) => s + 1);
    reset();
  };
  const remaining = pool.filter((p) => !order.find((o) => o.id === p.id));
  const correct = order.filter((o, i) => o.id === steps[i]?.id).length;
  const pct = (correct / steps.length) * 100;
  const move = (i: number, d: number) =>
    setOrder((o) => {
      const n = [...o];
      const j = i + d;
      if (j < 0 || j >= n.length) return o;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  const title = mode === 'wuduk' ? 'Susun Langkah Wuduk' : 'Susun Pergerakan Solat';
  return (
    <div>
      <PageHeader title={title} subtitle={mode === 'solat' ? SOLAT_SEQUENCES[level].tajuk : 'Ketik langkah mengikut tertib yang betul'} icon={mode === 'wuduk' ? Droplets : Landmark} c={mode === 'wuduk' ? ['#7dd3fc', '#0284c7'] : ['#fcd34d', '#b45309']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); setOrder([]); setChecked(false); reset(); }} />

      {checked && <ResultPanel pct={pct} granted={granted} onRetry={restart} />}

      <div className="clay mt-4 p-4">
        <p className="mb-2 text-sm font-bold text-navy-400">Susunan anda ({order.length}/{steps.length})</p>
        <ol className="space-y-2">
          {order.map((o, i) => {
            const ok = checked && o.id === steps[i].id;
            return (
              <li key={o.id} className={cx('flex items-center gap-2 rounded-2xl border-2 p-2.5 animate-pop', !checked && 'border-brand-200 bg-brand-50 dark:border-brand-700 dark:bg-brand-900/30', checked && ok && 'border-brand-400 bg-brand-50 dark:bg-brand-900/40', checked && !ok && 'border-red-300 bg-red-50 dark:bg-red-900/30')}>
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white font-extrabold text-brand-700 shadow-sm dark:bg-navy-700 dark:text-brand-100">{i + 1}</span>
                <span className="flex-1 font-semibold">{o.label}</span>
                {checked ? (
                  <span className={cx('chip', o.jenis === 'fardu' ? 'bg-brand-600 text-white' : 'bg-gold-200 text-gold-700')}>{o.jenis === 'fardu' ? (mode === 'wuduk' ? 'Fardu' : 'Rukun') : 'Sunat'}</span>
                ) : (
                  <>
                    <button className="press grid size-9 place-items-center rounded-xl bg-white dark:bg-navy-700" onClick={() => move(i, -1)} aria-label="Naik">
                      <ArrowUp size={16} />
                    </button>
                    <button className="press grid size-9 place-items-center rounded-xl bg-white dark:bg-navy-700" onClick={() => move(i, 1)} aria-label="Turun">
                      <ArrowDown size={16} />
                    </button>
                    <button className="press grid size-9 place-items-center rounded-xl bg-white text-red-500 dark:bg-navy-700" onClick={() => setOrder((x) => x.filter((y) => y.id !== o.id))} aria-label="Buang">
                      <X size={16} />
                    </button>
                  </>
                )}
              </li>
            );
          })}
          {!order.length && <li className="rounded-2xl border-2 border-dashed border-navy-100 p-4 text-center text-sm text-navy-300 dark:border-navy-600">Ketik kad di bawah mengikut urutan…</li>}
        </ol>
      </div>

      {!checked && (
        <>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {remaining.map((r) => (
              <button key={r.id} onClick={() => setOrder((o) => [...o, r])} className="clay press p-3.5 text-left font-bold animate-fade-up">
                {r.label}
              </button>
            ))}
          </div>
          <button disabled={order.length !== steps.length} className="btn3d mt-4 w-full text-lg" onClick={() => {
            setChecked(true);
            const p = (order.filter((o, i) => o.id === steps[i].id).length / steps.length) * 100;
            finish(p, Math.round(p / 10) * 2, p === 100 && (mode === 'wuduk' ? 'bintang-wuduk' : 'bijak-solat'));
          }}>
            <CheckCircle2 /> Semak susunan
          </button>
        </>
      )}

      {checked && (
        <div className="clay mt-4 p-4 animate-fade-up">
          <p className="mb-2 font-extrabold">✅ Susunan yang betul</p>
          <ol className="space-y-1.5 text-sm">
            {steps.map((s, i) => (
              <li key={s.id} className="flex items-center gap-2">
                <b className="w-6">{i + 1}.</b> <span className="flex-1">{s.label}</span>
                <span className={cx('chip', s.jenis === 'fardu' ? 'bg-brand-100 text-brand-700' : 'bg-gold-100 text-gold-700')}>{s.jenis === 'fardu' ? (mode === 'wuduk' ? 'Fardu' : 'Rukun') : 'Sunat'}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-navy-600 dark:text-navy-100">
            {mode === 'wuduk'
              ? 'Fardu wuduk mesti dilakukan dengan tertib. Amalan sunat menyempurnakan wuduk; meninggalkannya tidak membatalkan wuduk.'
              : 'Rukun solat mesti dilakukan mengikut tertib. Perkara sunat (seperti doa iftitah, surah dan tahiyat awal) menyempurnakan solat; meninggalkannya tidak membatalkan solat.'}
          </p>
          <Sources items={[{ label: 'Al-Fiqh al-Manhaji (Mazhab Syafie)' }, { label: 'Matan al-Ghayah wa al-Taqrib' }]} />
        </div>
      )}
    </div>
  );
}
