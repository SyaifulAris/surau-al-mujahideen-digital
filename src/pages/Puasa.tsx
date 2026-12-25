import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calculator, ChevronLeft, ChevronRight, ExternalLink, Moon, PlayCircle } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { AyatArab, DoaKad, StatusPill } from '../components/IlmuUI';
import { useSettings } from '../hooks/useSettings';
import { cx } from '../utils/misc';
import type { Niat } from '../data/solatSunat';
import {
  AMALAN_RAMADAN,
  AYAT_PUASA,
  DOA_IMAM_EMPAT,
  DOA_KAMILIN,
  DOA_PUASA,
  KAFFARAH,
  KELEBIHAN_PUASA,
  KHALIFAH,
  MAKNA_PUASA,
  MAKRUH_PUASA,
  MALAYSIA_RAMADAN,
  NIAT_PUASA,
  NIAT_TARAWIH_WITIR,
  NOTA_IMSAK,
  NOTA_NIAT,
  NOTA_NIAT_MAKMUM,
  NOTA_PUASA,
  NOTA_WITIR_QUNUT,
  PEMBATAL_PUASA,
  PERISTIWA_RAMADAN,
  RUKHSAH,
  RUKUN_PUASA,
  SEJARAH_PUASA,
  SELEPAS_WITIR,
  SUMBER_PEMBATAL,
  SUMBER_TIDAK_BATAL,
  SUNAT_PUASA,
  SURAH_TARAWIH,
  SYARAT_SAH,
  SYARAT_WAJIB,
  TAB_PUASA,
  TARAWIH_LAPAN,
  TARAWIH_PEMBUKAAN,
  TARAWIH_SET_GANJIL,
  TARAWIH_SET_GENAP,
  TIDAK_BATAL,
  WITIR_SERUAN,
  ayatPuasa,
  type Dalil,
  type Item,
  type Seruan,
  type TabPuasa
} from '../data/puasa';

