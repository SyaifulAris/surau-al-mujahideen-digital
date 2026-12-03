import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronRight, HelpCircle, Target } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { KATEGORI_KUIZ, KUIZ } from '../data/kuiz';
import { useTable } from '../hooks/useTable';
import { useProgress } from '../hooks/useProgress';
import { qPublished } from '../services/content';
import type { Level, QuizQuestion } from '../types';
import { cx, hashStr, seededShuffle, shuffle } from '../utils/misc';
import { todayKey } from '../utils/date';
import { LevelPicker, levelRank, ProgressDots, ResultPanel, useFinish } from './shared';

interface DbQ {
  id: string;
  category: string;
  level: Level | 'all';
  question: string;
  options: string[];
  answer_index: number;
  explanation: string | null;
  source: string | null;
}

export default function KuizHarian() {
  const [sp] = useSearchParams();
  const daily = sp.get('harian') === '1';
  const [level, setLevel] = useState<Level>('junior');
  const [cat, setCat] = useState<string>('Campur');
  const [round, setRound] = useState(0);
  const db = useTable<DbQ>('quiz_questions', qPublished('quiz_questions', 'created_at', false, 300));
  const { setDaily } = useProgress();

  const bank: QuizQuestion[] = useMemo(
    () => [
      ...KUIZ,
      ...db.rows.map((r) => ({ id: `db-${r.id}`, category: r.category, level: r.level, question: r.question, options: r.options, answer: r.answer_index, explanation: r.explanation || '', source: r.source || undefined }))
    ],
    [db.rows]
  );

  const qs = useMemo(() => {
    if (daily) return seededShuffle(bank, hashStr(todayKey())).slice(0, 5);
    const pool = bank.filter((q) => (cat === 'Campur' || q.category === cat) && (q.level === 'all' || levelRank(q.level) <= levelRank(level)));
    return shuffle(pool).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daily, bank, cat, level, round]);

  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | null)[]>([]);
  const { finish, granted, reset } = useFinish('kuiz');
  const restart = () => {
    setI(0);
    setRes([]);
    setRound((r) => r + 1);
    reset();
  };
  const q = qs[i];
  const pct = (res.filter(Boolean).length / Math.max(1, qs.length)) * 100;

  return (
    <div>
      <PageHeader title={daily ? 'Cabaran Harian' : 'Kuiz Islam Harian'} subtitle={daily ? '5 soalan pilihan hari ini — sama untuk semua' : 'Pilih kategori dan tahap'} icon={daily ? Target : HelpCircle} c={['#fca5a5', '#b91c1c']} back="/permainan" />
      {!daily && (
        <>
          <LevelPicker value={level} onChange={(l) => { setLevel(l); restart(); }} />
          <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
            {['Campur', ...KATEGORI_KUIZ].map((k) => (
              <button key={k} onClick={() => { setCat(k); restart(); }} className={cx('btn3d sm shrink-0', cat !== k && 'ghost')}>
                {k}
              </button>
            ))}
          </div>
        </>
      )}
      {!qs.length ? (
        <p className="clay p-4 text-center">Tiada soalan untuk pilihan ini.</p>
      ) : i >= qs.length ? (
        <ResultPanel pct={pct} granted={granted} onRetry={restart}>
          {daily && <p className="mt-1 text-sm text-navy-400">Kembali esok untuk cabaran baharu, insya-Allah!</p>}
        </ResultPanel>
      ) : (
        <>
          <ProgressDots total={qs.length} index={i} results={res} />
          <Card key={`${round}-${q.id}`}>
            <span className="chip mb-2 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200">{q.category}</span>
            <QuizMCQ id={q.id} question={q.question} options={q.options} answer={q.answer} explanation={q.explanation} source={q.source} onAnswered={(ok) => setRes((r) => { const n = [...r]; n[i] = ok; return n; })} />
            {res[i] != null && (
              <button
                className="btn3d mt-4 w-full"
                onClick={() => {
                  if (i + 1 >= qs.length) {
                    const right = res.filter(Boolean).length;
                    const p = (right / qs.length) * 100;
                    finish(p, right * 10 + (daily ? 20 : 0));
                    if (daily) setDaily(Math.round(p));
                  }
                  setI(i + 1);
                }}
              >
                {i + 1 < qs.length ? 'Soalan seterusnya' : 'Lihat keputusan'} <ChevronRight />
              </button>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
