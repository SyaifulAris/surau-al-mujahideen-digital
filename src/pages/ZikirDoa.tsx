import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleDot, Copy, Sparkles } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { useToast } from '../components/Feedback';
import { KATEGORI_ZIKIR, NOTA_ZIKIR, ZIKIR_DOA } from '../data/zikirDoa';
import { useSettings } from '../hooks/useSettings';
import { cx } from '../utils/misc';
import { useTable } from '../hooks/useTable';
import type { ZikirDoa as Z } from '../types';
import { copyText, shareWhatsApp } from '../utils/share';

export default function ZikirDoa() {
  const [cat, setCat] = useState<string>(KATEGORI_ZIKIR[0]);
  const { settings } = useSettings();
  const toast = useToast();
  type Row = { id: string; category: string; title: string; arabic_text: string; transliteration: string | null; translation: string; count_note: string | null; source: string; notes: string | null };
  const dz = useTable<Row>('dhikr_collection', (sb) => sb.from('dhikr_collection').select('*').eq('status', 'published'));
  const dd = useTable<Row>('dua_collection', (sb) => sb.from('dua_collection').select('*').eq('status', 'published'));
  const extra: (Z & { tambahan?: boolean })[] = [...dz.rows, ...dd.rows].map((r) => ({ id: `db-${r.id}`, kategori: r.category, tajuk: r.title, ar: r.arabic_text, rumi: r.transliteration || '', ms: r.translation, bilangan: r.count_note || undefined, sumber: r.source, nota: r.notes || undefined, tambahan: true }));
  const list: (Z & { tambahan?: boolean })[] = [...ZIKIR_DOA, ...extra].filter((z) => z.kategori === cat);
  return (
    <div>
      <PageHeader
        title="Zikir & Doa"
        subtitle="Teks Arab, rumi, terjemahan & sumber"
        icon={Sparkles}
        c={['#f9a8d4', '#be185d']}
        right={
          <Link to="/ilmu/tasbih" className="btn3d sm">
            <CircleDot size={17} /> Tasbih
          </Link>
        }
      />
      <div className="mb-3 grid grid-cols-2 gap-2">
        <Link to="/ilmu/doa-pilihan" className="clay tilt press flex items-center gap-2 p-3! text-sm font-extrabold text-pink-700 dark:text-pink-200">
          🤲 Doa Pilihan →
        </Link>
        <Link to="/ilmu/tahlil" className="clay tilt press flex items-center gap-2 p-3! text-sm font-extrabold text-indigo-700 dark:text-indigo-200">
          📜 Bacaan Tahlil →
        </Link>
      </div>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {KATEGORI_ZIKIR.map((k) => (
          <button key={k} onClick={() => setCat(k)} className={cx('btn3d sm shrink-0', cat !== k && 'ghost')}>
            {k}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {list.map((z) => (
          <article key={z.id} className="clay p-4 animate-fade-up">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-extrabold text-navy-700 dark:text-white">{z.tajuk}</h2>
              {z.tambahan && <span className="chip bg-brand-100 text-brand-700">Disemak surau</span>}
              {z.bilangan && <span className="chip bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-200">🔁 {z.bilangan}</span>}
            </div>
            <Arabic size="text-2xl sm:text-3xl" className="whitespace-pre-line">
              {z.ar}
            </Arabic>
            {settings.showRumi && <p className="mt-1 text-sm italic text-brand-700 dark:text-brand-200">{z.rumi}</p>}
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-navy-600 dark:text-navy-50">{z.ms}</p>
            {z.nota && <p className="mt-2 rounded-2xl bg-ivory p-2.5 text-sm dark:bg-navy-800">📝 {z.nota}</p>}
            <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {z.sumber}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn3d ghost sm" onClick={async () => (await copyText(`${z.ar}\n\n${z.ms}\n(${z.sumber})`)) && toast('Disalin.')}>
                <Copy size={15} /> Salin
              </button>
              <button className="btn3d sm" style={{ ['--b' as string]: '#25D366', ['--bs' as string]: '#128C7E' }} onClick={() => shareWhatsApp(`${z.tajuk}\n\n${z.ar}\n\n${z.ms}\n(${z.sumber})`)}>
                WhatsApp
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ReviewBadge text="Transliterasi & terjemahan hadis menunggu semakan" />
      </div>
      <p className="mt-2 text-xs text-navy-400">{NOTA_ZIKIR}</p>
    </div>
  );
}
