import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookAudio } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { QuizMCQ } from '../components/QuizMCQ';
import { AyahView } from '../components/Tajwid';
import { ProgressDots, ResultPanel, useFinish } from '../games/shared';
import { HUKUM_MAD, KUMPULAN, type ContohAyat, type HukumMad } from '../data/tajwid';

// Contoh yang mengandungi lebih daripada satu hukum mad far'i pada perkataan yang sama tidak dijadikan soalan
const ABAI = new Set(['tabii-harfi|19:1', 'lazim-harfi-muthaqqal|2:1', 'lazim-harfi-muthaqqal|26:1', 'lazim-kalimi-muthaqqal|1:7']);
const JUMLAH = 10;

interface Soalan {
  m: HukumMad;
  c: ContohAyat;
  options: string[];
}

function bina(): Soalan[] {
  const pool: { m: HukumMad; c: ContohAyat }[] = [];
  for (const m of HUKUM_MAD) for (const c of m.contoh) if (!ABAI.has(`${m.id}|${c.key}`)) pool.push({ m, c });
  const pick = [...pool].sort(() => Math.random() - 0.5);
  // utamakan kepelbagaian hukum
  const seen = new Set<string>();
  const chosen: typeof pool = [];
  for (const p of pick) if (!seen.has(p.m.id) && chosen.length < JUMLAH) (seen.add(p.m.id), chosen.push(p));
  for (const p of pick) if (chosen.length < JUMLAH && !chosen.includes(p)) chosen.push(p);
  return chosen.map(({ m, c }) => {
    // Mad asli tidak dijadikan pilihan salah kerana hampir setiap perkataan mengandungi mad asli
    const lain = HUKUM_MAD.filter((x) => x.id !== m.id && x.id !== 'asli').sort(() => Math.random() - 0.5).slice(0, 3);
    return { m, c, options: [m.nama, ...lain.map((x) => x.nama)] };
  });
}

export default function TajwidKuiz() {
  const [round, setRound] = useState(0);
  const qs = useMemo(() => bina(), [round]);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<(boolean | null)[]>([]);
  const [answered, setAnswered] = useState(false);
  const { finish, granted, reset } = useFinish('tajwid-mad');
  const done = i >= qs.length;
  const score = res.filter(Boolean).length;

  const restart = () => {
    setRound((r) => r + 1);
    setI(0);
    setRes([]);
    setAnswered(false);
    reset();
  };

  return (
    <div>
      <PageHeader title="Kuiz Hukum Mad" subtitle="Kenal pasti hukum mad pada perkataan yang disorot" icon={BookAudio} c={['#c4b5fd', '#6d28d9']} back="/ilmu/tajwid" />
      {!done ? (
        <>
          <ProgressDots total={qs.length} index={i} results={res} />
          <AyahView key={`${round}-${i}`} c={qs[i].c} id={`kuiz-${round}-${i}`} color="#6d28d9" showNota={false} />
          <div className="clay mt-3 p-4">
            <QuizMCQ
              key={`${round}-${i}`}
              id={`tajwid-${round}-${i}-${qs[i].c.key}`}
              question={`Soalan ${i + 1}: Apakah hukum mad pada perkataan yang disorot? (Andaikan bacaan berhenti di hujung ayat.)`}
              options={qs[i].options}
              answer={0}
              explanation={`${qs[i].m.nama} — ${qs[i].m.harakatLabel}. ${qs[i].c.nota || qs[i].m.ringkas}`}
              onAnswered={(ok) => {
                setRes((r) => {
                  const n = [...r];
                  n[i] = ok;
                  return n;
                });
                setAnswered(true);
              }}
              compact
            />
            {answered && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  className="btn3d"
                  onClick={() => {
                    const last = i + 1 >= qs.length;
                    if (last) {
                      const s = res.filter(Boolean).length;
                      finish((s / qs.length) * 100, s * 5);
                    }
                    setI(i + 1);
                    setAnswered(false);
                  }}
                >
                  {i + 1 >= qs.length ? 'Lihat keputusan' : 'Seterusnya'} <ArrowRight size={16} />
                </button>
                <Link to={`/ilmu/tajwid/${qs[i].m.id}`} className="btn3d ghost">
                  Ulang kaji {qs[i].m.nama}
                </Link>
              </div>
            )}
          </div>
        </>
      ) : (
        <ResultPanel pct={(score / qs.length) * 100} granted={granted} onRetry={restart} next={<Link to="/ilmu/tajwid" className="btn3d ghost">Kembali ke Tajwid</Link>}>
          <p className="mt-2 text-sm text-navy-500 dark:text-navy-100">
            {score} / {qs.length} betul
          </p>
          <div className="mt-3 grid gap-1.5 text-left text-sm">
            {qs.map((q, n) => (
              <Link key={n} to={`/ilmu/tajwid/${q.m.id}`} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-2 dark:bg-navy-800">
                <span>{res[n] ? '✅' : '❌'}</span>
                <span className="arabic text-lg" dir="rtl">
                  {q.c.words[q.c.hl]}
                </span>
                <span className="ml-auto text-xs font-bold" style={{ color: KUMPULAN[q.m.kumpulan].c[1] }}>
                  {q.m.nama}
                </span>
              </Link>
            ))}
          </div>
        </ResultPanel>
      )}
    </div>
  );
}
