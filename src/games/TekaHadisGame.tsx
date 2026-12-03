import { useMemo, useState } from 'react';
import { ChevronRight, ScrollText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, PageHeader } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { HADIS40 } from '../data/hadis40';
import type { Level } from '../types';
import { shuffle } from '../utils/misc';
import { LevelPicker, ProgressDots, ResultPanel, useFinish } from './shared';

const POOL: Record<Level, number[]> = {
  junior: [1, 3, 13, 15, 16, 23, 25, 26],
  intermediate: [1, 3, 7, 9, 11, 12, 13, 15, 16, 18, 21, 23, 25, 26, 29, 34, 35, 36],
  advanced: HADIS40.map((h) => h.no)
};

export default function TekaHadisGame() {
  const [level, setLevel] = useState<Level>('junior');
  const [round, setRound] = useState(0);
  const qs = useMemo(() => {
    const pool = POOL[level].map((n) => HADIS40.find((h) => h.no === n)!);
    return shuffle(pool)
      .slice(0, 6)
      .map((h) => {
        const others = shuffle(HADIS40.filter((x) => x.no !== h.no)).slice(0, 3);
        return { h, options: [h.tema, ...others.map((o) => o.tema)] };
      });
  }, [level, round]);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | null)[]>([]);
  const { finish, granted, reset } = useFinish('teka-hadis');
  const restart = () => {
    setI(0);
    setRes([]);
    setRound((r) => r + 1);
    reset();
  };
  const q = qs[i];
  return (
    <div>
      <PageHeader title="Teka Hadis" subtitle="Hadis manakah yang mengajar situasi ini?" icon={ScrollText} c={['#fde68a', '#a16207']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); setI(0); setRes([]); reset(); }} />
      {i >= qs.length ? (
        <ResultPanel pct={(res.filter(Boolean).length / qs.length) * 100} granted={granted} onRetry={restart} />
      ) : (
        <>
          <ProgressDots total={qs.length} index={i} results={res} />
          <Card key={`${round}-${i}`}>
            <p className="mb-2 rounded-2xl bg-gold-50 p-3 text-sm font-semibold text-gold-700 dark:bg-gold-700/20 dark:text-gold-100">🎬 Situasi: {q.h.aplikasi}</p>
            <QuizMCQ
              id={`teka-${q.h.no}-${round}`}
              question="Pengajaran hadis manakah yang paling sesuai dengan situasi ini?"
              options={q.options}
              answer={0}
              explanation={`Hadis ${q.h.no}: ${q.h.pengajaran[0]}`}
              source={q.h.sumber}
              onAnswered={(ok) => setRes((r) => { const n = [...r]; n[i] = ok; return n; })}
            />
            {res[i] != null && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to={`/ilmu/hadis-40/${q.h.no}`} className="btn3d ghost sm">
                  Baca Hadis {q.h.no}
                </Link>
                <button
                  className="btn3d sm flex-1"
                  onClick={() => {
                    if (i + 1 >= qs.length) {
                      const pct = (res.filter(Boolean).length / qs.length) * 100;
                      finish(pct, res.filter(Boolean).length * 10, pct >= 80 && 'sahabat-hadis');
                    }
                    setI(i + 1);
                  }}
                >
                  {i + 1 < qs.length ? 'Seterusnya' : 'Keputusan'} <ChevronRight size={18} />
                </button>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
