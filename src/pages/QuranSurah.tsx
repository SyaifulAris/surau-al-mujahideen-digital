import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { BookMarked, BookOpenText, ChevronLeft, ChevronRight, Languages, Loader2, Minus, Pause, Play, Plus, RefreshCw } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { angkaArab, NomborBintang, useJujukanAudio } from '../components/QuranUI';
import { SURAH, teksAyat } from '../data/quran';
import { audioAyat, muatSurah, simpanTerakhir, SUMBER_TERJEMAHAN, type Ayat } from '../services/quranApi';
import { load, save } from '../services/cache';
import { useToast } from '../components/Feedback';
import { cx } from '../utils/misc';

const BASMALAH = teksAyat('1:1-7')[0]?.t || '';

export default function QuranSurah() {
  const { no } = useParams();
  const n = Number(no);
  const [sp] = useSearchParams();
  const s = SURAH[n - 1];
  const [ayat, setAyat] = useState<Ayat[] | null>(null);
  const [err, setErr] = useState('');
  const [terjemah, setTerjemah] = useState(() => load<boolean>('quran-terjemah', true));
  const [saiz, setSaiz] = useState(() => load<number>('quran-saiz', 1.9));
  const [ditanda, setDitanda] = useState<number | null>(null);
  const { main, henti, aktif, memuat } = useJujukanAudio();
  const toast = useToast();
  const refs = useRef(new Map<number, HTMLDivElement>());

  const muat = useCallback(() => {
    setErr('');
    setAyat(null);
    muatSurah(n)
      .then(setAyat)
      .catch(() => setErr('Tidak dapat memuatkan teks surah. Semak sambungan internet dan cuba lagi.'));
  }, [n]);

  useEffect(() => {
    if (s) muat();
    henti();
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  useEffect(() => {
    const t = Number(sp.get('ayat'));
    if (ayat && t) setTimeout(() => refs.current.get(t)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  }, [ayat, sp]);

  useEffect(() => {
    if (aktif) refs.current.get(aktif)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [aktif]);

  if (!s) return <Navigate to="/ilmu/quran" replace />;
  const senaraiAudio = (ayat || []).map((a) => ({ id: a.n, src: audioAyat(n, a.n) }));
  const tanda = (a: number) => {
    simpanTerakhir(n, a);
    setDitanda(a);
    toast(`Ditanda: ${s.nama}, ayat ${a}`);
  };

  return (
    <div>
      <PageHeader title={`${s.no}. ${s.nama}`} subtitle={s.maksud} icon={BookOpenText} c={['#6ee7b7', '#145a46']} back="/ilmu/quran" />

      <div className="clay mb-4 overflow-hidden bg-gradient-to-br from-brand-600 to-navy-700 p-5! text-center text-white">
        <p lang="ar" dir="rtl" className="arabic text-center! text-5xl text-gold-200">
          {s.ar}
        </p>
        <p className="mt-2 text-lg font-extrabold">{s.nama}</p>
        <p className="text-sm text-white/80">"{s.maksud}"</p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5 text-xs">
          <span className="chip bg-white/15 text-white">{s.jenis === 'M' ? 'Makkiyyah' : 'Madaniyyah'}</span>
          <span className="chip bg-white/15 text-white">{s.ayat} ayat</span>
          <span className="chip bg-white/15 text-white">Turutan turun ke-{s.turun}</span>
        </div>
      </div>

      <div className="clay mb-4 p-4">
        <p className="mb-1 font-extrabold">Ringkasan surah</p>
        <p className="text-sm leading-relaxed text-navy-600 dark:text-navy-50">{s.ringkasan}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {s.tema.map((t) => (
            <span key={t} className="chip bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2">
          <ReviewBadge text="Ringkasan menunggu semakan ustaz" />
        </div>
      </div>

      <div className="sticky top-2 z-20 mb-3 flex flex-wrap items-center gap-2 rounded-2xl bg-white/90 p-2 shadow backdrop-blur dark:bg-navy-800/90">
        {aktif ? (
          <button className="btn3d red sm" onClick={henti}>
            <Pause size={16} /> Henti
          </button>
        ) : (
          <button className="btn3d sm" disabled={!ayat} onClick={() => main(senaraiAudio)}>
            <Play size={16} /> Main semua
          </button>
        )}
        <button className={cx('btn3d sm', terjemah ? 'navy' : 'ghost')} onClick={() => (setTerjemah(!terjemah), save('quran-terjemah', !terjemah))} aria-pressed={terjemah}>
          <Languages size={16} /> Terjemahan
        </button>
        <div className="ml-auto flex items-center gap-1">
          <button className="btn3d ghost sm px-2.5!" aria-label="Kecilkan tulisan Arab" onClick={() => setSaiz((v) => (save('quran-saiz', Math.max(1.4, v - 0.2)), Math.max(1.4, v - 0.2)))}>
            <Minus size={15} />
          </button>
          <span className="arabic text-lg">أ</span>
          <button className="btn3d ghost sm px-2.5!" aria-label="Besarkan tulisan Arab" onClick={() => setSaiz((v) => (save('quran-saiz', Math.min(3, v + 0.2)), Math.min(3, v + 0.2)))}>
            <Plus size={15} />
          </button>
        </div>
      </div>

      {n !== 1 && n !== 9 && BASMALAH && (
        <p lang="ar" dir="rtl" className="arabic mb-3 text-center! text-3xl text-brand-700 dark:text-gold-100">
          {BASMALAH}
        </p>
      )}

      {err ? (
        <div className="clay p-5 text-center">
          <p className="text-sm text-red-600">{err}</p>
          <button className="btn3d sm mt-3" onClick={muat}>
            <RefreshCw size={16} /> Cuba lagi
          </button>
        </div>
      ) : !ayat ? (
        <div className="clay flex items-center justify-center gap-2 p-8 text-navy-400">
          <Loader2 className="animate-spin" /> Memuatkan {s.ayat} ayat…
        </div>
      ) : (
        <div className="grid gap-2">
          {ayat.map((a) => (
            <div
              key={a.n}
              ref={(el) => {
                if (el) refs.current.set(a.n, el);
              }}
              className={cx('clay scroll-mt-24 p-4 transition', aktif === a.n && 'ring-2 ring-gold-400', Number(sp.get('ayat')) === a.n && !aktif && 'ring-2 ring-brand-300')}
            >
              <div className="mb-2 flex items-center gap-2">
                <NomborBintang n={a.n} size={34} />
                <button className="btn3d ghost sm px-2.5!" aria-label={`Dengar ayat ${a.n}`} onClick={() => (aktif === a.n ? henti() : main(senaraiAudio, a.n - 1))}>
                  {aktif === a.n ? memuat ? <Loader2 className="animate-spin" size={15} /> : <Pause size={15} /> : <Play size={15} />}
                </button>
                <button className={cx('btn3d sm px-2.5!', ditanda === a.n ? 'gold' : 'ghost')} aria-label={`Tanda terakhir dibaca: ayat ${a.n}`} onClick={() => tanda(a.n)}>
                  <BookMarked size={15} />
                </button>
              </div>
              <p lang="ar" dir="rtl" className="arabic leading-[2.2] text-navy-800 dark:text-gold-50" style={{ fontSize: `${saiz}rem` }}>
                {a.ar} <span className="text-[0.7em] text-gold-600">﴿{angkaArab(a.n)}﴾</span>
              </p>
              {terjemah && a.tr && <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{a.tr}</p>}
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        {n > 1 ? (
          <Link to={`/ilmu/quran/${n - 1}`} className="clay press flex items-center gap-2 p-3 text-sm font-bold">
            <ChevronLeft size={18} /> {SURAH[n - 2].nama}
          </Link>
        ) : (
          <span />
        )}
        {n < 114 && (
          <Link to={`/ilmu/quran/${n + 1}`} className="clay press flex items-center justify-end gap-2 p-3 text-right text-sm font-bold">
            {SURAH[n].nama} <ChevronRight size={18} />
          </Link>
        )}
      </div>
      <p className="mt-4 text-xs text-navy-400">
        {SUMBER_TERJEMAHAN}. Audio: Syeikh Mahmoud Khalil Al-Husary (EveryAyah.com). Terjemahan ialah usaha memahami makna, bukan pengganti teks al-Quran. Surah yang pernah dibuka boleh dibaca semula tanpa internet.
      </p>
    </div>
  );
}
