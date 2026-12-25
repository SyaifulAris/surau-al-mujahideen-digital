import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookMarked, BookOpenText, ChevronRight, Search, Sparkles } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { NomborBintang } from '../components/QuranUI';
import { AYAT_PILIHAN, SURAH, NAMA_API } from '../data/quran';
import { bacaTerakhir } from '../services/quranApi';
import { cx } from '../utils/misc';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’‘'`-]/g, '').replace(/\s+/g, ' ');

export default function Quran() {
  const [sp, setSp] = useSearchParams();
  const tab = sp.get('tab') === 'pilihan' ? 'pilihan' : 'surah';
  const [q, setQ] = useState('');
  const [jenis, setJenis] = useState<'semua' | 'M' | 'D'>('semua');
  const terakhir = bacaTerakhir();
  const tSurah = terakhir ? SURAH[terakhir.surah - 1] : null;

  const list = useMemo(() => {
    const k = norm(q.trim());
    return SURAH.filter((s) => (jenis === 'semua' || s.jenis === jenis) && (!k || String(s.no) === k || norm(`${s.nama} ${NAMA_API[s.no]} ${s.maksud} ${s.tema.join(' ')}`).includes(k)));
  }, [q, jenis]);

  return (
    <div>
      <PageHeader title="Al-Quran" subtitle="114 surah · terjemahan Melayu · ayat pilihan & tazkirah" icon={BookOpenText} c={['#6ee7b7', '#145a46']} />

      <div className="clay mb-4 overflow-hidden bg-gradient-to-br from-brand-600 to-navy-700 p-5! text-white">
        <p className="text-2xl font-extrabold text-gold-200">Iqra’ — Bacalah!</p>
        <p className="mt-1 text-sm text-white/85">Ringkasan setiap surah, al-Quran lengkap dengan terjemahan bahasa Melayu dan bacaan Syeikh Al-Husary, serta ayat-ayat pilihan berserta tazkirah ringkas.</p>
      </div>
      <Link to="/ilmu/surah-pilihan" className="clay tilt press mb-4 flex items-center gap-3 p-3.5!">
        <span className="text-2xl" aria-hidden>
          📗
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-navy-700 dark:text-white">Surah Pilihan</span>
          <span className="block text-sm text-navy-500 dark:text-navy-100">Al-Kahfi, Yasin, as-Sajdah, ar-Rahman, al-Mulk — amalan & kelebihan</span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-navy-300" />
      </Link>

      {terakhir && tSurah && (
        <Link to={`/ilmu/quran/${terakhir.surah}?ayat=${terakhir.ayat}`} className="clay tilt press mb-4 flex items-center gap-3 bg-gold-50! p-4! dark:bg-navy-700!">
          <BookMarked className="shrink-0 text-gold-600" size={30} />
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-700 dark:text-gold-200">Sambung bacaan</p>
            <p className="font-extrabold">
              {tSurah.nama}, ayat {terakhir.ayat}
            </p>
          </div>
          <ChevronRight />
        </Link>
      )}

      <div className="mb-4 grid grid-cols-2 gap-2" role="tablist">
        {(
          [
            ['surah', '📖 Surah (114)'],
            ['pilihan', '✨ Ayat Pilihan & Tazkirah']
          ] as const
        ).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setSp(k === 'surah' ? {} : { tab: k }, { replace: true })} className={tab === k ? 'btn3d sm' : 'btn3d ghost sm'}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'surah' ? (
        <>
          <div className="relative mb-2">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
            <input className="input pl-11" placeholder="Cari surah: nama, maksud, nombor atau tema…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari surah" />
          </div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {(
              [
                ['semua', 'Semua'],
                ['M', 'Makkiyyah'],
                ['D', 'Madaniyyah']
              ] as const
            ).map(([k, l]) => (
              <button key={k} onClick={() => setJenis(k)} className={cx('chip press py-1.5', jenis === k ? 'bg-brand-600 text-white' : 'bg-white text-navy-600 dark:bg-navy-700 dark:text-white')}>
                {l}
              </button>
            ))}
            <span className="ml-auto self-center text-xs text-navy-400">{list.length} surah</span>
          </div>
          <div className="grid gap-2">
            {list.map((s) => (
              <Link key={s.no} to={`/ilmu/quran/${s.no}`} className="clay press flex items-center gap-3 p-3">
                <NomborBintang n={s.no} />
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold leading-tight text-navy-700 dark:text-white">
                    {s.nama} <span className="text-xs font-semibold text-navy-400">· {s.maksud}</span>
                  </p>
                  <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-200">
                    {s.jenis === 'M' ? 'Makkiyyah' : 'Madaniyyah'} · {s.ayat} ayat
                  </p>
                  <p className="line-clamp-2 text-xs text-navy-400 dark:text-navy-200">{s.ringkasan}</p>
                </div>
                <span lang="ar" dir="rtl" className="arabic shrink-0 text-2xl text-brand-700 dark:text-gold-100">
                  {s.ar}
                </span>
              </Link>
            ))}
            {!list.length && <p className="clay p-4 text-center text-sm text-navy-400">Tiada surah sepadan.</p>}
          </div>
        </>
      ) : (
        <>
          <p className="mb-3 text-sm text-navy-500 dark:text-navy-100">
            {AYAT_PILIHAN.length} ayat pilihan berserta tazkirah ringkas — sesuai untuk kuliah pendek, tazkirah selepas solat atau renungan harian.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {AYAT_PILIHAN.map((a) => {
              const s = SURAH[Number(a.key.split(':')[0]) - 1];
              return (
                <Link key={a.id} to={`/ilmu/quran/ayat/${a.id}`} className="clay tilt press flex items-center gap-3 p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold-100 to-gold-300 text-2xl shadow-inner">{a.e}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold leading-tight">{a.tajuk}</p>
                    <p className="text-xs text-navy-400 dark:text-navy-200">
                      {s.nama} {a.key.split(':')[1].replace('-', '–')} · <span className="font-semibold text-brand-600 dark:text-brand-200">{a.tema}</span>
                    </p>
                  </div>
                  <Sparkles size={18} className="shrink-0 text-gold-500" />
                </Link>
              );
            })}
          </div>
        </>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-navy-400">
        <ReviewBadge text="Ringkasan & tazkirah menunggu semakan ustaz" />
        <span>Teks & terjemahan: Quran.com (Abdullah Muhammad Basmeih). Klasifikasi Makkiyyah/Madaniyyah mengikut Quran.com; sebahagian ulama berbeza pandangan.</span>
      </div>
    </div>
  );
}
