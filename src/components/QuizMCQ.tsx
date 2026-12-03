import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cx, hashStr, shuffleOptions } from '../utils/misc';

interface Props {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
  source?: string;
  onAnswered?: (correct: boolean) => void;
  compact?: boolean;
}

/** Soalan aneka pilihan dengan maklum balas, penerangan dan sumber */
export function QuizMCQ({ id, question, options, answer, explanation, source, onAnswered, compact }: Props) {
  const shuffled = useMemo(() => shuffleOptions(options, answer, hashStr(id + question)), [id, question, options, answer]);
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const correct = picked === shuffled.answer;
  return (
    <div>
      <p className={cx('font-bold text-navy-700 dark:text-white', compact ? 'text-base' : 'text-lg')}>{question}</p>
      <div className="mt-3 grid gap-2.5">
        {shuffled.options.map((o, i) => {
          const isAns = i === shuffled.answer;
          const isPick = i === picked;
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => {
                setPicked(i);
                onAnswered?.(i === shuffled.answer);
              }}
              className={cx(
                'press flex min-h-13 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-semibold transition',
                !done && 'border-navy-100 bg-white hover:border-brand-300 dark:border-navy-600 dark:bg-navy-800',
                done && isAns && 'border-brand-400 bg-brand-50 text-brand-800 dark:bg-brand-800/40 dark:text-brand-100',
                done && isPick && !isAns && 'border-red-300 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200',
                done && !isAns && !isPick && 'border-transparent bg-navy-50 opacity-60 dark:bg-navy-800'
              )}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-navy-50 text-sm font-extrabold text-navy-500 dark:bg-navy-700 dark:text-navy-100">{String.fromCharCode(65 + i)}</span>
              <span className="flex-1">{o}</span>
              {done && isAns && <CheckCircle2 className="text-brand-500" />}
              {done && isPick && !isAns && <XCircle className="text-red-500" />}
            </button>
          );
        })}
      </div>
      {done && (
        <div className={cx('mt-3 rounded-2xl p-3.5 text-sm animate-fade-up', correct ? 'bg-brand-50 dark:bg-brand-900/40' : 'bg-gold-50 dark:bg-gold-700/20')}>
          <p className="font-extrabold">{correct ? '🎉 Betul! MasyaAllah.' : '💡 Belum tepat — jom belajar:'}</p>
          {explanation && <p className="mt-1 text-navy-600 dark:text-navy-100">{explanation}</p>}
          {source && <p className="mt-1.5 text-xs font-semibold text-navy-400 dark:text-navy-200">Sumber: {source}</p>}
        </div>
      )}
    </div>
  );
}
