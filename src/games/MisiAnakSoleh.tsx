import { Link } from 'react-router-dom';
import { Award, Check, Star } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Icon } from '../components/Icon';
import { Mascot } from '../components/Illustrations';
import { MISI } from '../data/permainan';
import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { load, save } from '../services/cache';
import { todayKey, formatTarikh } from '../utils/date';
import { cx, vibrate } from '../utils/misc';

export default function MisiAnakSoleh() {
  const { p, toggleMission, addXp, record } = useProgress();
  const { settings } = useSettings();
  const today = todayKey();
  const done = p.missions[today] || [];
  const pct = Math.round((done.length / MISI.length) * 100);

  const tick = (id: string) => {
    const was = done.includes(id);
    toggleMission(id);
    if (!was) {
      // XP hanya sekali bagi setiap misi pada setiap hari
      const awarded = load<Record<string, string[]>>('misi-xp', {});
      const list = awarded[today] || [];
      if (!list.includes(id)) {
        addXp(10);
        save('misi-xp', { [today]: [...list, id] });
      }
      if (settings.haptics) vibrate(30);
      record('misi', Math.round(((done.length + 1) / MISI.length) * 100));
    }
  };

  return (
    <div>
      <PageHeader title="Misi Anak Soleh" subtitle={`Misi harian · ${formatTarikh(today, { hari: true })}`} icon={Star} c={['#86efac', '#15803d']} back="/permainan" />
      <div className="clay mb-4 flex items-center gap-4 bg-gradient-to-r from-emerald-50 to-gold-50 p-4! dark:from-navy-700 dark:to-brand-900">
        <div className="w-20 shrink-0 animate-float">
          <Mascot mood={pct === 100 ? 'wow' : 'happy'} />
        </div>
        <div className="flex-1">
          <p className="font-extrabold">{pct === 100 ? 'MasyaAllah! Semua misi selesai hari ini 🌟' : 'Jom lengkapkan misi kebaikan hari ini!'}</p>
          <div className="mt-2 h-3.5 overflow-hidden rounded-full bg-white dark:bg-navy-800">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-gold-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-navy-400">
            {done.length}/{MISI.length} misi · Jumlah misi selesai: {p.missionTotal}
          </p>
        </div>
      </div>
      <p className="mb-3 text-xs text-navy-400">Ibu bapa boleh membantu anak menanda misi yang telah dilakukan. Setiap misi memberi +10 XP sekali sehari.</p>
      <div className="grid gap-2.5">
        {MISI.map((m) => {
          const on = done.includes(m.id);
          return (
            <button key={m.id} onClick={() => tick(m.id)} className={cx('clay press flex items-center gap-3 p-4 text-left transition', on && 'bg-brand-50! dark:bg-brand-900/40!')} aria-pressed={on}>
              <span className="icon3d" style={{ width: 50, height: 50, ['--c1' as string]: on ? '#86efac' : '#e2e8f0', ['--c2' as string]: on ? '#15803d' : '#64748b' }}>
                <Icon name={m.icon} size={24} />
              </span>
              <span className="flex-1">
                <span className="block font-extrabold">{m.label}</span>
                <span className="block text-sm text-navy-400 dark:text-navy-200">{m.detail}</span>
              </span>
              <span className={cx('grid size-9 place-items-center rounded-full border-2 transition', on ? 'scale-110 border-brand-500 bg-brand-500 text-white' : 'border-navy-200')}>{on && <Check size={20} strokeWidth={3} />}</span>
            </button>
          );
        })}
      </div>
      <Link to="/pencapaian" className="btn3d gold mt-5 w-full">
        <Award size={18} /> Lencana & sijil penyertaan
      </Link>
      <p className="mt-3 text-center text-xs text-navy-400">Mata dan lencana hanya rekod pembelajaran, bukan ukuran pahala. Kebaikan sebenar dinilai oleh Allah SWT.</p>
    </div>
  );
}
