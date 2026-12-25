import { useState } from 'react';
import { Copy, RotateCcw } from 'lucide-react';
import { Arabic } from './ui';
import { useToast } from './Feedback';
import { useSettings } from '../hooks/useSettings';
import { copyText, shareWhatsApp } from '../utils/share';
import { cx, vibrate } from '../utils/misc';
import { angkaArab } from './QuranUI';
import { LABEL_STATUS, type StatusDalil } from '../data/doaPilihan';
import type { Ayat } from '../data/tahlil';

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
