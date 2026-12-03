import { useMemo, useState } from 'react';
import { ChevronRight, HelpCircle } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { Mascot } from '../components/Illustrations';
import { SENARIO, type Senario } from '../data/permainan';
import { useTable } from '../hooks/useTable';
import type { Level } from '../types';
import { shuffle } from '../utils/misc';
import { LevelPicker, levelRank, ProgressDots, ResultPanel, useFinish } from './shared';

export default function SenarioGame() {
  const [level, setLevel] = useState<Level>('junior');
  const [round, setRound] = useState(0);
  const db = useTable<{ id: string; level: Level | 'all'; situation: string; options: string[]; answer_index: number; explanation: string | null; source: string | null }>('game_scenarios', (sb) => sb.from('game_scenarios').select('*').eq('status', 'published').eq('game', 'senario'));
  const all: (Senario & { any?: boolean })[] = useMemo(
    () => [...SENARIO, ...db.rows.map((r) => ({ id: `db-${r.id}`, level: (r.level === 'all' ? 'junior' : r.level) as Level, any: r.level === 'all', situasi: r.situation, pilihan: r.options, jawapan: r.answer_index, huraian: r.explanation || '', sumber: r.source || 'Pihak surau' }))],
    [db.rows]
  );
  const list = useMemo(() => shuffle(all.filter((s) => s.any || levelRank(s.level) <= levelRank(level))).slice(0, 8), [all, level, round]);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | null)[]>([]);
  const { finish, granted, reset } = useFinish('senario');
  const done = i >= list.length;
  const restart = () => {
    setI(0);
    setRes([]);
    setRound((r) => r + 1);
    reset();
  };
  const s = list[i];
  return (
    <div>
      <PageHeader title="Apa Perlu Saya Buat?" subtitle="Belajar melalui situasi sebenar" icon={HelpCircle} c={['#c4b5fd', '#6d28d9']} back="/permainan" />
      <LevelPicker value={level} onChange={(l) => { setLevel(l); setI(0); setRes([]); reset(); }} />
      {done ? (
        <ResultPanel pct={(res.filter(Boolean).length / list.length) * 100} granted={granted} onRetry={restart} />
      ) : (
        <>
          <ProgressDots total={list.length} index={i} results={res} />
          <Card key={s.id}>
            <div className="mb-3 flex items-start gap-3">
              <div className="w-14 shrink-0">
                <Mascot mood="think" />
              </div>
              <p className="rounded-2xl rounded-tl-none bg-violet-50 p-3 text-sm font-semibold text-violet-800 dark:bg-violet-900/30 dark:text-violet-100">Situasi {i + 1}: bayangkan anda berada di surau…</p>
            </div>
            <QuizMCQ
              id={s.id}
              question={s.situasi}
              options={s.pilihan}
              answer={s.jawapan}
              explanation={s.huraian}
              source={s.sumber}
              onAnswered={(ok) => setRes((r) => { const n = [...r]; n[i] = ok; return n; })}
            />
            {res[i] !== undefined && res[i] !== null && (
              <button
                className="btn3d mt-4 w-full"
                onClick={() => {
                  if (i + 1 >= list.length) {
                    const pct = (res.filter(Boolean).length / list.length) * 100;
                    finish(pct, res.filter(Boolean).length * 10);
                  }
                  setI(i + 1);
                }}
              >
                {i + 1 < list.length ? 'Situasi seterusnya' : 'Lihat keputusan'} <ChevronRight />
              </button>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
