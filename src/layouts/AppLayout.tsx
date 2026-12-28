import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { CalendarHeart, Compass, BookOpen, Ellipsis, Gamepad2, House, Landmark, Lock, Settings, Smartphone, HandCoins, MessageSquareText, ScrollText, Sparkles } from 'lucide-react';
import { cx } from '../utils/misc';
import { LogoSurau } from '../components/Logos';
import { BadgePopup } from '../components/Feedback';
import { useProgress } from '../hooks/useProgress';

const NAV = [
  { to: '/', label: 'Utama', icon: House, end: true },
  { to: '/ilmu', label: 'Ilmu', icon: BookOpen },
  { to: '/permainan', label: 'Permainan', icon: Gamepad2 },
  { to: '/surau', label: 'Surau', icon: Landmark },
  { to: '/lagi', label: 'Lagi', icon: Ellipsis }
];

const EXTRA = [
  { to: '/kiblat', label: 'Arah Kiblat', icon: Compass },
  { to: '/tarikh-penting', label: 'Tarikh Penting Islam', icon: CalendarHeart },
  { to: '/ilmu/hadis-40', label: 'Hadis 40', icon: ScrollText },
  { to: '/ilmu/zikir-doa', label: 'Zikir & Doa', icon: Sparkles },
  { to: '/infak', label: 'Jom Infak', icon: HandCoins },
  { to: '/aduan', label: 'Aduan & Cadangan', icon: MessageSquareText },
  { to: '/tetapan', label: 'Tetapan', icon: Settings },
  { to: '/pasang', label: 'Pasang Aplikasi', icon: Smartphone },
  { to: '/admin', label: 'Login Pendaftar', icon: Lock }
];

export function AppLayout() {
  const loc = useLocation();
  const { level, p } = useProgress();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [loc.pathname]);

  return (
    <div className="pattern-bg min-h-dvh">
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-navy-100/60 bg-white/85 px-4 py-5 backdrop-blur-xl lg:flex dark:border-navy-700 dark:bg-navy-800/90">
        <NavLink to="/" className="mb-6 block rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
          <LogoSurau />
        </NavLink>
        <nav className="flex flex-col gap-1.5" aria-label="Navigasi utama">
          {NAV.slice(0, 4).map((n) => (
            <SideLink key={n.to} {...n} />
          ))}
          <div className="my-3 h-px bg-navy-100 dark:bg-navy-600" />
          {EXTRA.map((n) => (
            <SideLink key={n.to} {...n} />
          ))}
        </nav>
        <div className="clay-inset mt-auto p-3">
          <p className="text-xs font-bold text-navy-400 dark:text-navy-200">Tahap pembelajaran</p>
          <p className="font-extrabold text-brand-600 dark:text-brand-200">
            Lv {level.index} · {level.name}
          </p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white dark:bg-navy-700">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-gold-400" style={{ width: `${level.pct}%` }} />
          </div>
          <p className="mt-1 text-[11px] text-navy-400 dark:text-navy-200">{p.xp} XP · bukan ukuran pahala</p>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-3xl px-4 pb-32 pt-4 sm:px-6 lg:ml-72 lg:w-auto lg:max-w-4xl lg:pb-12 xl:max-w-5xl lg:pt-8 safe-top">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
        <footer className="mt-12 text-center text-xs text-navy-300 dark:text-navy-300">
          <p className="font-semibold">Surau Al-Mujahideen · Residensi Desa Satumas, Kuala Lumpur</p>
          <p className="mt-0.5 italic">Mengimarahkan Surau, Menyuburkan Ilmu, Membina Ummah.</p>
        </footer>
      </main>

      {/* Navigasi bawah (telefon) */}
      <nav className="fixed inset-x-0 bottom-0 z-50 px-3 safe-bottom lg:hidden" aria-label="Navigasi utama">
        <div className="clay mx-auto flex max-w-md items-stretch justify-between rounded-[1.6rem]! px-1.5 py-1.5">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                cx('press flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-bold transition', isActive ? 'bg-brand-600 text-white shadow-[0_4px_0_#0c382c]' : 'text-navy-400 dark:text-navy-200')
              }
            >
              <n.icon size={22} strokeWidth={2.3} />
              {n.label}
            </NavLink>
          ))}
        </div>
      </nav>
      <BadgePopup />
    </div>
  );
}

function SideLink({ to, label, icon: I, end }: { to: string; label: string; icon: typeof House; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cx('flex items-center gap-3 rounded-2xl px-3.5 py-2.5 font-bold transition', isActive ? 'bg-brand-600 text-white shadow-[0_4px_0_#0c382c]' : 'text-navy-500 hover:bg-brand-50 dark:text-navy-100 dark:hover:bg-navy-700')
      }
    >
      <I size={20} /> {label}
    </NavLink>
  );
}

export function PageLoading() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="flex flex-col items-center gap-3">
        <span className="size-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        <span className="text-sm font-semibold text-navy-400">Memuatkan…</span>
      </div>
    </div>
  );
}
