import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, Clapperboard, Gamepad2, HandCoins, Info, Landmark, Megaphone, MessageSquareText, ScrollText, Sparkles, Users, BookMarked, Scale, MapPin } from 'lucide-react';
import { LogoPair } from '../components/Logos';
import { MosqueHero } from '../components/Illustrations';
import { PrayerCard } from '../components/PrayerCard';
import { KadPintasIslam } from '../components/HomeWidgets';
import { HadithOfDay } from '../components/HadithOfDay';
import { AnnouncementCard } from '../components/AnnouncementCard';
import { DataStatus } from '../components/DataStatus';
import { EmptyState, PendaftarBanner, PendaftarButton, SectionTitle } from '../components/ui';
import { useTable } from '../hooks/useTable';
import { usePrayerData } from '../hooks/usePrayerTimes';
import { useNow } from '../hooks/useNow';
import { qAnnouncements, qImamToday } from '../services/content';
import { dayOf } from '../services/prayerTimes';
import type { Announcement, ImamSchedule } from '../types';
import { dateKey, formatHijri, formatTarikh, HARI, hijriAnggaran, klParts } from '../utils/date';
import { isSupabaseConfigured } from '../services/supabase';

const MENU = [
  { to: '/ilmu/panduan-solat', label: 'Panduan Solat', icon: Landmark, c: ['#6ee7b7', '#145a46'] },
  { to: '/ilmu/fiqh', label: 'Fiqh Harian', icon: Scale, c: ['#a5b4fc', '#4338ca'] },
  { to: '/ilmu/bacaan-solat', label: 'Maksud Bacaan', icon: BookMarked, c: ['#7dd3fc', '#0369a1'] },
  { to: '/ilmu/hadis-40', label: 'Hadis 40', icon: ScrollText, c: ['#fde68a', '#b45309'] },
  { to: '/ilmu/zikir-doa', label: 'Zikir & Doa', icon: Sparkles, c: ['#f9a8d4', '#be185d'] },
  { to: '/ilmu/fiqh#video', label: 'Video Ilmu', icon: Clapperboard, c: ['#fca5a5', '#b91c1c'] },
  { to: '/permainan', label: 'Permainan', icon: Gamepad2, c: ['#c4b5fd', '#6d28d9'] },
  { to: '/surau/jadual-imam', label: 'Jadual Imam', icon: Users, c: ['#86efac', '#15803d'] },
  { to: '/surau/kalendar', label: 'Kalendar', icon: CalendarDays, c: ['#fdba74', '#c2410c'] },
  { to: '/infak', label: 'Jom Infak', icon: HandCoins, c: ['#fcd34d', '#a16207'] },
  { to: '/aduan', label: 'Aduan', icon: MessageSquareText, c: ['#93c5fd', '#1d4ed8'] },
  { to: '/surau/tentang', label: 'Tentang', icon: Info, c: ['#cbd5e1', '#334155'] }
] as const;

const SOLAT_LABEL: Record<string, string> = { subuh: 'Subuh', zohor: 'Zohor', asar: 'Asar', maghrib: 'Maghrib', isyak: 'Isyak', jumaat: 'Jumaat' };

