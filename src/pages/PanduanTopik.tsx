import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clapperboard, ExternalLink, Lightbulb, Scale } from 'lucide-react';
import { Card, PageHeader, ReviewBadge, Sources } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { SafDiagram } from '../components/SafDiagram';
import { PANDUAN_SOLAT } from '../data/panduanSolat';
import { webSearch, ytSearch } from '../data/fiqh';
import { useProgress } from '../hooks/useProgress';

export default function PanduanTopik() {
  const { id } = useParams();
  const t = PANDUAN_SOLAT.find((x) => x.id === id);
  const { addXp, record } = useProgress();
  const [done, setDone] = useState<Record<number, boolean>>({});
  if (!t) return <p>Topik tidak dijumpai. <Link to="/ilmu/panduan-solat">Kembali</Link></p>;
  const idx = PANDUAN_SOLAT.indexOf(t);
  const next = PANDUAN_SOLAT[idx + 1];
  return (
    <div>
      <PageHeader title={t.tajuk} subtitle={t.ringkasan} />
      <ReviewBadge className="mb-3" />
      <Card>
        <ul className="space-y-2.5">
          {t.poin.map((p, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-xl bg-brand-100 text-xs font-extrabold text-brand-700 dark:bg-brand-800 dark:text-brand-100">{i + 1}</span>
              <span className="leading-relaxed text-navy-600 dark:text-navy-50">{p.replace(/^\d+\.\s*/, '')}</span>
            </li>
          ))}
        </ul>
        {t.ilustrasi && <SafDiagram preset={t.ilustrasi} />}
        {t.khilaf && (
          <div className="mt-3 flex gap-2 rounded-2xl bg-navy-50 p-3 text-sm dark:bg-navy-800">
            <Scale className="shrink-0 text-navy-400" size={20} />
            <p>
              <b>Perbezaan pandangan ulama:</b> {t.khilaf}
            </p>
          </div>
        )}
        <Sources items={t.sumber} />
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={ytSearch(t.videoQuery)} target="_blank" rel="noopener noreferrer" className="btn3d red sm">
            <Clapperboard size={17} /> Cari video Mufti WP
          </a>
          <a href={webSearch(t.videoQuery)} target="_blank" rel="noopener noreferrer" className="btn3d ghost sm">
            <ExternalLink size={16} /> Cari artikel Mufti WP
          </a>
        </div>
        <p className="mt-2 text-[11px] text-navy-400">Pautan carian pada saluran/laman rasmi — bukan pautan video tertentu.</p>
      </Card>

      <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-extrabold">
        <Lightbulb className="text-gold-500" /> Kuiz Pendek
      </h2>
      {t.kuiz.map((k, i) => (
        <Card key={i} className="mb-3">
          <QuizMCQ
            id={`${t.id}-${i}`}
            question={k.soalan}
            options={k.pilihan}
            answer={k.jawapan}
            explanation={k.huraian}
            onAnswered={(ok) => {
              if (done[i]) return;
              setDone((d) => ({ ...d, [i]: true }));
              if (ok) addXp(10);
              record(`panduan-${t.id}`, ok ? 100 : 0);
            }}
          />
        </Card>
      ))}
      {next && (
        <Link to={`/ilmu/panduan-solat/${next.id}`} className="clay press mt-4 flex items-center justify-between p-4 font-bold">
          <span className="text-sm text-navy-400">Seterusnya</span>
          <span className="text-brand-600 dark:text-brand-200">{next.tajuk} →</span>
        </Link>
      )}
    </div>
  );
}
