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
import { Pendaftar } from './Pendaftar';
import { PendingApproval } from './Login';

// staff = boleh dilihat oleh pendaftar; selebihnya admin & superadmin sahaja
const NAV = [
  { to: '', l: 'Papan pemuka', i: LayoutDashboard, staff: true },
  { to: 'pengumuman', l: 'Pengumuman', i: Megaphone, staff: true },
  { to: 'jadual-imam', l: 'Jadual imam', i: Users, staff: true },
  { to: 'kalendar', l: 'Kalendar aktiviti', i: CalendarDays, staff: true },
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
  { to: 'pendaftar', l: 'Pendaftar & kelulusan', i: ShieldCheck }
] as { to: string; l: string; i: typeof Megaphone; staff?: boolean }[];
const STAFF_PATHS = NAV.filter((n) => n.staff).map((n) => n.to);

export default function AdminApp() {
  const { session, role, loading } = useAuth();
  // pengguna masuk melalui butang Login Pendaftar → kekalkan portal jika halaman dimuat semula
  try {
    sessionStorage.setItem('sam:portal', '1');
  } catch {
    /* abaikan */
  }
  if (!isSupabaseConfigured) return <NotConfigured />;
  if (loading) return <PageLoading />;
  return (
    <Routes>
      <Route path="reset" element={<ResetPassword />} />
      <Route path="*" element={!session ? <Login /> : !role ? <PendingApproval /> : <Shell />} />
    </Routes>
  );
}

function Shell() {
  const { session, role } = useAuth();
  const [open, setOpen] = useState(false);
  const side = (
    <nav className="flex flex-col gap-1" aria-label="Menu pentadbir">
      {NAV.filter((n) => role !== 'pendaftar' || n.staff).map((n) => (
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
          <KeyRound size={13} /> Portal Pendaftar
        </span>
        <span className="ml-auto hidden text-xs text-navy-400 sm:block">
          {session?.user.email} · {role === 'pendaftar' ? 'Pendaftar' : role === 'admin' ? 'Pentadbir' : 'Superadmin'}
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
            <Route path="hadis" element={<AdminOnly><ResourceManager cfg={DAILY_HADITH} /></AdminOnly>} />
            <Route path="semakan-hadis" element={<AdminOnly><ResourceManager cfg={HADITH_COLLECTION} /></AdminOnly>} />
            <Route path="video" element={<AdminOnly><ResourceManager cfg={VIDEOS} /></AdminOnly>} />
            <Route path="artikel" element={<AdminOnly><ResourceManager cfg={ARTICLES} /></AdminOnly>} />
            <Route path="video-interaktif" element={<AdminOnly><VideoManager /></AdminOnly>} />
            <Route path="kuiz" element={<AdminOnly><ResourceManager cfg={QUIZ} /></AdminOnly>} />
            <Route path="senario" element={<AdminOnly><ResourceManager cfg={SCENARIOS} /></AdminOnly>} />
            <Route path="zikir" element={<AdminOnly><ResourceManager cfg={DHIKR} /></AdminOnly>} />
            <Route path="doa" element={<AdminOnly><ResourceManager cfg={DUA} /></AdminOnly>} />
            <Route path="infak" element={<AdminOnly><DonationEditor /></AdminOnly>} />
            <Route path="surau" element={<AdminOnly><MosqueEditor /></AdminOnly>} />
            <Route path="tetapan" element={<AdminOnly><ResourceManager cfg={SETTINGS} /></AdminOnly>} />
            <Route path="audit" element={<AdminOnly><AuditLog /></AdminOnly>} />
            <Route path="pendaftar" element={<AdminOnly><Pendaftar /></AdminOnly>} />
            <Route path="pentadbir" element={<Navigate to="/admin/pendaftar" replace />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function AdminOnly({ children }: { children: React.ReactNode }) {
  const { role } = useAuth();
  return role === 'admin' || role === 'superadmin' ? <>{children}</> : <Navigate to="/admin" replace />;
}
void STAFF_PATHS;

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