export default function Home() {
  const now = useNow(30000);
  const p = klParts(now);
  const key = dateKey(p);
  const { data } = usePrayerData();
  const jakimHijri = dayOf(data, key)?.hijri;
  const hijri = jakimHijri ? formatHijri(jakimHijri) : (() => {
    const a = hijriAnggaran(now);
    return a ? `${formatHijri(a)} (anggaran)` : '';
  })();

  const ann = useTable<Announcement>('ann-home', qAnnouncements(5), { realtime: ['announcements'] });
  const imam = useTable<ImamSchedule>(`imam-${key}`, qImamToday(), { realtime: ['imam_schedules'] });
  const greet = p.hh < 12 ? 'Selamat pagi' : p.hh < 15 ? 'Selamat tengah hari' : p.hh < 19 ? 'Selamat petang' : 'Selamat malam';

  return (
    <div className="space-y-5">
      {/* A. Header */}
      <section className="clay relative overflow-hidden p-0! animate-fade-up">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-gold-50 dark:from-navy-700 dark:via-navy-700 dark:to-brand-900" />
        <div className="absolute right-3 top-3 z-10">
          <PendaftarButton compact />
        </div>
        <div className="relative grid gap-3 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <LogoPair compact />
            <p lang="ar" dir="rtl" className="arabic mt-3 text-right text-3xl text-brand-700 sm:text-left dark:text-gold-200">
              السَّلَامُ عَلَيْكُمْ
            </p>
            <p className="text-lg font-extrabold text-navy-700 dark:text-white">Assalamualaikum! {greet} 👋</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight text-brand-700 sm:text-3xl dark:text-brand-100">Surau Al-Mujahideen</h1>
            <p className="flex items-center gap-1 text-sm font-semibold text-navy-400 dark:text-navy-200">
              <MapPin size={15} /> Residensi Desa Satumas, Kuala Lumpur
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="chip bg-white text-navy-600 shadow-sm dark:bg-navy-800 dark:text-white">📅 {HARI[p.dow]}, {formatTarikh(key)}</span>
              {hijri && <span className="chip bg-gold-100 text-gold-700 shadow-sm dark:bg-gold-700/30 dark:text-gold-100">🌙 {hijri}</span>}
            </div>
            {!jakimHijri && hijri && <p className="mt-1 text-[11px] text-navy-400">Tarikh Hijrah anggaran (kalendar Umm al-Qura) kerana takwim JAKIM belum dimuatkan.</p>}
          </div>
          <div className="mx-auto w-56 sm:w-64 animate-float">
            <MosqueHero night={p.hh >= 19 || p.hh < 6} />
          </div>
        </div>
      </section>

      {/* B. Waktu solat */}
      <PrayerCard />

      {/* B2. Tarikh penting Islam & arah kiblat */}
      <KadPintasIslam />

      {/* F. Menu pintas */}
      <section aria-label="Menu pintas">
        <div className="grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6">
          {MENU.map((m, i) => (
            <Link key={m.to} to={m.to} className="press group flex flex-col items-center gap-1.5 text-center animate-pop" style={{ animationDelay: `${i * 30}ms` }}>
              <span className="icon3d tilt transition group-hover:-translate-y-1" style={{ width: 62, height: 62, ['--c1' as string]: m.c[0], ['--c2' as string]: m.c[1] }}>
                <m.icon size={28} strokeWidth={2.3} />
              </span>
              <span className="text-[11.5px] font-bold leading-tight text-navy-600 dark:text-navy-100">{m.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* D. Pengumuman */}
      <SectionTitle to="/surau/pengumuman">📢 Pengumuman Surau</SectionTitle>
      {ann.rows.length ? (
        <div className="grid gap-3">
          {ann.rows.slice(0, 3).map((a) => (
            <Link key={a.id} to="/surau/pengumuman" className="block">
              <AnnouncementCard a={a} />
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Megaphone}
          title="Tiada pengumuman buat masa ini"
          text={isSupabaseConfigured ? 'Pengumuman terkini daripada pihak surau akan dipaparkan di sini.' : 'Pengumuman akan dipaparkan selepas pangkalan data surau (Supabase) disambungkan oleh pentadbir.'}
        />
      )}
      <DataStatus status={ann.status} updatedAt={ann.updatedAt} onRetry={ann.reload} />

      {/* E. Imam bertugas */}
      <SectionTitle to="/surau/jadual-imam" more="Jadual penuh">
        🕌 Imam Bertugas Hari Ini
      </SectionTitle>
      {imam.rows.length ? (
        <div className="clay grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-3">
          {['subuh', 'zohor', 'jumaat', 'asar', 'maghrib', 'isyak']
            .map((k) => imam.rows.find((r) => r.prayer === k))
            .filter(Boolean)
            .map((r) => (
              <div key={r!.id} className="clay-inset p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-200">{SOLAT_LABEL[r!.prayer]}</p>
                <p className="font-extrabold text-navy-700 dark:text-white">{r!.imam_profiles?.name || r!.imam_name || '—'}</p>
                {r!.note && <p className="text-xs text-gold-700 dark:text-gold-200">{r!.note}</p>}
              </div>
            ))}
        </div>
      ) : (
        <EmptyState icon={Users} title="Jadual imam hari ini belum diterbitkan" text="Wakil surau mengemas kini jadual melalui Login Pendaftar." />
      )}
      <DataStatus status={imam.status} updatedAt={imam.updatedAt} onRetry={imam.reload} />

      {/* C. Hadis */}
      <SectionTitle to="/ilmu/hadis-40" more="Hadis 40">
        📜 Ilmu Hari Ini
      </SectionTitle>
      <HadithOfDay />

      <Link to="/ilmu/tajwid" className="clay tilt flex items-center gap-4 overflow-hidden bg-gradient-to-r from-teal-600 to-navy-700 p-5! text-white">
        <span className="arabic text-4xl text-gold-200 animate-float">آ</span>
        <div className="flex-1">
          <p className="text-lg font-extrabold">
            Tajwid: Hukum Mad <span className="chip ml-1 bg-gold-400 align-middle text-[10px] text-navy-800">BAHARU</span>
          </p>
          <p className="text-sm text-white/85">16 hukum mad dengan contoh ayat & audio bacaan Syeikh Al-Husary.</p>
        </div>
        <BookOpen className="hidden sm:block" />
      </Link>

      <Link to="/permainan" className="clay tilt flex items-center gap-4 overflow-hidden bg-gradient-to-r from-violet-500 to-fuchsia-500 p-5! text-white">
        <span className="text-5xl animate-float">🎮</span>
        <div className="flex-1">
          <p className="text-lg font-extrabold">Jom Main & Belajar!</p>
          <p className="text-sm text-white/85">10 permainan Islam interaktif + kuiz video sebenar surau kita.</p>
        </div>
        <BookOpen className="hidden sm:block" />
      </Link>

      <PendaftarBanner />
    </div>
  );
}