export default function Puasa() {
  const [sp, setSp] = useSearchParams();
  const tab: TabPuasa = (TAB_PUASA.find((t) => t.id === sp.get('t'))?.id ?? 'sejarah') as TabPuasa;
  const atas = useRef<HTMLDivElement>(null);
  const pilih = (t: TabPuasa) => {
    setSp({ t }, { replace: true });
    requestAnimationFrame(() => atas.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div>
      <PageHeader title="Puasa & Ramadan" subtitle="Sejarah, hukum, amalan & tarawih" icon={Moon} c={['#fde68a', '#1e3a5f']} />

      <div className="clay relative mb-4 overflow-hidden bg-gradient-to-br from-navy-700 via-navy-600 to-brand-700 p-5! text-white">
        <span className="pointer-events-none absolute -right-4 -top-6 text-[7rem] opacity-15" aria-hidden>
          🌙
        </span>
        <Arabic size="text-3xl sm:text-4xl" className="text-gold-200">
          شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ
        </Arabic>
        <p className="mt-1 text-sm text-white/90">“Bulan Ramadan yang padanya diturunkan al-Quran…” (al-Baqarah: 185). Panduan lengkap untuk jemaah — dari sejarah pensyariatan hingga bacaan bilal dan doa selepas tarawih seperti yang diamalkan di Malaysia.</p>
      </div>

      <div ref={atas} className="scroll-mt-2" />
      <div className="sticky top-2 z-20 -mx-4 mb-4 px-4">
        <div className="scrollbar-none clay flex gap-1.5 overflow-x-auto p-1.5!" role="tablist" aria-label="Bahagian">
          {TAB_PUASA.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => pilih(t.id)} className={cx('press shrink-0 rounded-xl px-3 py-2 text-xs font-extrabold transition', tab === t.id ? 'bg-navy-700 text-white shadow-sm dark:bg-gold-500 dark:text-navy-900' : 'text-navy-500 hover:bg-navy-50 dark:text-navy-100 dark:hover:bg-navy-700')}>
              <span aria-hidden>{t.e}</span> {t.t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'sejarah' && <TabSejarah />}
      {tab === 'ayat' && <TabAyat />}
      {tab === 'tatacara' && <TabTatacara />}
      {tab === 'sunat' && <TabSunat />}
      {tab === 'kelebihan' && <SenaraiItem items={KELEBIHAN_PUASA} />}
      {tab === 'amalan' && <TabAmalan />}
      {tab === 'tarawih' && <TabTarawih />}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <ReviewBadge text="Kandungan menunggu semakan ustaz / imam" />
        {(() => {
          const i = TAB_PUASA.findIndex((t) => t.id === tab);
          const s = TAB_PUASA[i + 1];
          return s ? (
            <button className="btn3d ghost sm" onClick={() => pilih(s.id)}>
              Seterusnya: {s.e} {s.t} <ChevronRight size={15} />
            </button>
          ) : null;
        })()}
      </div>
      <p className="mt-2 text-xs text-navy-400">{NOTA_PUASA}</p>
    </div>
  );
}

/* ───────── komponen kecil ───────── */
function Tajuk({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 mt-6 text-lg font-extrabold text-navy-700 first:mt-0 dark:text-white">{children}</h2>;
}

function SenaraiDalil({ dalil }: { dalil: Dalil[] }) {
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

function SenaraiItem({ items, lg = 2 }: { items: Item[]; lg?: 1 | 2 }) {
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

function Senarai({ items, tanda = '•', className }: { items: string[]; tanda?: string; className?: string }) {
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

function NiatKad({ niat }: { niat: Niat[] }) {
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

/* ───────── TAB: SEJARAH ───────── */
function TabSejarah() {
  return (
    <div>
      <div className="clay p-4">
        <h2 className="font-extrabold text-navy-700 dark:text-white">Apa itu puasa?</h2>
        <p className="mt-1 text-[0.95rem] leading-relaxed text-navy-700 dark:text-navy-50">{MAKNA_PUASA.bahasa}</p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-700 dark:text-navy-50">{MAKNA_PUASA.syarak}</p>
        <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {MAKNA_PUASA.sumber}</p>
        <p className="mt-3 rounded-2xl bg-gold-50 p-3 text-sm text-navy-700 dark:bg-navy-800 dark:text-navy-50">🔥 {MAKNA_PUASA.nama}</p>
      </div>

      <Tajuk>📜 Sejarah pensyariatan puasa</Tajuk>
      <ol className="relative ml-3 space-y-3 border-l-2 border-dashed border-gold-300 pl-5 dark:border-gold-700">
        {SEJARAH_PUASA.map((s) => (
          <li key={s.t} className="relative animate-fade-up">
            <span className="absolute -left-[2.15rem] top-3 grid size-8 place-items-center rounded-full bg-white text-lg shadow-sm ring-2 ring-gold-300 dark:bg-navy-700 dark:ring-gold-700" aria-hidden>
              {s.e}
            </span>
            <div className="clay p-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-gold-700 dark:text-gold-300">{s.masa}</p>
              <h3 className="font-extrabold text-navy-700 dark:text-white">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{s.d}</p>
              <p className="mt-1.5 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {s.sumber}</p>
            </div>
          </li>
        ))}
      </ol>

      <Tajuk>🗓️ Peristiwa besar dalam bulan Ramadan</Tajuk>
      <div className="grid gap-3 sm:grid-cols-2">
        {PERISTIWA_RAMADAN.map((p) => (
          <article key={p.t} className="clay p-4 animate-fade-up">
            <p className="text-2xl" aria-hidden>
              {p.e}
            </p>
            <h3 className="font-extrabold text-navy-700 dark:text-white">{p.t}</h3>
            <p className="mt-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{p.d}</p>
            <p className="mt-1.5 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {p.sumber}</p>
          </article>
        ))}
      </div>
      <p className="clay mt-3 p-4 text-sm leading-relaxed text-navy-600 dark:text-navy-100">🇲🇾 {MALAYSIA_RAMADAN}</p>
    </div>
  );
}

/* ───────── TAB: AYAT ───────── */
function TabAyat() {
  return (
    <div className="space-y-3">
      {AYAT_PUASA.map((a) => {
        const ay = ayatPuasa(a.kunci);
        return (
          <article key={a.kunci} className="clay p-4 animate-fade-up">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-extrabold text-navy-700 dark:text-white">{a.tajuk}</h2>
              <span className="chip bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-100">📖 {a.rujukan}</span>
            </div>
            <AyatArab ayat={ay} />
            <div className="mt-2 space-y-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">
              {ay.map((x) => (
                <p key={x.n}>
                  <span className="font-bold text-gold-700 dark:text-gold-200">({x.n}) </span>
                  {x.ms}
                </p>
              ))}
            </div>
            <p className="mt-3 rounded-2xl bg-gold-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">💡 {a.tazkirah}</p>
            <Link to={`/ilmu/quran/${a.surah}?ayat=${a.ayat}`} className="btn3d ghost sm mt-3">
              <PlayCircle size={16} /> Baca & dengar dalam al-Quran
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/* ───────── TAB: TATACARA & NIAT ───────── */
function TabTatacara() {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="clay p-4">
          <h2 className="mb-2 font-extrabold text-navy-700 dark:text-white">✅ Syarat wajib puasa</h2>
          <Senarai items={SYARAT_WAJIB} tanda="#" />
        </div>
        <div className="clay p-4">
          <h2 className="mb-2 font-extrabold text-navy-700 dark:text-white">✔️ Syarat sah puasa</h2>
          <Senarai items={SYARAT_SAH} tanda="#" />
        </div>
      </div>

      <Tajuk>🧱 Rukun puasa</Tajuk>
      <SenaraiItem items={RUKUN_PUASA} />

      <Tajuk>🎯 Lafaz niat puasa Ramadan</Tajuk>
      <NiatKad niat={NIAT_PUASA} />
      <SenaraiDalil dalil={NOTA_NIAT} />

      <Tajuk>❌ Perkara yang membatalkan puasa</Tajuk>
      <div className="clay p-4">
        <Senarai items={PEMBATAL_PUASA} tanda="#" />
        <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {SUMBER_PEMBATAL}</p>
      </div>

      <Tajuk>👌 Tidak membatalkan puasa</Tajuk>
      <div className="clay p-4">
        <Senarai items={TIDAK_BATAL} tanda="✓" />
        <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {SUMBER_TIDAK_BATAL}</p>
      </div>

      <Tajuk>🧳 Golongan yang diberi kelonggaran</Tajuk>
      <SenaraiItem items={RUKHSAH} />
      <Link to="/zakat" className="clay tilt press mt-3 flex items-center gap-3 p-3.5!">
        <span className="text-2xl" aria-hidden>
          🍚
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-navy-700 dark:text-white">Kira fidyah</span>
          <span className="block text-sm text-navy-500 dark:text-navy-100">Kalkulator & panduan fidyah rasmi PPZ-MAIWP</span>
        </span>
        <Calculator size={18} className="shrink-0 text-navy-300" />
      </Link>

      <Tajuk>⚖️ Kaffarah</Tajuk>
      <SenaraiDalil dalil={[KAFFARAH]} />

      <p className="clay mt-4 p-4 text-sm leading-relaxed text-navy-600 dark:text-navy-100">
        ⏰ {NOTA_IMSAK}{' '}
        <Link to="/waktu-solat" className="font-bold text-brand-700 underline-offset-2 hover:underline dark:text-brand-200">
          Lihat waktu solat →
        </Link>
      </p>
    </div>
  );
}

/* ───────── TAB: SUNAT & DOA ───────── */
function TabSunat() {
  return (
    <div>
      <SenaraiItem items={SUNAT_PUASA} />
      <Tajuk>⚠️ Perkara makruh ketika berpuasa</Tajuk>
      <div className="clay p-4">
        <Senarai items={MAKRUH_PUASA} />
        <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 Fiqh al-Manhaji; Pejabat Mufti WP</p>
      </div>
      <Tajuk>🤲 Doa-doa puasa & Ramadan</Tajuk>
      <div className="space-y-3">
        {DOA_PUASA.map((d) => (
          <DoaKad key={d.id} id={d.id} tajuk={d.tajuk} ar={d.ar} rumi={d.rumi} ms={d.ms} sumber={d.sumber} status={d.status} bilangan={d.bilangan} nota={d.nota} />
        ))}
      </div>
    </div>
  );
}

/* ───────── TAB: AMALAN ───────── */
function TabAmalan() {
  return (
    <div>
      <SenaraiItem items={AMALAN_RAMADAN} />
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <Link to="/ilmu/puasa?t=tarawih" replace className="clay tilt press flex items-center gap-3 p-3.5!">
          <span className="text-2xl" aria-hidden>
            🏮
          </span>
          <span className="flex-1 font-extrabold text-navy-700 dark:text-white">Bacaan bilal & doa tarawih</span>
          <ChevronRight size={18} className="text-navy-300" />
        </Link>
        <Link to="/zakat" className="clay tilt press flex items-center gap-3 p-3.5!">
          <span className="text-2xl" aria-hidden>
            🌾
          </span>
          <span className="flex-1 font-extrabold text-navy-700 dark:text-white">Kalkulator zakat fitrah (PPZ-MAIWP)</span>
          <ChevronRight size={18} className="text-navy-300" />
        </Link>
      </div>
    </div>
  );
}

/* ───────── TAB: TARAWIH ───────── */
type Langkah = { id: string; label: string; tajuk: string };
const LANGKAH: Langkah[] = [
  { id: 'mula', label: 'Mula', tajuk: 'Sebelum memulakan solat tarawih' },
  ...Array.from({ length: 10 }, (_, i) => {
    const n = (i + 1) * 2;
    return { id: String(n), label: `${n}`, tajuk: `Selepas rakaat ke-${n}` };
  }),
  { id: 'witir', label: 'Witir', tajuk: 'Sebelum solat witir' },
  { id: 'selepas', label: 'Selepas witir', tajuk: 'Zikir & doa selepas witir' }
];

function BarisSeruan({ s }: { s: Seruan }) {
  const { settings } = useSettings();
  const warna = s.siapa === 'Bilal' ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-100' : s.siapa === 'Jemaah' ? 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-100' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-100';
  return (
    <li className={cx('rounded-2xl p-3', s.siapa === 'Jemaah' ? 'bg-pink-50/60 dark:bg-navy-800' : 'bg-white dark:bg-navy-700/60')}>
      <span className={cx('chip text-[11px]', warna)}>{s.siapa === 'Bilal' ? '📢 Bilal' : s.siapa === 'Jemaah' ? '👥 Jemaah' : '🤲 Imam'}</span>
      <Arabic size="text-xl sm:text-2xl" className="mt-1 leading-[2]">
        {s.ar}
      </Arabic>
      {settings.showRumi && <p className="mt-0.5 text-sm italic text-brand-700 dark:text-brand-200">{s.rumi}</p>}
      <p className="mt-0.5 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{s.ms}</p>
    </li>
  );
}

function KandunganLangkah({ id }: { id: string }) {
  if (id === 'mula')
    return (
      <ul className="space-y-2">
        {TARAWIH_PEMBUKAAN.map((s, i) => (
          <BarisSeruan key={i} s={s} />
        ))}
      </ul>
    );
  if (id === 'witir')
    return (
      <>
        <ul className="space-y-2">
          {WITIR_SERUAN.map((s, i) => (
            <BarisSeruan key={i} s={s} />
          ))}
        </ul>
        <p className="mt-3 rounded-2xl bg-gold-50 p-3 text-sm text-navy-700 dark:bg-navy-800 dark:text-navy-50">📝 {NOTA_WITIR_QUNUT}</p>
      </>
    );
  if (id === 'selepas')
    return (
      <div className="space-y-3">
        {SELEPAS_WITIR.map((d) => (
          <DoaKad key={d.id} tajuk={d.tajuk} ar={d.ar} rumi={d.rumi} ms={d.ms} sumber={d.sumber} status={d.status} bilangan={d.bilangan} nota={d.nota} saizAr="text-xl sm:text-2xl" />
        ))}
      </div>
    );
  const n = Number(id);
  if (n % 4 === 2)
    return (
      <ul className="space-y-2">
        {TARAWIH_SET_GANJIL.map((s, i) => (
          <BarisSeruan key={i} s={s} />
        ))}
      </ul>
    );
  const k = KHALIFAH.find((x) => x.selepas === n);
  return (
    <>
      <ul className="space-y-2">
        {TARAWIH_SET_GENAP.map((s, i) => (
          <BarisSeruan key={i} s={s} />
        ))}
        {k && <BarisSeruan s={DOA_IMAM_EMPAT} />}
        {k && <BarisSeruan s={k.bilal} />}
        {k && <BarisSeruan s={k.jemaah} />}
      </ul>
      {n === 20 && (
        <div className="mt-3">
          <p className="mb-2 text-sm font-bold text-navy-600 dark:text-navy-100">Imam membaca doa selepas tarawih:</p>
          <DoaKad tajuk={DOA_KAMILIN.tajuk} ar={DOA_KAMILIN.ar} rumi={DOA_KAMILIN.rumi} ms={DOA_KAMILIN.ms} sumber={DOA_KAMILIN.sumber} status={DOA_KAMILIN.status} nota={DOA_KAMILIN.nota} saizAr="text-xl sm:text-2xl" />
        </div>
      )}
    </>
  );
}

function TabTarawih() {
  const [i, setI] = useState(0);
  const kotak = useRef<HTMLDivElement>(null);
  const L = LANGKAH[i];
  const pergi = (x: number) => {
    setI(Math.max(0, Math.min(LANGKAH.length - 1, x)));
    requestAnimationFrame(() => kotak.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const ringkasan = useMemo(() => {
    const n = Number(L.id);
    if (L.id === 'mula') return 'Bilal memulakan dengan zikir dan selawat, kemudian menyeru solat tarawih.';
    if (L.id === 'witir') return 'Selepas tarawih dan doanya, bilal menyeru solat witir (3 rakaat: 2 + 1).';
    if (L.id === 'selepas') return 'Zikir sunnah selepas witir, diikuti tahlil dan doa imam seperti dalam Panduan JAKIM.';
    if (n % 4 === 2) return 'Set “Faḍlan minallāh” — dibaca selepas rakaat ke-2, 6, 10, 14 dan 18.';
    if (n === 20) return 'Set “Subḥānal-malikil-ma‘būd”, diikuti Doa Kamilin oleh imam.';
    return `Set “Subḥānal-malikil-ma‘būd”, doa imam, kemudian bilal menyebut khalifah ke-${n / 4}.`;
  }, [L.id]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') setI((x) => Math.min(LANGKAH.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        {(
          [
            ['Hukum', 'Sunat muakkad — lelaki dan perempuan, berseorangan atau berjemaah; afdal di masjid dan surau.'],
            ['Waktu', 'Setiap malam Ramadan selepas solat fardu Isyak dan sunat ba‘diyahnya.'],
            ['Rakaat', 'Lazimnya 20 rakaat di Malaysia (ada yang 8), setiap 2 rakaat satu salam, diikuti witir 3 rakaat.']
          ] as const
        ).map(([t, v]) => (
          <div key={t} className="clay p-3.5!">
            <p className="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-200">{t}</p>
            <p className="mt-1 text-sm leading-relaxed text-navy-700 dark:text-navy-50">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 Panduan Solat Sunat Tarawih, JAKIM. Pada zaman Khalifah ‘Umar r.a., tarawih didirikan berjemaah sebanyak 20 rakaat.</p>

      <Tajuk>🎯 Lafaz niat</Tajuk>
      <NiatKad niat={NIAT_TARAWIH_WITIR} />
      <p className="mt-2 text-xs text-navy-500 dark:text-navy-200">ℹ️ {NOTA_NIAT_MAKMUM}</p>

      <Tajuk>📖 Surah yang lazim dibaca</Tajuk>
      <div className="clay p-4">
        <Senarai items={[SURAH_TARAWIH.awal, SURAH_TARAWIH.akhir, SURAH_TARAWIH.witir]} />
        <p className="mt-2 text-xs text-navy-500 dark:text-navy-200">{SURAH_TARAWIH.nota}</p>
      </div>

      <div ref={kotak} className="scroll-mt-20" />
      <Tajuk>📢 Bacaan bilal & jemaah (tarawih 20 rakaat)</Tajuk>
      <div className="clay p-3!">
        <div className="scrollbar-none flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Langkah tarawih">
          {LANGKAH.map((l, x) => (
            <button key={l.id} role="tab" aria-selected={x === i} onClick={() => pergi(x)} className={cx('press shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-extrabold', x === i ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 dark:bg-navy-700 dark:text-indigo-100')}>
              {l.label}
            </button>
          ))}
        </div>
        <div className="mt-2 rounded-2xl bg-indigo-50 p-3 dark:bg-navy-800">
          <p className="font-extrabold text-indigo-800 dark:text-indigo-100">{L.tajuk}</p>
          <p className="text-sm text-indigo-700/90 dark:text-indigo-100/80">{ringkasan}</p>
        </div>
        <div className="mt-3">
          <KandunganLangkah id={L.id} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="btn3d ghost sm" onClick={() => pergi(i - 1)} disabled={i === 0}>
            <ChevronLeft size={16} /> Sebelum
          </button>
          <button className="btn3d sm" onClick={() => pergi(i + 1)} disabled={i === LANGKAH.length - 1}>
            Seterusnya <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <p className="mt-2 rounded-2xl bg-gold-50 p-3 text-sm text-navy-700 dark:bg-navy-800 dark:text-navy-50">8️⃣ {TARAWIH_LAPAN}</p>

      <Tajuk>🤲 Doa selepas tarawih (Doa Kamilin)</Tajuk>
      <DoaKad tajuk={DOA_KAMILIN.tajuk} ar={DOA_KAMILIN.ar} rumi={DOA_KAMILIN.rumi} ms={DOA_KAMILIN.ms} sumber={DOA_KAMILIN.sumber} status={DOA_KAMILIN.status} nota={DOA_KAMILIN.nota} saizAr="text-xl sm:text-2xl" />

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Link to="/ilmu/solat-sunat/tarawih" className="clay tilt press flex items-center gap-3 p-3.5!">
          <span className="text-2xl" aria-hidden>
            🏮
          </span>
          <span className="flex-1 font-extrabold text-navy-700 dark:text-white">Tatacara solat tarawih</span>
          <ChevronRight size={18} className="text-navy-300" />
        </Link>
        <Link to="/ilmu/solat-sunat/witir" className="clay tilt press flex items-center gap-3 p-3.5!">
          <span className="text-2xl" aria-hidden>
            🌌
          </span>
          <span className="flex-1 font-extrabold text-navy-700 dark:text-white">Tatacara solat witir</span>
          <ChevronRight size={18} className="text-navy-300" />
        </Link>
      </div>
      <a href="https://www.islam.gov.my/images/ePenerbitan/Panduan_Sembahyang_Sunat_Tarawih.pdf" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700 underline-offset-2 hover:underline dark:text-brand-200">
        Panduan Solat Sunat Tarawih (JAKIM) <ExternalLink size={13} />
      </a>
    </div>
  );
}
