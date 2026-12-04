import { useCallback, useEffect, useRef, useState } from 'react';
import { Gauge, Loader2, Pause, Play, Repeat, Volume2 } from 'lucide-react';
import type { ContohAyat } from '../data/tajwid';
import { surahLabel } from '../data/tajwid';
import { cx } from '../utils/misc';

/* ---------------- Teks Melayu bercampur Arab: asingkan arah tulisan (bidi) supaya susunan betul ---------------- */
const AR_RUN = /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u00A0]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g;
export function TeksAr({ t }: { t: string }) {
  const parts = t.split(AR_RUN);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <bdi key={i} dir="rtl" lang="ar" className="arabic mx-0.5 text-[1.2em] leading-none text-teal-700 dark:text-teal-200">
            {p}
          </bdi>
        ) : (
          p
        )
      )}
    </>
  );
}

/* ---------------- Pemain audio tunggal (hanya satu audio dimainkan pada satu masa) ---------------- */
let current: HTMLAudioElement | null = null;
let currentStop: (() => void) | null = null;

export function useAudioPlayer() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    ref.current?.pause();
    ref.current = null;
    setPlaying(null);
    setLoading(null);
  }, []);

  const play = useCallback(
    (id: string, src: string, opts: { rate?: number; loop?: boolean } = {}) => {
      if (playing === id) return stop();
      current?.pause();
      currentStop?.();
      const a = new Audio(src);
      a.preload = 'auto';
      a.playbackRate = opts.rate ?? 1;
      a.loop = !!opts.loop;
      ref.current = a;
      current = a;
      currentStop = stop;
      setError(null);
      setLoading(id);
      a.oncanplay = () => setLoading((l) => (l === id ? null : l));
      a.onplaying = () => {
        setLoading(null);
        setPlaying(id);
      };
      a.onended = () => setPlaying((p) => (p === id ? null : p));
      a.onerror = () => {
        setLoading(null);
        setPlaying(null);
        setError(id);
      };
      a.play().catch(() => {
        setLoading(null);
        setError(id);
      });
    },
    [playing, stop]
  );

  useEffect(() => () => ref.current?.pause(), []);
  return { play, stop, playing, loading, error };
}

/* ---------------- Meter harakat (animasi ketukan) ---------------- */
export function HarakatMeter({ values, auto = false, compact }: { values: number[]; auto?: boolean; compact?: boolean }) {
  const [sel, setSel] = useState(values[0]);
  const [beat, setBeat] = useState(-1);
  const timer = useRef<number | null>(null);
  const run = useCallback((n: number) => {
    if (timer.current) window.clearInterval(timer.current);
    setSel(n);
    setBeat(0);
    let i = 0;
    timer.current = window.setInterval(() => {
      i++;
      if (i >= n) {
        window.clearInterval(timer.current!);
        timer.current = null;
        window.setTimeout(() => setBeat(-1), 500);
      }
      setBeat(Math.min(i, n - 1));
    }, 450);
  }, []);
  useEffect(() => {
    if (auto) run(values[values.length - 1]);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [auto, run, values]);
  return (
    <div className={cx('clay-inset p-3', compact && 'p-2.5')}>
      <div className="flex flex-wrap items-center gap-2">
        <Gauge size={16} className="text-brand-600" />
        <span className="text-xs font-bold text-navy-500 dark:text-navy-200">Ketuk untuk rasa panjangnya:</span>
        {values.map((v) => (
          <button key={v} onClick={() => run(v)} className={cx('chip press py-1.5', sel === v ? 'bg-brand-600 text-white' : 'bg-white text-navy-600 dark:bg-navy-700 dark:text-white')}>
            {v} harakat
          </button>
        ))}
      </div>
      <div className="mt-2.5 flex gap-1.5" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={cx(
              'h-4 flex-1 rounded-full transition-all duration-200',
              i < sel ? 'bg-brand-200 dark:bg-brand-800' : 'bg-navy-100 opacity-40 dark:bg-navy-700',
              beat >= i && i < sel && 'scale-y-125 bg-gradient-to-r from-brand-400 to-gold-400 shadow-[0_0_10px_rgba(212,160,23,.5)]'
            )}
          />
        ))}
      </div>
      <p className="mt-1.5 text-[11px] text-navy-400">Anggaran: 1 harakat ≈ tempoh membuka/menggenggam satu jari. Animasi ini sebagai panduan rentak sahaja.</p>
    </div>
  );
}

/* ---------------- Paparan ayat dengan perkataan disorot + butang audio ---------------- */
export function AyahView({ c, id, color = '#b45309', showNota = true }: { c: ContohAyat; id: string; color?: string; showNota?: boolean }) {
  const { play, playing, loading, error } = useAudioPlayer();
  const [slow, setSlow] = useState(false);
  const [loop, setLoop] = useState(false);
  const wid = `${id}-w`;
  const aid = `${id}-a`;
  const btn = (k: string, label: string, src: string, opts: { rate?: number; loop?: boolean }, Icon = Volume2) => (
    <button onClick={() => play(k, src, opts)} className={cx('btn3d sm', k === aid && 'ghost')} aria-label={label}>
      {loading === k ? <Loader2 className="animate-spin" size={16} /> : playing === k ? <Pause size={16} /> : <Icon size={16} />} {label}
    </button>
  );
  return (
    <div className="clay p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="chip bg-navy-100 text-navy-600 dark:bg-navy-700 dark:text-white">{surahLabel(c.key)}</span>
        {c.translit && <span className="text-xs italic text-navy-400">{c.translit}</span>}
      </div>
      <p lang="ar" dir="rtl" className="arabic text-[1.9rem] leading-[2.3] text-navy-700 dark:text-gold-50">
        {c.words.map((w, i) => (
          <span key={i}>
            {i === c.hl ? (
              <button
                onClick={() => play(wid, c.wordAudio, { rate: slow ? 0.7 : 1, loop })}
                className={cx('rounded-xl px-1.5 transition', playing === wid && 'animate-pulse')}
                style={{ background: `${color}22`, color, boxShadow: `inset 0 -3px 0 ${color}` }}
                title="Dengar perkataan ini"
              >
                {w}
              </button>
            ) : (
              <span className="opacity-80">{w}</span>
            )}{' '}
          </span>
        ))}
        <span className="text-lg text-gold-600">﴿{Number(c.key.split(':')[1]).toLocaleString('ar-EG')}﴾</span>
      </p>
      {showNota && c.nota && (
        <p className="mt-2 text-sm text-navy-600 dark:text-navy-100">
          💡 <TeksAr t={c.nota} />
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {btn(wid, 'Dengar perkataan', c.wordAudio, { rate: slow ? 0.7 : 1, loop }, Play)}
        {btn(aid, 'Dengar ayat penuh', c.ayahAudio, { rate: slow ? 0.8 : 1, loop })}
        <button onClick={() => setSlow((s) => !s)} className={cx('chip press py-1.5', slow ? 'bg-gold-500 text-white' : 'bg-navy-100 text-navy-600 dark:bg-navy-700 dark:text-white')} aria-pressed={slow}>
          🐢 Perlahan
        </button>
        <button onClick={() => setLoop((l) => !l)} className={cx('chip press py-1.5', loop ? 'bg-brand-600 text-white' : 'bg-navy-100 text-navy-600 dark:bg-navy-700 dark:text-white')} aria-pressed={loop}>
          <Repeat size={13} /> Ulang
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-600">Audio tidak dapat dimainkan. Semak sambungan internet dan cuba lagi.</p>}
    </div>
  );
}
