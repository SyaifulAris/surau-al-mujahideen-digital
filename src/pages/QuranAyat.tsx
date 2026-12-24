import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookOpenText, ChevronLeft, ChevronRight, Lightbulb, Loader2, Pause, Play, ScrollText } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { angkaArab, useJujukanAudio } from '../components/QuranUI';
import { ShareRow } from '../components/ShareRow';
import { AYAT_PILIHAN, parseKey, SURAH, teksAyat } from '../data/quran';
import { audioAyat, muatSurah, SUMBER_TERJEMAHAN } from '../services/quranApi';

export default function QuranAyat() {
  const { id } = useParams();
  const i = AYAT_PILIHAN.findIndex((a) => a.id === id);
  const a = AYAT_PILIHAN[i];
  const [tr, setTr] = useState<Record<number, string> | null>(null);
  const [gagal, setGagal] = useState(false);
  const { main, henti, aktif, memuat } = useJujukanAudio();

  useEffect(() => {
    if (!a) return;
    const { surah, dari, hingga } = parseKey(a.key);
    setTr(null);
    setGagal(false);
    muatSurah(surah)
      .then((list) => setTr(Object.fromEntries(list.filter((x) => x.n >= dari && x.n <= hingga).map((x) => [x.n, x.tr]))))
      .catch(() => setGagal(true));
    return () => henti();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!a) return <Navigate to="/ilmu/quran?tab=pilihan" replace />;
  const { surah, dari } = parseKey(a.key);
  const s = SURAH[surah - 1];
  const ayat = teksAyat(a.key);
  const audio = ayat.map((x) => ({ id: x.n, src: audioAyat(surah, x.n) }));
  const prev = AYAT_PILIHAN[i - 1];
  const next = AYAT_PILIHAN[i + 1];
  const rujukAyat = `${s.nama} ${a.key.split(':')[1].replace('-', '–')}`;

  return (
    <div>
      <PageHeader title={a.tajuk} subtitle={`${rujukAyat} · ${a.tema}`} icon={ScrollText} c={['#fde68a', '#b45309']} back="/ilmu/quran?tab=pilihan" />

      <div className="clay mb-4 p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="chip bg-gold-100 text-gold-800">
            {a.e} {rujukAyat}
          </span>
          <button className="btn3d sm" onClick={() => (aktif ? henti() : main(audio))}>
            {aktif ? memuat ? <Loader2 className="animate-spin" size={16} /> : <Pause size={16} /> : <Play size={16} />} {aktif ? 'Henti' : 'Dengar'}
          </button>
        </div>
        <p lang="ar" dir="rtl" className="arabic text-[1.9rem] leading-[2.3] text-navy-800 dark:text-gold-50">
          {ayat.map((x) => (
            <span key={x.n} className={aktif === x.n ? 'rounded-lg bg-gold-100 dark:bg-gold-700/30' : undefined}>
              {x.t} <span className="text-[0.7em] text-gold-600">﴿{angkaArab(x.n)}﴾</span>{' '}
            </span>
          ))}
        </p>
        <div className="mt-3 rounded-2xl bg-navy-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">
          {gagal ? (
            <span className="text-red-600">Terjemahan tidak dapat dimuatkan (tiada internet).</span>
          ) : !tr ? (
            <span className="flex items-center gap-2 text-navy-400">
              <Loader2 className="animate-spin" size={16} /> Memuatkan terjemahan…
            </span>
          ) : (
            ayat.map((x) => (
              <p key={x.n} className="mb-1 last:mb-0">
                <b className="text-brand-600 dark:text-brand-200">({x.n})</b> {tr[x.n]}
              </p>
            ))
          )}
        </div>
        <p className="mt-1 text-[11px] text-navy-400">{SUMBER_TERJEMAHAN}</p>
      </div>

      <div className="clay mb-4 p-5">
        <p className="mb-2 flex items-center gap-2 text-lg font-extrabold">
          <ScrollText size={20} className="text-gold-600" /> Tazkirah ringkas
        </p>
        <p className="leading-relaxed text-navy-700 dark:text-navy-50">{a.tazkirah}</p>
        <p className="mb-2 mt-4 flex items-center gap-2 font-extrabold">
          <Lightbulb size={18} className="text-brand-600" /> Pengajaran
        </p>
        <ul className="grid gap-1.5 text-sm">
          {a.pengajaran.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="text-brand-600">✔</span> {p}
            </li>
          ))}
        </ul>
        {a.rujukan && <p className="mt-3 text-xs text-navy-400">Rujukan hadis: {a.rujukan}</p>}
        <div className="mt-3">
          <ReviewBadge text="Tazkirah menunggu semakan ustaz" />
        </div>
      </div>

      <ShareRow title={`${a.tajuk} (${rujukAyat})`} text={`${a.tajuk} — ${rujukAyat}\n\n${a.tazkirah}`} />

      <Link to={`/ilmu/quran/${surah}?ayat=${dari}`} className="btn3d ghost mt-4 w-full justify-center">
        <BookOpenText size={18} /> Baca dalam Surah {s.nama}
      </Link>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {prev ? (
          <Link to={`/ilmu/quran/ayat/${prev.id}`} className="clay press flex items-center gap-2 p-3 text-sm font-bold">
            <ChevronLeft size={18} /> <span className="line-clamp-2">{prev.tajuk}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/ilmu/quran/ayat/${next.id}`} className="clay press flex items-center justify-end gap-2 p-3 text-right text-sm font-bold">
            <span className="line-clamp-2">{next.tajuk}</span> <ChevronRight size={18} />
          </Link>
        )}
      </div>
    </div>
  );
}
