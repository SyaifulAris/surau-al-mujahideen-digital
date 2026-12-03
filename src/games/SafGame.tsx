import { useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronRight, Hand, MousePointerClick, RotateCcw, TriangleAlert, Undo2, XCircle } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Pawn } from '../components/Illustrations';
import { SAF_SCENARIOS, SAF_SLOTS, type SafScenario, type Verdict } from '../data/permainan';
import type { Level } from '../types';
import { useSettings } from '../hooks/useSettings';
import { useProgress } from '../hooks/useProgress';
import { cx, vibrate } from '../utils/misc';
import { LevelPicker, levelRank, ResultPanel, useFinish } from './shared';

const pos = (x: number, y: number) => ({ left: `${50 + x * 21}%`, top: `${13 + (y + 1) * 18}%` });
const VERDICT: Record<Verdict, { t: string; c: string; s: number }> = {
  afdal: { t: 'Afdal (disunatkan)', c: 'text-brand-600 bg-brand-50 dark:bg-brand-900/40 dark:text-brand-100', s: 1 },
  sah: { t: 'Sah, tetapi kurang afdal', c: 'text-gold-700 bg-gold-50 dark:bg-gold-700/20 dark:text-gold-100', s: 0.5 },
  'tidak-sah': { t: 'Menjejaskan kesahan solat', c: 'text-red-700 bg-red-50 dark:bg-red-900/30 dark:text-red-200', s: 0 }
};

export default function SafGame() {
  const [level, setLevel] = useState<Level>('junior');
  const list = useMemo(() => SAF_SCENARIOS.filter((s) => levelRank(s.level) <= levelRank(level)), [level]);
  const [i, setI] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const { finish, granted, reset } = useFinish('saf');
  const { p, record, award } = useProgress();

  const restart = () => {
    setI(0);
    setScores([]);
    setDone(false);
    reset();
  };
  const onScenarioDone = (sc: SafScenario, pct: number) => {
    record(`saf-${sc.id}`, pct);
    setScores((s) => {
      const n = [...s];
      n[i] = pct;
      return n;
    });
  };
  const next = () => {
    if (i + 1 < list.length) setI(i + 1);
    else {
      const avg = scores.reduce((a, b) => a + b, 0) / Math.max(1, list.length);
      const allPerfect = SAF_SCENARIOS.every((s) => (s.id === list[i]?.id ? scores[i] : p.records[`saf-${s.id}`]?.best) === 100);
      finish(avg, Math.round(avg / 10) * list.length, false);
      if (allPerfect) award('pakar-saf');
      setDone(true);
    }
  };

  return (
    <div>
      <PageHeader title="Jom Betulkan Saf" subtitle="Seret watak atau ketik untuk meletakkan" icon={Hand} c={['#6ee7b7', '#145a46']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); restart(); }} />
      {done ? (
        <ResultPanel pct={scores.reduce((a, b) => a + b, 0) / Math.max(1, list.length)} granted={granted} onRetry={restart} />
      ) : (
        <SafBoard key={`${level}-${list[i].id}`} sc={list[i]} index={i} total={list.length} onChecked={(pct) => onScenarioDone(list[i], pct)} onNext={next} />
      )}
    </div>
  );
}

