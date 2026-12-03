import { useState } from 'react';
import { BookOpen, CheckCircle2, Fan, Footprints, Layers, PersonStanding, Search, Smartphone, Trash2, TriangleAlert, XCircle } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Pawn } from '../components/Illustrations';
import { DETEKTIF, type DetektifItem, type DetektifScene } from '../data/permainan';
import { cx } from '../utils/misc';
import { ResultPanel, useFinish } from './shared';

const CAPTION: Record<string, string> = { user: 'Jemaah', gap: 'Ruang', kopiah: 'Jemaah', child: 'Kanak-kanak', phone: 'Telefon', footprints: 'Kasut', trash: 'Sampah', fan: 'Kipas & lampu', book: 'Membaca al-Quran', walk: 'Orang lalu', mats: 'Sejadah' };
const ICON = { footprints: Footprints, trash: Trash2, fan: Fan, book: BookOpen, walk: PersonStanding, mats: Layers };
const KAT = {
  batal: { t: 'Menjejaskan sah solat', c: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200', dot: 'bg-red-500' },
  betulkan: { t: 'Perlu diperbetulkan (tidak membatalkan)', c: 'bg-gold-50 text-gold-700 dark:bg-gold-700/20 dark:text-gold-100', dot: 'bg-gold-500' },
  'bukan-salah': { t: 'Bukan kesalahan', c: 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100', dot: 'bg-brand-500' }
};

export default function DetektifGame() {
  const [si, setSi] = useState(0);
  const sc = DETEKTIF[si];
  return (
    <div>
      <PageHeader title="Detektif Kesilapan" subtitle="Kenal pasti apa yang perlu diperbetulkan" icon={Search} c={['#a5b4fc', '#3730a3']} back="/permainan" />
      <div className="mb-4 grid grid-cols-2 gap-2">
        {DETEKTIF.map((d, i) => (
          <button key={d.id} onClick={() => setSi(i)} className={cx('btn3d sm', si !== i && 'ghost')}>
            {i === 0 ? '🧍' : '🏠'} {d.tajuk}
          </button>
        ))}
      </div>
      <Scene key={sc.id} sc={sc} />
    </div>
  );
}

function Scene({ sc }: { sc: DetektifScene }) {
  const [flag, setFlag] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const { finish, granted, reset } = useFinish('detektif');
  const isError = (it: DetektifItem) => it.kategori !== 'bukan-salah';
  const right = sc.items.filter((it) => isError(it) === flag.includes(it.id)).length;
  const pct = (right / sc.items.length) * 100;
  const toggle = (id: string) => !checked && setFlag((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const renderItem = (it: DetektifItem) => {
    const on = flag.includes(it.id);
    let body: React.ReactNode;
    if (sc.jenis === 'saf') {
      body =
        it.icon === 'gap' ? (
          <span className="grid aspect-square w-full place-items-center rounded-2xl border-[3px] border-dashed border-white/70 text-[10px] font-bold text-white">↔</span>
        ) : (
          <div className="relative">
            <Pawn type={it.icon === 'child' ? 'kanak' : 'lelaki'} hat={it.icon !== 'kopiah'} />
            {it.icon === 'phone' && (
              <span className="absolute -right-1 top-0 grid size-6 animate-wiggle place-items-center rounded-full bg-red-500 text-white shadow">
                <Smartphone size={13} />
              </span>
            )}
          </div>
        );
    } else {
      const I = ICON[it.icon as keyof typeof ICON] || Search;
      body = (
        <span className="icon3d mx-auto" style={{ width: 52, height: 52, ['--c1' as string]: '#e2e8f0', ['--c2' as string]: '#64748b' }}>
          <I size={26} />
        </span>
      );
    }
    const k = KAT[it.kategori];
    return (
      <button
        key={it.id}
        onClick={() => toggle(it.id)}
        aria-pressed={on}
        aria-label={`${CAPTION[it.icon] || 'Perkara'}${on ? ' — ditanda' : ''}`}
        className={cx('absolute w-[15%] -translate-x-1/2 -translate-y-1/2 rounded-2xl p-1 transition', on && 'ring-4 ring-gold-400 bg-gold-300/30', checked && 'ring-4', checked && (it.kategori === 'batal' ? 'ring-red-400' : it.kategori === 'betulkan' ? 'ring-gold-400' : 'ring-brand-400'))}
        style={{ left: `${it.x}%`, top: `${it.y}%` }}
      >
        {body}
        <span className="mt-0.5 block truncate rounded-full bg-white/90 px-1 text-[9px] font-bold text-navy-700">{CAPTION[it.icon]}</span>
        {on && !checked && <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-gold-500 text-xs text-white shadow">🔍</span>}
        {checked && <span className={cx('absolute -right-2 -top-2 size-4 rounded-full ring-2 ring-white', k.dot)} />}
      </button>
    );
  };

  return (
    <div>
      <p className="clay mb-3 p-3 text-sm font-semibold">{sc.arahan}</p>
      <div
        className={cx('relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] shadow-[inset_0_0_0_6px_#0c382c]', sc.jenis === 'ruang' && 'bg-[linear-gradient(135deg,#f1ece0,#e6dcc6)] dark:bg-[linear-gradient(135deg,#2a4a6b,#142c44)]')}
        style={sc.jenis === 'saf' ? { background: 'repeating-linear-gradient(180deg,#1c3a5e 0 40px,#d4af37 40px 43px)' } : undefined}
      >
        {sc.jenis === 'saf' && (
          <>
            <div className="absolute inset-x-0 top-0 flex h-7 items-center justify-center bg-brand-700 text-[10px] font-extrabold uppercase tracking-[0.3em] text-gold-200">▲ Kiblat</div>
            <div className="pointer-events-none absolute w-[15%] -translate-x-1/2 -translate-y-1/2" style={{ left: '50%', top: '32%' }}>
              <Pawn type="imam" />
              <span className="block rounded-full bg-white/90 text-center text-[9px] font-bold">Imam</span>
            </div>
            <div className="pointer-events-none absolute w-[15%] -translate-x-1/2 -translate-y-1/2" style={{ left: '31%', top: '52%' }}>
              <Pawn type="lelaki" />
            </div>
          </>
        )}
        {sc.jenis === 'ruang' && (
          <>
            <div className="absolute inset-x-[8%] bottom-[8%] top-[30%] rounded-3xl bg-[repeating-linear-gradient(180deg,#1c3a5e_0_26px,#d4af37_26px_28px)] opacity-90" />
            <div className="pointer-events-none absolute w-[13%] -translate-x-1/2 -translate-y-1/2" style={{ left: '40%', top: '58%' }}>
              <Pawn type="lelaki" />
              <span className="block rounded-full bg-white/90 text-center text-[9px] font-bold">Sedang solat</span>
            </div>
          </>
        )}
        {sc.items.map(renderItem)}
      </div>

      {!checked ? (
        <button
          className="btn3d mx-auto mt-4 flex w-full max-w-md text-lg"
          onClick={() => {
            setChecked(true);
            finish(pct, right * 5, 'detektif');
          }}
        >
          <CheckCircle2 /> Semak ({flag.length} ditanda)
        </button>
      ) : (
        <div className="mx-auto mt-4 max-w-md space-y-3">
          <ResultPanel pct={pct} granted={granted} onRetry={() => { setFlag([]); setChecked(false); reset(); }} />
          {sc.items.map((it) => {
            const ok = isError(it) === flag.includes(it.id);
            const k = KAT[it.kategori];
            return (
              <div key={it.id} className={cx('rounded-2xl p-3 text-sm', k.c)}>
                <p className="flex items-center gap-1.5 font-extrabold">
                  {ok ? <CheckCircle2 size={16} /> : it.kategori === 'bukan-salah' ? <TriangleAlert size={16} /> : <XCircle size={16} />} {it.label}
                </p>
                <p className="text-xs font-bold opacity-80">{k.t}{!ok && (flag.includes(it.id) ? ' · anda menandanya sebagai kesalahan' : ' · terlepas pandang')}</p>
                <p className="mt-0.5">{it.huraian}</p>
              </div>
            );
          })}
          <p className="text-xs text-navy-400">Ingat: meninggalkan amalan sunat bukanlah kesalahan yang membatalkan ibadah.</p>
        </div>
      )}
    </div>
  );
}
