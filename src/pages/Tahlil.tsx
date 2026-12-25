import { useCallback, useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, List, Minus, Plus, ScrollText } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { AyatArab, PengiraUlang } from '../components/IlmuUI';
import { NOTA_TAHLIL, TAHLIL, ayatDari, type LangkahTahlil } from '../data/tahlil';
import { useSettings } from '../hooks/useSettings';
import { cx } from '../utils/misc';

const SAIZ = ['text-xl sm:text-2xl', 'text-2xl sm:text-3xl', 'text-3xl sm:text-4xl', 'text-4xl sm:text-5xl'];
const KUNCI_SAIZ = 'sam:tahlil-saiz';
const BASMALAH = ayatDari('basmalah')[0].ar;

function bacaSaiz() {
  try {
    const n = Number(localStorage.getItem(KUNCI_SAIZ));
    return n >= 0 && n < SAIZ.length ? n : 1;
  } catch {
    return 1;
  }
}

export default function Tahlil() {
  const [saiz, setSaiz] = useState(bacaSaiz);
  const [maksud, setMaksud] = useState(true);
  const [mod, setMod] = useState<'senarai' | 'bacaan'>('senarai');
  const [i, setI] = useState(0);
  const ubahSaiz = (d: number) =>
    setSaiz((s) => {
      const n = Math.min(SAIZ.length - 1, Math.max(0, s + d));
      try {
        localStorage.setItem(KUNCI_SAIZ, String(n));
      } catch {
        /* abaikan */
      }
      return n;
    });
  const pergi = useCallback((d: number) => setI((x) => Math.min(TAHLIL.length - 1, Math.max(0, x + d))), []);

  useEffect(() => {
    if (mod !== 'bacaan') return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') pergi(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') pergi(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [mod, pergi]);

  useEffect(() => {
    if (mod === 'bacaan') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [i, mod]);

  return (
    <div>
      <PageHeader title="Bacaan Tahlil" subtitle={`${TAHLIL.length} langkah · al-Quran, zikir, selawat & doa`} icon={ScrollText} c={['#a5b4fc', '#4338ca']} />

      <div className="clay mb-4 bg-gradient-to-br from-indigo-600 to-navy-700 p-5! text-white">
        <p className="text-xl font-extrabold text-gold-200">Tahlil & doa arwah</p>
        <p className="mt-1 text-sm text-white/85">{NOTA_TAHLIL}</p>
      </div>

      <div className="clay sticky top-2 z-20 mb-4 flex flex-wrap items-center gap-2 p-2.5!">
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-navy-50 p-1 dark:bg-navy-800" role="tablist" aria-label="Paparan">
          {(
            [
              ['senarai', 'Senarai', List],
              ['bacaan', 'Mod bacaan', BookOpen]
            ] as const
          ).map(([k, l, I]) => (
            <button key={k} role="tab" aria-selected={mod === k} onClick={() => setMod(k)} className={cx('press flex items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold', mod === k ? 'bg-white text-indigo-700 shadow-sm dark:bg-navy-600 dark:text-white' : 'text-navy-500 dark:text-navy-200')}>
              <I size={15} /> {l}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button className="btn3d ghost sm px-2!" onClick={() => ubahSaiz(-1)} aria-label="Kecilkan tulisan Arab" disabled={saiz === 0}>
            <Minus size={15} />
          </button>
          <span className="text-xs font-bold text-navy-500 dark:text-navy-100">أ</span>
          <button className="btn3d ghost sm px-2!" onClick={() => ubahSaiz(1)} aria-label="Besarkan tulisan Arab" disabled={saiz === SAIZ.length - 1}>
            <Plus size={15} />
          </button>
          <label className="ml-1 flex cursor-pointer items-center gap-1 text-xs font-bold text-navy-600 dark:text-navy-100">
            <input type="checkbox" checked={maksud} onChange={(e) => setMaksud(e.target.checked)} className="accent-indigo-600" /> Maksud
          </label>
        </div>
      </div>

      {mod === 'senarai' ? (
        <>
          <nav className="scrollbar-none -mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 pb-1" aria-label="Lompat ke langkah">
            {TAHLIL.map((l, n) => (
              <a key={l.id} href={`#langkah-${l.id}`} onClick={(e) => (e.preventDefault(), document.getElementById(`langkah-${l.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))} className="chip shrink-0 bg-white text-navy-600 dark:bg-navy-700 dark:text-navy-50">
                {n + 1}. {l.tajuk}
              </a>
            ))}
          </nav>
          <ol className="space-y-3">
            {TAHLIL.map((l, n) => (
              <li key={l.id} id={`langkah-${l.id}`} className="scroll-mt-24">
                <KadLangkah l={l} n={n} saiz={SAIZ[saiz]} maksud={maksud} />
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100 dark:bg-navy-700">
              <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${((i + 1) / TAHLIL.length) * 100}%` }} />
            </div>
            <span className="text-xs font-bold text-navy-500 dark:text-navy-100">
              {i + 1} / {TAHLIL.length}
            </span>
          </div>
          <KadLangkah key={TAHLIL[i].id} l={TAHLIL[i]} n={i} saiz={SAIZ[Math.min(SAIZ.length - 1, saiz + 1)]} maksud={maksud} />
          <div className="sticky bottom-20 z-20 mt-4 grid grid-cols-2 gap-2 lg:bottom-4">
            <button className="btn3d ghost" onClick={() => pergi(-1)} disabled={i === 0}>
              <ChevronLeft size={18} /> Sebelum
            </button>
            <button className="btn3d" onClick={() => pergi(1)} disabled={i === TAHLIL.length - 1}>
              Seterusnya <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ReviewBadge text="Susunan & terjemahan menunggu semakan imam" />
      </div>
      <p className="mt-2 text-xs text-navy-400">Ayat al-Quran: Rasm Uthmani (Quran.com) dengan terjemahan Abdullah Muhammad Basmeih. Susunan zikir & doa: amalan lazim tahlil di Nusantara (Kitab Majmu‘ Syarif; NU Online). Pandangan Pejabat Mufti WP: tahlil gabungan bacaan al-Quran, zikir, selawat dan doa yang disyariatkan (al-Kafi #1288).</p>
    </div>
  );
}

function KadLangkah({ l, n, saiz, maksud }: { l: LangkahTahlil; n: number; saiz: string; maksud: boolean }) {
  const { settings } = useSettings();
  return (
    <article className="clay p-4 animate-fade-up">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-extrabold text-white">{n + 1}</span>
        <h2 className="mr-auto font-extrabold text-navy-700 dark:text-white">{l.tajuk}</h2>
        {l.ulang && l.ulang > 1 && <span className="chip bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-200">🔁 {l.ulang} kali</span>}
      </div>
      {l.arahan && <p className="rounded-2xl bg-ivory p-3 text-[0.95rem] leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">{l.arahan}</p>}
      {l.teks?.map((t, k) => (
        <div key={k} className={cx(k > 0 && 'mt-3 border-t border-dashed border-navy-100 pt-3 dark:border-navy-600')}>
          <Arabic size={saiz} className="leading-[2.2]">
            {t.ar}
          </Arabic>
          {settings.showRumi && t.rumi && <p className="mt-1 text-sm italic text-brand-700 dark:text-brand-200">{t.rumi}</p>}
          {maksud && <p className="mt-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{t.ms}</p>}
        </div>
      ))}
      {l.ayat?.map((a) => {
        const ay = ayatDari(a.kunci);
        return (
          <div key={a.kunci} className="mt-3 first:mt-0">
            <AyatArab ayat={ay} basmalah={a.basmalah ? BASMALAH : undefined} size={saiz} />
            {maksud && (
              <div className="mt-1.5 space-y-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">
                {ay.map((x) => (
                  <p key={x.n}>
                    {!x.sebahagian && <span className="font-bold text-gold-700 dark:text-gold-200">({x.n}) </span>}
                    {x.ms}
                  </p>
                ))}
              </div>
            )}
            <p className="mt-1 text-xs font-semibold text-navy-400 dark:text-navy-200">📖 {a.rujukan}</p>
          </div>
        );
      })}
      {l.ulang && l.ulang > 1 && (
        <div className="mt-3">
          <PengiraUlang jumlah={l.ulang} label={l.ulangNota} />
        </div>
      )}
      {l.nota && <p className="mt-2 text-sm text-navy-500 dark:text-navy-100">📝 {l.nota}</p>}
      <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {l.sumber}</p>
    </article>
  );
}
