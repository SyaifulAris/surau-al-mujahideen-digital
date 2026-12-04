import { Link, Navigate, useParams } from 'react-router-dom';
import { BookAudio, BookOpenCheck, ChevronLeft, ChevronRight, Eye, ListOrdered, Trophy } from 'lucide-react';
import { PageHeader, ReviewBadge, SectionTitle, Sources } from '../components/ui';
import { AyahView, HarakatMeter, TeksAr } from '../components/Tajwid';
import { HUKUM_MAD, KUMPULAN, SUMBER_TAJWID } from '../data/tajwid';
import { harakatTone } from './Tajwid';
import { cx } from '../utils/misc';

export default function TajwidDetail() {
  const { id } = useParams();
  const i = HUKUM_MAD.findIndex((m) => m.id === id);
  if (i < 0) return <Navigate to="/ilmu/tajwid" replace />;
  const m = HUKUM_MAD[i];
  const g = KUMPULAN[m.kumpulan];
  const prev = HUKUM_MAD[i - 1];
  const next = HUKUM_MAD[i + 1];
  return (
    <div>
      <PageHeader title={m.nama} subtitle={g.t} icon={BookAudio} c={g.c} back="/ilmu/tajwid" />

      <div className="clay mb-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <p lang="ar" dir="rtl" className="arabic mr-auto text-3xl text-teal-700 dark:text-teal-200">
            {m.ar}
          </p>
          <span className={cx('chip text-sm', harakatTone(Math.max(...m.harakat)))}>
            <TeksAr t={m.harakatLabel} />
          </span>
        </div>
        <p className="mt-2 leading-relaxed text-navy-600 dark:text-navy-50">
          <TeksAr t={m.takrif} />
        </p>
        <div className="mt-3">
          <HarakatMeter values={m.harakat} compact />
        </div>
        <div className="mt-3">
          <ReviewBadge text="Menunggu semakan guru Al-Quran" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="clay p-4">
          <p className="mb-2 flex items-center gap-2 font-extrabold">
            <Eye size={18} className="text-teal-600" /> Cara kenal dalam mushaf
          </p>
          <ul className="grid gap-1.5 text-sm">
            {m.kenal.map((k) => (
              <li key={k} className="flex gap-2">
                <span className="text-teal-600">◆</span>
                <span>
                  <TeksAr t={k} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="clay p-4">
          <p className="mb-2 flex items-center gap-2 font-extrabold">
            <ListOrdered size={18} className="text-gold-600" /> Cara bacaan
          </p>
          <ol className="grid gap-1.5 text-sm">
            {m.caraBaca.map((k, n) => (
              <li key={k} className="flex gap-2">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-100 text-[11px] font-bold text-gold-700">{n + 1}</span>
                <span>
                  <TeksAr t={k} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {m.nota?.map((n) => (
        <p key={n} className="mt-3 rounded-2xl bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-900/30 dark:text-teal-100">
          <BookOpenCheck size={15} className="mr-1 inline" /> <TeksAr t={n} />
        </p>
      ))}

      <SectionTitle>🎧 Contoh dalam Al-Quran</SectionTitle>
      <p className="-mt-2 mb-3 text-sm text-navy-400 dark:text-navy-200">Ketik perkataan berwarna untuk mendengar sebutannya, atau dengar ayat penuh bacaan Syeikh Al-Husary.</p>
      <div className="grid gap-3">
        {m.contoh.map((c) => (
          <AyahView key={c.key} c={c} id={`${m.id}-${c.key}`} color={g.c[1]} />
        ))}
      </div>

      <Link to="/ilmu/tajwid/kuiz" className="btn3d mt-5 w-full justify-center">
        <Trophy size={18} /> Uji kefahaman: Kuiz Hukum Mad
      </Link>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {prev ? (
          <Link to={`/ilmu/tajwid/${prev.id}`} className="clay press flex items-center gap-2 p-3 text-sm font-bold">
            <ChevronLeft size={18} /> <span className="line-clamp-2">{prev.nama}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/ilmu/tajwid/${next.id}`} className="clay press flex items-center justify-end gap-2 p-3 text-right text-sm font-bold">
            <span className="line-clamp-2">{next.nama}</span> <ChevronRight size={18} />
          </Link>
        )}
      </div>
      <Sources items={SUMBER_TAJWID} />
    </div>
  );
}
