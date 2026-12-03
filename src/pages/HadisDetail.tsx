import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clapperboard, Heart, Lightbulb, Sprout } from 'lucide-react';
import { Arabic, Card, PageHeader, ReviewBadge, Sources, VerifiedBadge } from '../components/ui';
import { useTable } from '../hooks/useTable';
import { safeUrl } from '../utils/misc';
import { QuizMCQ } from '../components/QuizMCQ';
import { ShareRow } from '../components/ShareRow';
import { HADIS40, HADIS40_SUMBER_TEKS } from '../data/hadis40';
import { ytSearch } from '../data/fiqh';
import { useProgress } from '../hooks/useProgress';
import { APP_URL } from '../utils/share';

export default function HadisDetail() {
  const { no } = useParams();
  const n = Number(no);
  const base = HADIS40.find((x) => x.no === n);
  const reviewed = useTable<{ number: number; title: string | null; translation: string; lessons: string | null; application: string | null; narrator: string | null; source: string | null; video_url: string | null; reviewed_by: string | null; reviewed_at: string | null }>(
    'hadith-reviewed',
    (sb) => sb.from('hadith_collection').select('*').eq('status', 'published').eq('collection', 'Hadis 40 Imam Nawawi')
  );
  const rv = reviewed.rows.find((r) => r.number === n);
  const h = base && rv
    ? {
        ...base,
        tema: rv.title || base.tema,
        terjemahan: rv.translation,
        pengajaran: rv.lessons ? rv.lessons.split('\n').map((x) => x.trim()).filter(Boolean) : base.pengajaran,
        aplikasi: rv.application || base.aplikasi,
        perawi: rv.narrator || base.perawi,
        sumber: rv.source || base.sumber
      }
    : base;
  const { p, markHadith, toggleFav, addXp, record } = useProgress();
  const [answered, setAnswered] = useState(false);
  useEffect(() => {
    if (h) markHadith(h.no);
    setAnswered(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);
  if (!h) return <p>Hadis tidak dijumpai.</p>;
  const fav = p.favorites.includes(h.no);
  const share = `📜 *Hadis 40 Imam Nawawi — No. ${h.no}: ${h.tema}*\n\n${h.terjemahan}\n\n(${h.sumber})\n\n— Surau Al-Mujahideen Digital\n${APP_URL()}`;
  return (
    <div>
      <PageHeader
        title={`Hadis ${h.no}`}
        subtitle={h.tema}
        back="/ilmu/hadis-40"
        right={
          <button onClick={() => toggleFav(h.no)} className="btn3d ghost sm" aria-pressed={fav} aria-label="Tanda kegemaran">
            <Heart size={20} className={fav ? 'text-pink-500' : ''} fill={fav ? 'currentColor' : 'none'} />
          </button>
        }
      />
      <Card>
        <Arabic size="text-2xl sm:text-[1.7rem]">{h.arab}</Arabic>
        <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />
        <p className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-200">Terjemahan</p>
        <p className="mt-1 leading-relaxed text-navy-700 dark:text-navy-50">{h.terjemahan}</p>
        <div className="mt-3 grid gap-1 text-sm">
          <p>
            <b>Perawi:</b> {h.perawi}
          </p>
          <p>
            <b>Sumber:</b> {h.sumber}
          </p>
        </div>
        {h.nota && <p className="mt-3 rounded-2xl bg-navy-50 p-3 text-sm dark:bg-navy-800">📝 {h.nota}</p>}
        <div className="mt-3">{rv ? <VerifiedBadge text={`Disemak surau${rv.reviewed_by ? ` · ${rv.reviewed_by}` : ''}${rv.reviewed_at ? ` · ${rv.reviewed_at}` : ''}`} /> : <ReviewBadge text="Terjemahan menunggu semakan" />}</div>
        <Sources items={[HADIS40_SUMBER_TEKS]} title="Sumber teks Arab" />
      </Card>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Card>
          <p className="mb-2 flex items-center gap-2 font-extrabold">
            <Lightbulb className="text-gold-500" /> Pengajaran utama
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-navy-600 dark:text-navy-50">
            {h.pengajaran.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <p className="mb-2 flex items-center gap-2 font-extrabold">
            <Sprout className="text-brand-500" /> Dalam kehidupan seharian
          </p>
          <p className="text-sm text-navy-600 dark:text-navy-50">{h.aplikasi}</p>
        </Card>
      </div>

      <Card className="mt-4">
        <p className="mb-2 text-sm font-bold text-navy-400">🧠 Kuiz kefahaman</p>
        <QuizMCQ
          id={`h40-${h.no}`}
          question={h.kuiz.soalan}
          options={h.kuiz.pilihan}
          answer={h.kuiz.jawapan}
          onAnswered={(ok) => {
            if (answered) return;
            setAnswered(true);
            if (ok) addXp(10);
            record(`hadis-${h.no}`, ok ? 100 : 0);
          }}
        />
      </Card>

      <div className="mt-4 flex flex-wrap gap-2">
        {rv?.video_url && safeUrl(rv.video_url) ? (
          <a href={safeUrl(rv.video_url)!} target="_blank" rel="noopener noreferrer" className="btn3d red sm">
            <Clapperboard size={16} /> Video syarah (disahkan)
          </a>
        ) : (
          <a href={ytSearch(`hadis 40 ${h.no} ${h.tema}`)} target="_blank" rel="noopener noreferrer" className="btn3d red sm">
            <Clapperboard size={16} /> Cari syarah video (Mufti WP)
          </a>
        )}
        <ShareRow text={share} title={`Hadis ${h.no}`} />
      </div>

      <div className="mt-6 flex justify-between gap-2">
        {h.no > 1 ? (
          <Link to={`/ilmu/hadis-40/${h.no - 1}`} className="btn3d ghost">
            <ChevronLeft /> {h.no - 1}
          </Link>
        ) : (
          <span />
        )}
        {h.no < HADIS40.length && (
          <Link to={`/ilmu/hadis-40/${h.no + 1}`} className="btn3d">
            Hadis {h.no + 1} <ChevronRight />
          </Link>
        )}
      </div>
    </div>
  );
}
