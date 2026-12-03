import { Pawn, type PawnType } from './Illustrations';

type Spot = { t: PawnType; x: number; y: number; label?: string };
const PRESETS: Record<string, { spots: Spot[]; caption: string }> = {
  saf2: { spots: [{ t: 'imam', x: 50, y: 22, label: 'Imam' }, { t: 'lelaki', x: 68, y: 34, label: 'Makmum' }], caption: 'Makmum seorang: di kanan imam, berundur sedikit.' },
  saf3: { spots: [{ t: 'imam', x: 50, y: 20, label: 'Imam' }, { t: 'lelaki', x: 38, y: 52 }, { t: 'lelaki', x: 62, y: 52 }, { t: 'lelaki', x: 26, y: 52 }, { t: 'lelaki', x: 74, y: 52 }], caption: 'Dua makmum atau lebih: satu saf di belakang imam.' },
  safWanita: { spots: [{ t: 'imam', x: 50, y: 20, label: 'Imam' }, { t: 'lelaki', x: 68, y: 32, label: 'Lelaki' }, { t: 'wanita', x: 56, y: 66, label: 'Wanita' }], caption: 'Lelaki di kanan imam; wanita di belakang.' },
  safKanak: { spots: [{ t: 'imam', x: 50, y: 14, label: 'Imam' }, { t: 'lelaki', x: 38, y: 38 }, { t: 'lelaki', x: 62, y: 38 }, { t: 'kanak', x: 40, y: 60 }, { t: 'kanak', x: 60, y: 60 }, { t: 'wanita', x: 40, y: 84 }, { t: 'wanita', x: 60, y: 84 }], caption: 'Lelaki dewasa → kanak-kanak lelaki → wanita.' },
  kerusi: { spots: [{ t: 'imam', x: 50, y: 20, label: 'Imam' }, { t: 'lelaki', x: 30, y: 55 }, { t: 'lelaki', x: 50, y: 55 }, { t: 'lelaki', x: 78, y: 55, label: 'Berkerusi (hujung saf)' }], caption: 'Kerusi diletakkan di hujung saf supaya tidak mengganggu.' }
};

export function SafDiagram({ preset }: { preset: keyof typeof PRESETS }) {
  const p = PRESETS[preset];
  if (!p) return null;
  return (
    <figure className="clay-inset relative my-3 overflow-hidden p-3">
      <div className="relative mx-auto aspect-[4/3] max-w-sm rounded-2xl bg-[repeating-linear-gradient(180deg,#1f3f66_0px,#1f3f66_26px,#d4af37_26px,#d4af37_29px)] opacity-95">
        <div className="absolute inset-x-0 top-0 flex h-6 items-center justify-center rounded-t-2xl bg-brand-700 text-[10px] font-extrabold uppercase tracking-widest text-gold-200">▲ Kiblat</div>
        {p.spots.map((s, i) => (
          <div key={i} className="absolute w-[15%] -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${s.x}%`, top: `${s.y + 8}%` }}>
            <Pawn type={s.t} />
            {s.label && <span className="mt-0.5 block whitespace-nowrap rounded-full bg-white/90 px-1 text-[9px] font-bold text-navy-700">{s.label}</span>}
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-center text-xs font-semibold text-navy-500 dark:text-navy-100">{p.caption}</figcaption>
    </figure>
  );
}
