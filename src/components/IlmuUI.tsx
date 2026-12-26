import { useState, type ReactNode } from 'react';
import { Copy, PlayCircle, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Arabic } from './ui';
import { useToast } from './Feedback';
import { useSettings } from '../hooks/useSettings';
import { copyText, shareWhatsApp } from '../utils/share';
import { cx, vibrate } from '../utils/misc';
import { angkaArab } from './QuranUI';
import { LABEL_STATUS, type StatusDalil } from '../data/doaPilihan';
import type { Ayat } from '../data/tahlil';
import type { Dalil, Item } from '../data/puasa';
import type { Niat } from '../data/solatSunat';

const WARNA_STATUS: Record<StatusDalil, string> = {
  quran: 'bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-100',
  sahih: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-100',
  hasan: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-100',
  dhaif: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-100',
  ulama: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-100'
};

export function StatusPill({ s }: { s?: StatusDalil }) {
  if (!s) return null;
  return <span className={cx('chip shrink-0 text-[11px]', WARNA_STATUS[s])}>{LABEL_STATUS[s]}</span>;
}

/** Kad doa / zikir: Arab, rumi (ikut tetapan), maksud, sumber, salin & WhatsApp */
export function DoaKad({ tajuk, ar, rumi, ms, sumber, bilangan, nota, status, id, saizAr = 'text-2xl sm:text-3xl' }: { tajuk: string; ar: string; rumi?: string; ms: string; sumber: string; bilangan?: string; nota?: string; status?: StatusDalil; id?: string; saizAr?: string }) {
  const { settings } = useSettings();
  const toast = useToast();
  return (
    <article id={id} className="clay scroll-mt-24 p-4 animate-fade-up">
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <h3 className="mr-auto font-extrabold text-navy-700 dark:text-white">{tajuk}</h3>
        <StatusPill s={status} />
        {bilangan && <span className="chip bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-200">🔁 {bilangan}</span>}
      </div>
      <Arabic size={saizAr} className="whitespace-pre-line leading-[2.1]">
        {ar}
      </Arabic>
      {settings.showRumi && rumi && <p className="mt-1.5 text-sm italic text-brand-700 dark:text-brand-200">{rumi}</p>}
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-navy-600 dark:text-navy-50">{ms}</p>
      {nota && <p className="mt-2 rounded-2xl bg-ivory p-2.5 text-sm dark:bg-navy-800">📝 {nota}</p>}
      <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {sumber}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn3d ghost sm" onClick={async () => (await copyText(`${tajuk}\n\n${ar}\n\n${ms}\n(${sumber})`)) && toast('Disalin.')}>
          <Copy size={15} /> Salin
        </button>
        <button className="btn3d sm" style={{ ['--b' as string]: '#25D366', ['--bs' as string]: '#128C7E' }} onClick={() => shareWhatsApp(`*${tajuk}*\n\n${ar}\n\n${ms}\n(${sumber})`)}>
          WhatsApp
        </button>
      </div>
    </article>
  );
}

/** Teks ayat bersambung dengan penanda nombor ayat ﴿١﴾ */
export function AyatArab({ ayat, basmalah, size = 'text-2xl sm:text-3xl' }: { ayat: Ayat[]; basmalah?: string; size?: string }) {
  return (
    <div>
      {basmalah && (
        <Arabic size="text-xl sm:text-2xl" className="mb-1 text-center text-brand-700 dark:text-gold-200">
          {basmalah}
        </Arabic>
      )}
      <Arabic size={size} className="leading-[2.2]">
        {ayat.map((a) => (
          <span key={a.n}>
            {a.ar}
            {!a.sebahagian && <span className="mx-1 whitespace-nowrap text-[0.7em] text-gold-600 dark:text-gold-300">﴿{angkaArab(a.n)}﴾</span>}{' '}
          </span>
        ))}
      </Arabic>
    </div>
  );
}

/** Pengira ulangan ringkas (cth. 3×, 33×, 100×) */
export function PengiraUlang({ jumlah, label }: { jumlah: number; label?: string }) {
  const [n, setN] = useState(0);
  const siap = n >= jumlah;
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => {
          if (siap) return;
          const b = n + 1;
          setN(b);
          vibrate(b >= jumlah ? [30, 40, 60] : 12);
        }}
        className={cx('press flex min-w-[7.5rem] items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-extrabold shadow-sm transition', siap ? 'bg-brand-600 text-white' : 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-100')}
        aria-label={`Kira bacaan: ${n} daripada ${jumlah}`}
      >
        {siap ? '✓ Selesai' : `Ketik: ${n} / ${jumlah}`}
      </button>
      {n > 0 && (
        <button type="button" onClick={() => setN(0)} className="press grid size-9 place-items-center rounded-full bg-white text-navy-500 shadow-sm dark:bg-navy-700 dark:text-navy-100" aria-label="Set semula pengira">
          <RotateCcw size={16} />
        </button>
      )}
      {label && <span className="text-xs text-navy-400 dark:text-navy-200">{label}</span>}
    </div>
  );
}