function SafBoard({ sc, index, total, onChecked, onNext }: { sc: SafScenario; index: number; total: number; onChecked: (pct: number) => void; onNext: () => void }) {
  const [place, setPlace] = useState<Record<string, string | null>>(() => Object.fromEntries(sc.pieces.map((p) => [p.id, null])));
  const [sel, setSel] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const { settings } = useSettings();

  const occupied = (slot: string) => Object.entries(place).find(([, s]) => s === slot)?.[0];
  const put = (pieceId: string, slot: string | null) => {
    if (checked) return;
    setPlace((pl) => {
      const n = { ...pl };
      if (slot) {
        const other = Object.entries(n).find(([, s]) => s === slot)?.[0];
        if (other && other !== pieceId) n[other] = n[pieceId] ?? null; // tukar tempat
      }
      n[pieceId] = slot;
      return n;
    });
    if (settings.haptics) vibrate(12);
    setSel(null);
  };

  const slotAt = (cx_: number, cy: number) => {
    const els = boardRef.current?.querySelectorAll<HTMLElement>('[data-slot]') || [];
    let best: string | null = null;
    let bd = Infinity;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - cx_, r.top + r.height / 2 - cy);
      if (d < Math.max(r.width, 56) && d < bd) {
        bd = d;
        best = el.dataset.slot!;
      }
    });
    return best;
  };

  const onDown = () => (e: React.PointerEvent) => {
    if (checked) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onMove = (id: string) => (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    if (!s.moved && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 8) s.moved = true;
    if (s.moved) {
      setDrag({ id, x: e.clientX, y: e.clientY });
      setHover(slotAt(e.clientX, e.clientY));
    }
  };
  const onUp = (id: string) => (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    if (s.moved) {
      const slot = slotAt(e.clientX, e.clientY);
      if (slot) put(id, slot);
      setDrag(null);
      setHover(null);
    } else {
      setSel((cur) => (cur === id ? null : id)); // ketik untuk pilih
    }
  };

  const allPlaced = sc.pieces.every((p) => place[p.id]);
  const evals = sc.pieces.map((p) => {
    const slot = place[p.id]!;
    const r = sc.rules[p.id]?.[slot] || { v: 'sah' as Verdict, nota: 'Kedudukan ini sah, tetapi bukan kedudukan yang disunatkan.' };
    return { p, slot, ...r };
  });
  const pct = Math.round((evals.reduce((a, e) => a + VERDICT[e.v].s, 0) / sc.pieces.length) * 100);

  const pieceView = (_id: string, type: string, label: string, opts: { selected?: boolean; dim?: boolean } = {}) => (
    <div className={cx('flex flex-col items-center transition', opts.selected && 'scale-110 drop-shadow-[0_0_12px_rgba(212,175,55,.9)]', opts.dim && 'opacity-30')}>
      <div className="w-full">
        <Pawn type={type as 'lelaki'} />
      </div>
      <span className={cx('-mt-0.5 max-w-[7rem] truncate rounded-full px-1.5 text-[10px] font-bold', opts.selected ? 'bg-gold-400 text-navy-800' : 'bg-white/90 text-navy-700')}>{label}</span>
    </div>
  );

  return (
    <div>
      <div className="clay mb-3 p-4">
        <p className="text-xs font-bold text-navy-400">
          Senario {index + 1}/{total} · {sc.tajuk}
        </p>
        <p className="mt-1 font-bold">{sc.situasi}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-navy-400">
          <MousePointerClick size={14} /> Seret watak ke tempatnya, atau ketik watak kemudian ketik bulatan kedudukan.
        </p>
      </div>

      <div ref={boardRef} className="relative mx-auto aspect-[4/5] w-full max-w-md select-none overflow-hidden rounded-[2rem] shadow-[inset_0_0_0_6px_#0c382c,0_20px_40px_-20px_#0c382c] touch-none" style={{ background: 'repeating-linear-gradient(180deg,#1c3a5e 0 34px,#d4af37 34px 37px)' }}>
        <div className="absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-center bg-gradient-to-b from-brand-700 to-brand-600 text-xs font-extrabold uppercase tracking-[0.3em] text-gold-200">▲ Arah Kiblat ▲</div>
        <div className="absolute left-1/2 top-9 h-6 w-20 -translate-x-1/2 rounded-b-3xl bg-brand-800/80" aria-hidden />
        {/* slot */}
        {sc.slots.map((s) => {
          const occ = occupied(s.id);
          const correct = checked && Object.entries(sc.jawapan).some(([, v]) => v === s.id);
          return (
            <button
              key={s.id}
              data-slot={s.id}
              aria-label={`Kedudukan: ${s.label}${occ ? ' (diisi)' : ''}`}
              onClick={() => sel && put(sel, s.id)}
              className={cx(
                'absolute grid aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-dashed transition',
                hover === s.id ? 'scale-110 border-gold-300 bg-gold-300/30' : sel && !occ ? 'animate-pulse border-white/80 bg-white/15' : 'border-white/40 bg-white/5',
                correct && 'border-solid border-brand-300 bg-brand-400/30'
              )}
              style={pos(s.x, s.y)}
            />
          );
        })}
        {/* watak tetap */}
        {sc.fixed?.map((f) => {
          const s = SAF_SLOTS[f.slot];
          return (
            <div key={f.id} className="pointer-events-none absolute w-[16%] -translate-x-1/2 -translate-y-[60%]" style={pos(s.x, s.y)}>
              {pieceView(f.id, f.type, f.label)}
            </div>
          );
        })}
        {/* watak yang diletakkan */}
        {sc.pieces
          .filter((p) => place[p.id])
          .map((p) => {
            const s = SAF_SLOTS[place[p.id]!];
            const ev = checked ? evals.find((e) => e.p.id === p.id) : null;
            return (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                aria-label={`${p.label} di ${s.label}. Ketik untuk pilih semula.`}
                onPointerDown={onDown()}
                onPointerMove={onMove(p.id)}
                onPointerUp={onUp(p.id)}
                onKeyDown={(e) => e.key === 'Enter' && setSel(p.id)}
                className="absolute z-20 w-[16%] -translate-x-1/2 -translate-y-[60%] cursor-grab active:cursor-grabbing"
                style={pos(s.x, s.y)}
              >
                {pieceView(p.id, p.type, p.label, { selected: sel === p.id, dim: drag?.id === p.id })}
                {ev && <span className={cx('absolute -right-1 -top-1 grid size-6 place-items-center rounded-full text-white shadow', ev.v === 'afdal' ? 'bg-brand-500' : ev.v === 'sah' ? 'bg-gold-500' : 'bg-red-500')}>{ev.v === 'afdal' ? '✓' : ev.v === 'sah' ? '!' : '✗'}</span>}
              </div>
            );
          })}
      </div>

      {/* dulang watak */}
      {!checked && (
        <div className="clay-inset mx-auto mt-3 flex min-h-28 max-w-md flex-wrap items-end justify-center gap-3 p-3">
          {sc.pieces.filter((p) => !place[p.id]).length === 0 && <p className="self-center text-sm font-semibold text-navy-400">Semua watak telah diletakkan ✔</p>}
          {sc.pieces
            .filter((p) => !place[p.id])
            .map((p) => (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                aria-pressed={sel === p.id}
                aria-label={`Pilih ${p.label}`}
                onPointerDown={onDown()}
                onPointerMove={onMove(p.id)}
                onPointerUp={onUp(p.id)}
                onKeyDown={(e) => e.key === 'Enter' && setSel(p.id)}
                className="w-20 cursor-grab touch-none"
              >
                {pieceView(p.id, p.type, p.label, { selected: sel === p.id, dim: drag?.id === p.id })}
              </div>
            ))}
        </div>
      )}
      {sel && !checked && place[sel] && (
        <div className="mt-2 text-center">
          <button className="btn3d ghost sm" onClick={() => put(sel, null)}>
            <Undo2 size={16} /> Kembalikan ke dulang
          </button>
        </div>
      )}

      {/* hantu seret */}
      {drag && (
        <div className="pointer-events-none fixed z-[90] w-20 -translate-x-1/2 -translate-y-1/2 drop-shadow-2xl" style={{ left: drag.x, top: drag.y }}>
          {(() => {
            const p = sc.pieces.find((x) => x.id === drag.id)!;
            return pieceView(p.id, p.type, p.label, { selected: true });
          })()}
        </div>
      )}

      <div className="mx-auto mt-4 max-w-md">
        {!checked ? (
          <button
            disabled={!allPlaced}
            className="btn3d w-full text-lg"
            onClick={() => {
              setChecked(true);
              onChecked(pct);
            }}
          >
            <CheckCircle2 /> Semak jawapan
          </button>
        ) : (
          <div className="animate-fade-up">
            <div className={cx('clay p-4', pct === 100 && 'ring-2 ring-brand-300')}>
              <p className="text-lg font-extrabold">{pct === 100 ? '🎉 Tepat sekali!' : pct >= 50 ? '👍 Hampir tepat' : '💡 Belum tepat'}</p>
              <ul className="mt-2 space-y-2">
                {evals.map((e) => (
                  <li key={e.p.id} className={cx('rounded-2xl p-3 text-sm', VERDICT[e.v].c)}>
                    <p className="flex items-center gap-1.5 font-extrabold">
                      {e.v === 'afdal' ? <CheckCircle2 size={16} /> : e.v === 'sah' ? <TriangleAlert size={16} /> : <XCircle size={16} />} {e.p.label}: {VERDICT[e.v].t}
                    </p>
                    <p className="mt-0.5">{e.nota}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                <b>Kedudukan betul</b> ditunjukkan dengan bulatan hijau pada pelan. {sc.huraian}
              </p>
              <p className="mt-2 text-xs font-semibold text-navy-400">📚 Sumber: {sc.sumber}</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                className="btn3d ghost"
                onClick={() => {
                  setChecked(false);
                  setPlace(Object.fromEntries(sc.pieces.map((p) => [p.id, null])));
                }}
              >
                <RotateCcw size={18} /> Cuba semula
              </button>
              <button className="btn3d" onClick={onNext}>
                {index + 1 < total ? 'Seterusnya' : 'Lihat keputusan'} <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
