import { Link } from 'react-router-dom';
import { Gamepad2, Trophy, Video } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Mascot } from '../components/Illustrations';
import { useProgress } from '../hooks/useProgress';
import { DAILY_XP_CAP } from '../data/permainan';
import { todayKey } from '../utils/date';

export const GAMES = [
  { to: '/permainan/saf', no: 1, t: 'Jom Betulkan Saf', d: 'Seret atau ketik untuk menyusun saf', e: '🧍', c: ['#6ee7b7', '#145a46'] },
  { to: '/permainan/wuduk', no: 2, t: 'Susun Langkah Wuduk', d: 'Susun mengikut tertib', e: '💧', c: ['#7dd3fc', '#0284c7'] },
  { to: '/permainan/solat', no: 3, t: 'Susun Pergerakan Solat', d: 'Berdiri, rukuk, sujud…', e: '🕌', c: ['#fcd34d', '#b45309'] },
  { to: '/permainan/senario', no: 4, t: 'Apa Perlu Saya Buat?', d: 'Situasi sebenar di surau', e: '🤔', c: ['#c4b5fd', '#6d28d9'] },
  { to: '/permainan/padan', no: 5, t: 'Padankan Maksud Bacaan', d: 'Bacaan solat ↔ maksud', e: '🧩', c: ['#93c5fd', '#1d4ed8'] },
  { to: '/permainan/teka-hadis', no: 6, t: 'Teka Hadis', d: 'Situasi → pengajaran hadis', e: '📜', c: ['#fde68a', '#a16207'] },
  { to: '/permainan/kuiz', no: 7, t: 'Kuiz Islam Harian', d: '10 kategori, 3 tahap', e: '❓', c: ['#fca5a5', '#b91c1c'] },
  { to: '/permainan/detektif', no: 8, t: 'Detektif Kesilapan', d: 'Cari apa perlu dibetulkan', e: '🔍', c: ['#a5b4fc', '#3730a3'] },
  { to: '/permainan/memori', no: 9, t: 'Memori Islam', d: 'Kad terbalik 3D', e: '🃏', c: ['#f9a8d4', '#be185d'] },
  { to: '/permainan/misi', no: 10, t: 'Misi Anak Soleh', d: 'Misi harian & sijil', e: '🌟', c: ['#86efac', '#15803d'] },
  { to: '/permainan/sirah', no: 11, t: 'Jejak Sirah', d: 'Nabi-nabi, Rasulullah ﷺ & sahabat · 6 tahap', e: '🐪', c: ['#fde68a', '#b45309'] }
] as const;

export default function Permainan() {
  const { p, level, todayXp } = useProgress();
  const daily = p.dailyChallenge[todayKey()];
  return (
    <div>
      <PageHeader title="Permainan Islam" subtitle="Belajar sambil bermain · Junior · Intermediate · Advanced" icon={Gamepad2} c={['#c4b5fd', '#6d28d9']} back={false} />
      <Link to="/pencapaian" className="clay tilt mb-4 flex items-center gap-4 overflow-hidden bg-gradient-to-r from-brand-600 to-navy-700 p-4! text-white">
        <div className="w-16 shrink-0 animate-float">
          <Mascot />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-100">Tahap {level.index}</p>
          <p className="text-lg font-extrabold">{level.name}</p>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500" style={{ width: `${level.pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-brand-100">
            {p.xp} XP · {p.badges.length} lencana · hari ini {todayXp}/{DAILY_XP_CAP} XP
          </p>
        </div>
        <Trophy className="text-gold-300" size={30} />
      </Link>

      <Link to="/permainan/kuiz?harian=1" className="clay press mb-4 flex items-center gap-3 border-2 border-dashed border-gold-300 p-4!">
        <span className="text-4xl">🎯</span>
        <div className="flex-1">
          <p className="font-extrabold">Cabaran Harian</p>
          <p className="text-sm text-navy-400">{daily !== undefined ? `Selesai hari ini · skor ${daily}%` : '5 soalan pilihan hari ini · +bonus XP'}</p>
        </div>
        <span className="btn3d gold sm">{daily !== undefined ? 'Ulang' : 'Mula'}</span>
      </Link>

      <Link to="/permainan/video" className="clay tilt mb-5 flex items-center gap-4 overflow-hidden p-0!">
        <div className="relative w-28 shrink-0 self-stretch bg-navy-800 sm:w-36">
          <img src={`${import.meta.env.BASE_URL}videos/surau-tour-poster.jpg`} alt="" className="absolute inset-0 size-full object-cover opacity-80" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-12 place-items-center rounded-full bg-red-600 text-white shadow-lg">
              <Video size={22} />
            </span>
          </span>
        </div>
        <div className="py-4 pr-4">
          <p className="chip mb-1 bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200">BAHARU · Video sebenar surau</p>
          <p className="font-extrabold">Kuiz Video Interaktif</p>
          <p className="text-sm text-navy-400 dark:text-navy-200">Video berhenti, soalan muncul — jom kenali Surau Al-Mujahideen!</p>
        </div>
      </Link>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GAMES.map((g, i) => {
          const rec = p.records[g.to.split('/').pop()!];
          return (
            <Link key={g.to} to={g.to} className="clay tilt press flex flex-col items-center p-4 text-center animate-pop" style={{ animationDelay: `${i * 35}ms` }}>
              <span className="icon3d mb-2 text-3xl" style={{ width: 66, height: 66, ['--c1' as string]: g.c[0], ['--c2' as string]: g.c[1] }}>
                {g.e}
              </span>
              <span className="text-[11px] font-bold text-navy-300">GAME {g.no}</span>
              <span className="font-extrabold leading-tight">{g.t}</span>
              <span className="mt-0.5 text-xs text-navy-400 dark:text-navy-200">{g.d}</span>
              {rec && <span className="chip mt-2 bg-gold-100 text-gold-700 dark:bg-gold-700/30 dark:text-gold-100">🏅 Terbaik {rec.best}%</span>}
            </Link>
          );
        })}
      </div>
      <p className="mt-5 rounded-2xl bg-white/60 p-3 text-center text-xs text-navy-400 dark:bg-navy-800/60">
        Mata, lencana dan tahap hanya melambangkan pencapaian pembelajaran dalam aplikasi — <b>bukan ukuran pahala, keimanan atau penerimaan ibadah</b>. Tiada iklan, tiada pembelian, tiada papan pendahulu awam. XP harian dihadkan supaya anak-anak tidak bermain secara berlebihan.
      </p>
    </div>
  );
}
