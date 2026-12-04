import { useMemo, useState } from 'react';
import { ArrowRight, Check, Lightbulb, Lock, Map as MapIcon, RotateCcw, Star, X } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { Confetti } from '../components/Feedback';
import { Mascot } from '../components/Illustrations';
import { LevelPicker, ProgressDots, useFinish } from './shared';
import { STAGES, bintangDari, janaSoalan, type SoalanSirah } from '../data/sirah';
import { LEVELS } from '../data/permainan';
import { load, save } from '../services/cache';
import type { Level } from '../types';
import { cx } from '../utils/misc';

type Rekod = Record<string, number>; // `${level}:${stage}` → markah terbaik (%)
const KEY = 'sirah';
const W = 340;
const STEP = 132;
const POS = STAGES.map((_, i) => ({ x: i % 2 === 0 ? 92 : 248, y: 70 + i * STEP }));

function Bintang({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} bintang`}>
      {[0, 1, 2].map((i) => (
        <Star key={i} size={size} className={i < n ? 'fill-gold-400 text-gold-500 drop-shadow' : 'text-navy-200 dark:text-navy-500'} />
      ))}
    </span>
  );
}

/* ═══════════════ Peta tahap ═══════════════ */
function Peta({ level, rekod, onPlay }: { level: Level; rekod: Rekod; onPlay: (s: number) => void }) {
  const best = (s: number) => rekod[`${level}:${s}`] ?? -1;
  const unlocked = (s: number) => s === 1 || best(s - 1) >= 50;
  const current = STAGES.find((s) => unlocked(s.id) && best(s.id) < 50)?.id;
  const H = POS[POS.length - 1].y + 90;
  const path = POS.map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const a = POS[i - 1];
    return `C ${a.x} ${a.y + STEP / 2}, ${p.x} ${p.y - STEP / 2}, ${p.x} ${p.y}`;
  }).join(' ');
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: W, height: H }}>
      <svg className="absolute inset-0" width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
        <path d={path} fill="none" stroke="#e8dfc6" strokeWidth="18" strokeLinecap="round" />
        <path d={path} fill="none" stroke="#d4a017" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      </svg>
      {STAGES.map((s, i) => {
        const p = POS[i];
        const open = unlocked(s.id);
        const b = best(s.id);
        const stars = b >= 0 ? bintangDari(b) : 0;
        const left = i % 2 === 0;
        return (
          <div key={s.id} className="absolute" style={{ left: `${(p.x / W) * 100}%`, top: p.y, transform: 'translate(-50%, -50%)' }}>
            <button
              onClick={() => open && onPlay(s.id)}
              disabled={!open}
              className={cx('icon3d press relative text-4xl transition', !open && 'grayscale opacity-60', current === s.id && 'animate-bounce-soft')}
              style={{ width: 84, height: 84, ['--c1' as string]: s.c[0], ['--c2' as string]: s.c[1] }}
              aria-label={`Tahap ${s.id}: ${s.t}${open ? '' : ' (berkunci)'}`}
            >
              <span>{s.e}</span>
              <span className="absolute -left-1 -top-1 grid size-7 place-items-center rounded-full bg-white text-sm font-extrabold text-navy-700 shadow">{s.id}</span>
              {!open && (
                <span className="absolute inset-0 grid place-items-center rounded-[inherit] bg-navy-900/30">
                  <Lock className="text-white" size={26} />
                </span>
              )}
            </button>
            <div className="mt-1 flex justify-center">
              <Bintang n={stars} size={15} />
            </div>
            <div
              className={cx('absolute top-1/2 w-[140px] -translate-y-1/2 text-xs', left ? 'left-[96px] text-left' : 'right-[96px] text-right')}
              style={{ marginTop: -10 }}
            >
              <p className="font-extrabold leading-tight text-navy-700 dark:text-white">{s.t}</p>
              <p className="text-[11px] text-navy-400 dark:text-navy-200">{s.s}</p>
              {current === s.id && <span className="chip mt-1 bg-gold-400 text-[10px] text-navy-800">▶ Mula di sini</span>}
              {b >= 0 && <p className="text-[10px] font-bold text-brand-600 dark:text-brand-200">Terbaik {b}%</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════ Jenis soalan ═══════════════ */
function BetulSalah({ q, onDone }: { q: Extract<SoalanSirah, { k: 'bs' }>; onDone: (ok: boolean) => void }) {
  const [pick, setPick] = useState<boolean | null>(null);
  const ok = pick === q.b;
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-navy-400">Betul atau Salah?</p>
      <p className="mt-1 text-lg font-bold text-navy-700 dark:text-white">{q.t}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            disabled={pick !== null}
            onClick={() => {
              setPick(v);
              onDone(v === q.b);
            }}
            className={cx(
              'btn3d flex-col gap-1! py-4! text-lg',
              v ? '' : 'red',
              pick !== null && v !== q.b && 'opacity-50',
              pick === v && 'ring-4 ring-gold-300'
            )}
          >
            {v ? <Check size={26} /> : <X size={26} />} {v ? 'Betul' : 'Salah'}
          </button>
        ))}
      </div>
      {pick !== null && (
        <div className={cx('mt-3 rounded-2xl p-3 text-sm', ok ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/40 dark:text-brand-100' : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-100')}>
          <b>{ok ? 'Tepat! ' : 'Belum tepat. '}</b>Kenyataan ini {q.b ? 'BETUL' : 'SALAH'}. {q.ex}
          <p className="mt-1 text-xs opacity-80">Rujukan: {q.ref}</p>
        </div>
      )}
    </div>
  );
}

function SiapakahAku({ q, onDone }: { q: Extract<SoalanSirah, { k: 'siapa' }>; onDone: (ok: boolean, clues: number) => void }) {
  const [shown, setShown] = useState(1);
  const [pick, setPick] = useState<string | null>(null);
  const opts = useMemo(() => [q.a, ...q.o].sort(() => Math.random() - 0.5), [q]);
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold-200 to-gold-500 text-3xl shadow-inner">{pick ? q.e : '❓'}</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-navy-400">Siapakah Aku?</p>
          <p className="text-sm text-navy-500 dark:text-navy-100">Lebih sedikit petunjuk = lebih banyak XP</p>
        </div>
      </div>
      <ol className="mt-3 grid gap-2">
        {q.clues.slice(0, pick ? q.clues.length : shown).map((c, i) => (
          <li key={i} className="clay-inset flex gap-2 p-2.5 text-sm animate-fade-up">
            <Lightbulb size={16} className="mt-0.5 shrink-0 text-gold-500" /> {c}
          </li>
        ))}
      </ol>
      {!pick && shown < q.clues.length && (
        <button className="btn3d gold sm mt-2" onClick={() => setShown(shown + 1)}>
          <Lightbulb size={15} /> Petunjuk seterusnya ({shown}/{q.clues.length})
        </button>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {opts.map((o) => {
          const isAns = o === q.a;
          return (
            <button
              key={o}
              disabled={!!pick}
              onClick={() => {
                setPick(o);
                onDone(o === q.a, shown);
              }}
              className={cx(
                'clay press min-h-14 p-2.5 text-sm font-bold',
                pick && isAns && 'bg-brand-100! text-brand-800 ring-2 ring-brand-500',
                pick === o && !isAns && 'bg-red-100! text-red-700 ring-2 ring-red-400'
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      {pick && <p className="mt-2 text-xs text-navy-400">Rujukan: {[...new Set(q.ref.split('; '))].join('; ')}</p>}
    </div>
  );
}

function SusunMasa({ q, onDone }: { q: Extract<SoalanSirah, { k: 'susun' }>; onDone: (ok: boolean) => void }) {
  const pool = useMemo(() => {
    let s = [...q.items].sort(() => Math.random() - 0.5);
    while (s.join() === q.items.join()) s = [...q.items].sort(() => Math.random() - 0.5);
    return s;
  }, [q]);
  const [seq, setSeq] = useState<string[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const full = seq.length === q.items.length;
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-navy-400">Susun Garis Masa</p>
      <p className="mt-1 font-bold text-navy-700 dark:text-white">{q.q}</p>
      <p className="text-xs text-navy-400">Ketik mengikut urutan. Ketik semula untuk buang.</p>
      <div className="mt-3 grid gap-2">
        {q.items.map((_, i) => {
          const v = seq[i];
          const right = checked !== null && v === q.items[i];
          return (
            <button
              key={i}
              disabled={checked !== null || !v}
              onClick={() => setSeq(seq.filter((x) => x !== v))}
              className={cx(
                'flex min-h-12 items-center gap-3 rounded-2xl border-2 border-dashed px-3 text-left text-sm font-bold transition',
                v ? 'border-transparent bg-white shadow dark:bg-navy-700' : 'border-navy-200 text-navy-300 dark:border-navy-600',
                checked !== null && (right ? 'bg-brand-50! ring-2 ring-brand-500' : 'bg-red-50! ring-2 ring-red-400')
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold-400 text-xs text-navy-800">{i + 1}</span>
              {v || '…'}
            </button>
          );
        })}
      </div>
      {checked === null && (
        <div className="mt-3 flex flex-wrap gap-2">
          {pool
            .filter((x) => !seq.includes(x))
            .map((x) => (
              <button key={x} className="btn3d ghost sm" onClick={() => setSeq([...seq, x])}>
                {x}
              </button>
            ))}
        </div>
      )}
      {checked === null && full && (
        <button
          className="btn3d mt-3"
          onClick={() => {
            const ok = seq.join('|') === q.items.join('|');
            setChecked(ok);
            onDone(ok);
          }}
        >
          <Check size={18} /> Semak
        </button>
      )}
      {checked !== null && (
        <div className={cx('mt-3 rounded-2xl p-3 text-sm', checked ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/40 dark:text-brand-100' : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-100')}>
          <b>{checked ? 'Tepat! ' : 'Urutan betul: '}</b>
          {!checked && q.items.join(' → ')}
          <p className="mt-1 text-xs opacity-80">Rujukan: {q.ref}</p>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ Permainan utama ═══════════════ */
export default function JejakSirah() {
  const [level, setLevel] = useState<Level>(() => load<Level>('sirah-level', 'junior'));
  const [rekod, setRekod] = useState<Rekod>(() => load<Rekod>(KEY, {}));
  const [stage, setStage] = useState<number | null>(null);
  const [qs, setQs] = useState<SoalanSirah[]>([]);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | null)[]>([]);
  const [answered, setAnswered] = useState(false);
  const [bonus, setBonus] = useState(0);
  const [hasil, setHasil] = useState<{ pct: number; stars: number; prev: number } | null>(null);
  const { finish, granted, reset } = useFinish('sirah');

  const pilihLevel = (l: Level) => {
    setLevel(l);
    save('sirah-level', l);
  };
  const mula = (s: number) => {
    setStage(s);
    setQs(janaSoalan(s, level));
    setI(0);
    setRes([]);
    setAnswered(false);
    setBonus(0);
    setHasil(null);
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const jawab = (ok: boolean, extra = 0) => {
    setRes((r) => {
      const n = [...r];
      n[i] = ok;
      return n;
    });
    if (ok) setBonus((b) => b + extra);
    setAnswered(true);
  };
  const seterusnya = () => {
    if (i + 1 < qs.length) {
      setI(i + 1);
      setAnswered(false);
      return;
    }
    const betul = res.filter(Boolean).length;
    const pct = Math.round((betul / qs.length) * 100);
    const key = `${level}:${stage}`;
    const prev = rekod[key] ?? -1;
    const next = { ...rekod, [key]: Math.max(prev, pct) };
    setRekod(next);
    save(KEY, next);
    const stars = bintangDari(pct);
    const semua = STAGES.every((s) => (next[`${level}:${s.id}`] ?? -1) >= 50);
    finish(pct, betul * 5 + bonus + (stars === 3 ? 10 : 0), semua ? 'ahli-sirah' : false);
    setHasil({ pct, stars, prev });
  };

  const st = STAGES.find((s) => s.id === stage);
  const totalStars = STAGES.reduce((a, s) => a + bintangDari(rekod[`${level}:${s.id}`] ?? -1), 0);
  const nextStage = stage && stage < STAGES.length && (rekod[`${level}:${stage}`] ?? -1) >= 50 ? stage + 1 : null;
  const q = qs[i];
  const lv = LEVELS.find((l) => l.id === level)!;

  // ───── Skrin peta ─────
  if (!stage || !st) {
    return (
      <div>
        <PageHeader title="Jejak Sirah" subtitle="Kisah nabi-nabi, Rasulullah ﷺ & para sahabat" icon={MapIcon} c={['#fde68a', '#b45309']} back="/permainan" />
        <LevelPicker value={level} onChange={pilihLevel} />
        <div className="clay mb-4 flex items-center gap-3 bg-gradient-to-r from-gold-100 to-white p-3! dark:from-navy-700 dark:to-navy-800">
          <div className="w-14 shrink-0">
            <Mascot />
          </div>
          <div className="flex-1 text-sm">
            <p className="font-extrabold">
              Peringkat {lv.emoji} {lv.label}
            </p>
            <p className="text-navy-500 dark:text-navy-100">
              Dapatkan ≥50% untuk membuka tahap seterusnya. ⭐ {totalStars}/{STAGES.length * 3}
            </p>
          </div>
        </div>
        <Peta level={level} rekod={rekod} onPlay={mula} />
        <div className="clay mt-4 grid gap-1.5 p-4 text-sm">
          <p className="font-extrabold">Jenis cabaran</p>
          <p>✅ Betul / Salah · 🔤 Pilih jawapan · 💡 Siapakah Aku? · 🧭 Susun garis masa</p>
          <p className="text-xs text-navy-400">⭐ 50% · ⭐⭐ 75% · ⭐⭐⭐ 100%. Setiap jawapan disertakan rujukan al-Quran, hadis atau kitab sirah.</p>
          <ReviewBadge text="Kandungan menunggu semakan ustaz" />
        </div>
      </div>
    );
  }

  // ───── Skrin keputusan ─────
  if (hasil) {
    const great = hasil.pct >= 75;
    return (
      <div>
        <PageHeader title={`Tahap ${st.id}`} subtitle={st.t} icon={MapIcon} c={st.c} back="/permainan" />
        <div className="clay p-5 text-center animate-pop">
          <Confetti show={great} />
          <div className="mx-auto w-24">
            <Mascot mood={great ? 'wow' : 'happy'} />
          </div>
          <div className="mt-2 flex justify-center">
            <Bintang n={hasil.stars} size={38} />
          </div>
          <p className="mt-2 text-2xl font-extrabold">{hasil.stars === 3 ? 'MasyaAllah, sempurna!' : hasil.stars >= 1 ? 'Tahniah! Tahap seterusnya dibuka.' : 'Hampir! Cuba lagi untuk buka tahap seterusnya.'}</p>
          <p className="mt-1 text-4xl font-extrabold text-brand-600 dark:text-brand-200">{hasil.pct}%</p>
          {hasil.prev >= 0 && hasil.pct > hasil.prev && <p className="text-sm font-bold text-gold-600">Rekod baharu! (sebelum ini {hasil.prev}%)</p>}
          {granted !== null && <p className="mt-1 font-bold text-gold-600">{granted > 0 ? `+${granted} XP pembelajaran` : 'Had XP harian dicapai — sambung esok! 🌙'}</p>}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button className="btn3d ghost" onClick={() => mula(st.id)}>
              <RotateCcw size={18} /> Main semula
            </button>
            {nextStage && (
              <button className="btn3d" onClick={() => mula(nextStage)}>
                Tahap {nextStage} <ArrowRight size={18} />
              </button>
            )}
            <button className="btn3d gold" onClick={() => setStage(null)}>
              <MapIcon size={18} /> Peta
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ───── Skrin soalan ─────
  return (
    <div>
      <PageHeader title={`Tahap ${st.id}: ${st.t}`} subtitle={`${lv.emoji} ${lv.label} · Soalan ${i + 1}/${qs.length}`} icon={MapIcon} c={st.c} back="/permainan" />
      <ProgressDots total={qs.length} index={i} results={res} />
      <div key={`${stage}-${i}`} className="clay p-4 animate-fade-up">
        {q.k === 'pilih' && (
          <QuizMCQ id={`sirah-${stage}-${i}-${q.q}`} question={q.q} options={[q.a, ...q.o]} answer={0} explanation={q.ex} source={q.ref} onAnswered={(ok) => jawab(ok)} compact />
        )}
        {q.k === 'bs' && <BetulSalah q={q} onDone={jawab} />}
        {q.k === 'siapa' && <SiapakahAku q={q} onDone={(ok, n) => jawab(ok, (q.clues.length - n) * 3)} />}
        {q.k === 'susun' && <SusunMasa q={q} onDone={(ok) => jawab(ok, 5)} />}
        {answered && (
          <button className="btn3d mt-4 w-full justify-center" onClick={seterusnya}>
            {i + 1 < qs.length ? 'Seterusnya' : 'Lihat keputusan'} <ArrowRight size={18} />
          </button>
        )}
      </div>
      <button className="mt-3 text-sm font-bold text-navy-400" onClick={() => setStage(null)}>
        ← Kembali ke peta
      </button>
    </div>
  );
}
