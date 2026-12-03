import { useState } from 'react';
import { NavLink, Navigate, Route, Routes, Link } from 'react-router-dom';
import {
  Archive, BookOpenCheck, CalendarDays, Clapperboard, DatabaseZap, FileText, HandCoins, History, Home, Info, KeyRound, LayoutDashboard, ListChecks, LogOut, Megaphone, Menu,
  ScrollText, Settings, ShieldCheck, Sparkles, Users, Video, X
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../services/supabase';
import { useAuth } from '../hooks/useAuth';
import { LogoSurau } from '../components/Logos';
import { PageLoading } from '../layouts/AppLayout';
import { cx } from '../utils/misc';
import { Login, ResetPassword } from './Login';
import { Dashboard } from './Dashboard';
import { ResourceManager } from './ResourceManager';
import { ANNOUNCEMENTS, ARTICLES, DAILY_HADITH, DHIKR, DUA, EVENTS, HADITH_COLLECTION, QUIZ, SCENARIOS, SETTINGS, VIDEOS } from './resources';
import { ImamManager } from './ImamManager';
import { DonationEditor, MosqueEditor } from './SingleEditor';
import { VideoManager } from './VideoManager';
import { AuditLog } from './AuditLog';
import { Admins } from './Admins';

const NAV = [
  { to: '', l: 'Papan pemuka', i: LayoutDashboard },
  { to: 'pengumuman', l: 'Pengumuman', i: Megaphone },
  { to: 'jadual-imam', l: 'Jadual imam', i: Users },
  { to: 'kalendar', l: 'Kalendar aktiviti', i: CalendarDays },
  { to: 'hadis', l: 'Hadis pilihan', i: ScrollText },
  { to: 'semakan-hadis', l: 'Semakan Hadis 40', i: BookOpenCheck },
  { to: 'video', l: 'Video ilmu', i: Clapperboard },
  { to: 'artikel', l: 'Artikel fiqh', i: FileText },
  { to: 'video-interaktif', l: 'Video interaktif', i: Video },
  { to: 'kuiz', l: 'Soalan kuiz', i: ListChecks },
  { to: 'senario', l: 'Senario permainan', i: Sparkles },
  { to: 'zikir', l: 'Zikir tambahan', i: Sparkles },
  { to: 'doa', l: 'Doa tambahan', i: Sparkles },
  { to: 'infak', l: 'Infak & QR', i: HandCoins },
  { to: 'surau', l: 'Maklumat surau', i: Info },
  { to: 'tetapan', l: 'Tetapan', i: Settings },
  { to: 'audit', l: 'Rekod perubahan', i: History },
  { to: 'pentadbir', l: 'Pentadbir', i: ShieldCheck }
];

export default function AdminApp() {
  const { session, role, loading } = useAuth();
  if (!isSupabaseConfigured) return <NotConfigured />;
  if (loading) return <PageLoading />;
  return (
    <Routes>
      <Route path="reset" element={<ResetPassword />} />
      <Route path="*" element={!session ? <Login /> : !role ? <NoRole /> : <Shell />} />
    </Routes>
  );
}

function Shell() {
  const { session, role } = useAuth();
  const [open, setOpen] = useState(false);
  const side = (
    <nav className="flex flex-col gap-1" aria-label="Menu pentadbir">
      {NAV.filter((n) => n.to !== 'pentadbir' || role === 'superadmin').map((n) => (
        <NavLink
          key={n.to}
          to={`/admin${n.to ? '/' + n.to : ''}`}
          end={n.to === ''}
          onClick={() => setOpen(false)}
          className={({ isActive }) => cx('flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-bold', isActive ? 'bg-brand-600 text-white' : 'text-navy-500 hover:bg-brand-50 dark:text-navy-100 dark:hover:bg-navy-700')}
        >
          <n.i size={18} /> {n.l}
        </NavLink>
      ))}
    </nav>
  );
  return (
    <div className="min-h-dvh bg-ivory dark:bg-navy-900">
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-navy-100 bg-white/90 px-4 py-2.5 backdrop-blur safe-top dark:border-navy-700 dark:bg-navy-800/90">
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Buka menu">
          <Menu />
        </button>
        <div className="h-9 w-28 rounded-lg bg-white p-1">
          <LogoSurau />
        </div>
        <span className="chip bg-navy-700 text-white">
          <KeyRound size={13} /> Portal Pentadbir
        </span>
        <span className="ml-auto hidden text-xs text-navy-400 sm:block">
          {session?.user.email} · {role}
        </span>
        <Link to="/" className="btn3d ghost sm" title="Ke aplikasi awam">
          <Home size={16} />
        </Link>
        <button className="btn3d red sm" onClick={() => supabase?.auth.signOut()}>
          <LogOut size={16} /> <span className="hidden sm:inline">Log keluar</span>
        </button>
      </header>
      <div className="flex">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-navy-100 p-3 lg:block dark:border-navy-700">{side}</aside>
        {open && (
          <div className="fixed inset-0 z-50 bg-navy-900/50 lg:hidden" onClick={() => setOpen(false)}>
            <aside className="h-full w-72 overflow-y-auto bg-white p-3 dark:bg-navy-800" onClick={(e) => e.stopPropagation()}>
              <button className="mb-2 ml-auto block" onClick={() => setOpen(false)} aria-label="Tutup menu">
                <X />
              </button>
              {side}
            </aside>
          </div>
        )}
        <main className="min-w-0 flex-1 p-4 pb-20 sm:p-6">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="pengumuman" element={<ResourceManager cfg={ANNOUNCEMENTS} />} />
            <Route path="jadual-imam" element={<ImamManager />} />
            <Route path="kalendar" element={<ResourceManager cfg={EVENTS} />} />
            <Route path="hadis" element={<ResourceManager cfg={DAILY_HADITH} />} />
            <Route path="semakan-hadis" element={<ResourceManager cfg={HADITH_COLLECTION} />} />
            <Route path="video" element={<ResourceManager cfg={VIDEOS} />} />
            <Route path="artikel" element={<ResourceManager cfg={ARTICLES} />} />
            <Route path="video-interaktif" element={<VideoManager />} />
            <Route path="kuiz" element={<ResourceManager cfg={QUIZ} />} />
            <Route path="senario" element={<ResourceManager cfg={SCENARIOS} />} />
            <Route path="zikir" element={<ResourceManager cfg={DHIKR} />} />
            <Route path="doa" element={<ResourceManager cfg={DUA} />} />
            <Route path="infak" element={<DonationEditor />} />
            <Route path="surau" element={<MosqueEditor />} />
            <Route path="tetapan" element={<ResourceManager cfg={SETTINGS} />} />
            <Route path="audit" element={<AuditLog />} />
            <Route path="pentadbir" element={role === 'superadmin' ? <Admins /> : <Navigate to="/admin" />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function NoRole() {
  const { session, refreshRole } = useAuth();
  return (
    <Center>
      <ShieldCheck className="mx-auto text-gold-500" size={48} />
      <h1 className="mt-2 text-xl font-extrabold">Akaun belum diberi peranan pentadbir</h1>
      <p className="mt-1 text-sm text-navy-400">
        Anda log masuk sebagai <b>{session?.user.email}</b>. Minta superadmin surau memberikan peranan melalui Portal Pentadbir → Pentadbir.
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <button className="btn3d ghost sm" onClick={() => refreshRole()}>
          Semak semula
        </button>
        <button className="btn3d red sm" onClick={() => supabase?.auth.signOut()}>
          <LogOut size={16} /> Log keluar
        </button>
      </div>
    </Center>
  );
}

function NotConfigured() {
  return (
    <Center>
      <DatabaseZap className="mx-auto text-gold-500" size={48} />
      <h1 className="mt-2 text-xl font-extrabold">Pangkalan data belum disambungkan</h1>
      <p className="mt-2 text-left text-sm text-navy-500 dark:text-navy-100">
        Portal Pentadbir memerlukan Supabase. Ikut panduan dalam <b>README.md</b> (bahagian "Sediakan Supabase") untuk:
      </p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-left text-sm">
        <li>Mencipta projek Supabase percuma.</li>
        <li>Menjalankan fail SQL migration.</li>
        <li>
          Memasukkan <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> sebagai GitHub Secrets.
        </li>
        <li>Menjalankan semula deployment.</li>
      </ol>
      <Link to="/" className="btn3d mt-4">
        <Archive size={16} /> Kembali ke aplikasi
      </Link>
    </Center>
  );
}

export function Center({ children }: { children: React.ReactNode }) {
  return (
    <div className="pattern-bg grid min-h-dvh place-items-center bg-ivory p-4 dark:bg-navy-900">
      <div className="clay w-full max-w-md p-6 text-center">{children}</div>
    </div>
  );
}
