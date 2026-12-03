import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { BADGES } from '../data/permainan';
import { useProgress } from '../hooks/useProgress';
import { Modal } from './ui';

type ToastKind = 'ok' | 'info' | 'warn';
const C = createContext<(msg: string, kind?: ToastKind) => void>(() => {});
export const useToast = () => useContext(C);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; msg: string; kind: ToastKind }[]>([]);
  const push = useCallback((msg: string, kind: ToastKind = 'ok') => {
    const id = Date.now() + Math.random();
    setItems((x) => [...x.slice(-2), { id, msg, kind }]);
    setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 3200);
  }, []);
  return (
    <C.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[80] flex flex-col items-center gap-2 px-3 safe-top" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="clay pointer-events-auto flex max-w-md items-center gap-2 px-4 py-3 text-sm font-semibold animate-pop">
            {t.kind === 'ok' ? <CheckCircle2 className="text-brand-500" size={20} /> : t.kind === 'warn' ? <TriangleAlert className="text-gold-600" size={20} /> : <Info className="text-navy-400" size={20} />}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </C.Provider>
  );
}

const COLORS = ['#d4af37', '#145a46', '#34d399', '#f472b6', '#60a5fa', '#fbbf24'];
export function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      <style>{`@keyframes cf{0%{transform:translateY(-10vh) rotate(0)}100%{transform:translateY(110vh) rotate(720deg)}}`}</style>
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: `${(i * 37) % 100}%`,
            top: 0,
            width: 8 + (i % 3) * 3,
            height: 12 + (i % 4) * 2,
            background: COLORS[i % COLORS.length],
            borderRadius: i % 2 ? 3 : 999,
            animation: `cf ${1.6 + (i % 5) * 0.35}s ${(i % 7) * 0.08}s ease-in forwards`
          }}
        />
      ))}
    </div>
  );
}

export function BadgePopup() {
  const { newBadge, clearNewBadge } = useProgress();
  const b = BADGES.find((x) => x.id === newBadge);
  return (
    <>
      <Confetti show={!!b} />
      <Modal open={!!b} onClose={clearNewBadge} title="Lencana baharu!">
        {b && (
          <div className="flex flex-col items-center text-center">
            <span className="icon3d mb-3 animate-pop text-5xl" style={{ width: 110, height: 110, ['--c1' as string]: b.warna[0], ['--c2' as string]: b.warna[1] }}>
              {b.icon}
            </span>
            <p className="text-xl font-extrabold">{b.nama}</p>
            <p className="mt-1 text-sm text-navy-400 dark:text-navy-200">{b.syarat}</p>
            <p className="mt-3 rounded-2xl bg-ivory p-3 text-xs text-navy-400 dark:bg-navy-800 dark:text-navy-200">Lencana hanya melambangkan pencapaian pembelajaran dalam aplikasi — bukan ukuran pahala atau keimanan.</p>
            <button className="btn3d mt-4 w-full" onClick={clearNewBadge}>
              Alhamdulillah!
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