/* ───────── komponen bab ilmu (Puasa, Qurban & Haji) ───────── */
export function Tajuk({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 mt-6 text-lg font-extrabold text-navy-700 first:mt-0 dark:text-white">{children}</h2>;
}

export function SenaraiDalil({ dalil }: { dalil: Dalil[] }) {
  return (
    <ul className="mt-2 space-y-2">
      {dalil.map((d) => (
        <li key={d.teks} className="rounded-2xl bg-ivory p-3 dark:bg-navy-800">
          <div className="mb-1">
            <StatusPill s={d.status} />
          </div>
          <p className="text-sm leading-relaxed text-navy-700 dark:text-navy-50">{d.teks}</p>
          <p className="mt-1 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {d.sumber}</p>
        </li>
      ))}
    </ul>
  );
}

export function SenaraiItem({ items, lg = 2 }: { items: Item[]; lg?: 1 | 2 }) {
  return (
    <div className={cx('grid gap-3', lg === 2 && 'lg:grid-cols-2')}>
      {items.map((it) => (
        <article key={it.t} className="clay p-4 animate-fade-up">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold-50 text-2xl dark:bg-navy-700" aria-hidden>
              {it.e}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-extrabold text-navy-700 dark:text-white">{it.t}</h3>
              <p className="text-sm leading-relaxed text-navy-600 dark:text-navy-100">{it.d}</p>
            </div>
          </div>
          {it.dalil && <SenaraiDalil dalil={it.dalil} />}
        </article>
      ))}
    </div>
  );
}

export function Senarai({ items, tanda = '•', className }: { items: string[]; tanda?: string; className?: string }) {
  return (
    <ul className={cx('space-y-1.5 text-[0.95rem] leading-relaxed text-navy-700 dark:text-navy-50', className)}>
      {items.map((x, i) => (
        <li key={x} className="flex gap-2">
          <span className="shrink-0 font-extrabold text-brand-600 dark:text-gold-300">{tanda === '#' ? `${i + 1}.` : tanda}</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function NiatKad({ niat }: { niat: Niat[] }) {
  const { settings } = useSettings();
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {niat.map((n) => (
        <article key={n.ar} className="clay p-4">
          {n.label && <p className="mb-1 text-xs font-extrabold uppercase tracking-wide text-brand-700 dark:text-gold-300">{n.label}</p>}
          <Arabic size="text-2xl sm:text-3xl" className="leading-[2.1]">
            {n.ar}
          </Arabic>
          {settings.showRumi && <p className="mt-1 text-sm italic text-brand-700 dark:text-brand-200">{n.rumi}</p>}
          <p className="mt-1 text-[0.95rem] text-navy-600 dark:text-navy-50">“{n.ms}”</p>
        </article>
      ))}
    </div>
  );
}

/** Kad ayat al-Quran dengan terjemahan, tazkirah & pautan dengar */
export function AyatKad({ tajuk, rujukan, ayat, tazkirah, surah, mula }: { tajuk: string; rujukan: string; ayat: Ayat[]; tazkirah: string; surah: number; mula: number }) {
  return (
    <article className="clay p-4 animate-fade-up">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <h3 className="mr-auto font-extrabold text-navy-700 dark:text-white">{tajuk}</h3>
        <span className="chip bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-100">📖 {rujukan}</span>
      </div>
      <AyatArab ayat={ayat} />
      <div className="mt-2 space-y-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">
        {ayat.map((x) => (
          <p key={x.n}>
            <span className="font-bold text-gold-700 dark:text-gold-200">({x.n}) </span>
            {x.ms}
          </p>
        ))}
      </div>
      <p className="mt-3 rounded-2xl bg-gold-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">💡 {tazkirah}</p>
      <Link to={`/ilmu/quran/${surah}?ayat=${mula}`} className="btn3d ghost sm mt-3">
        <PlayCircle size={16} /> Baca & dengar dalam al-Quran
      </Link>
    </article>
  );
}
