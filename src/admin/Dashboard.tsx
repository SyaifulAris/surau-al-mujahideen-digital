import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Archive, BookOpen, CalendarClock, CalendarDays, CloudDownload, Megaphone, RefreshCw, Users, Video } from 'lucide-react';
import { supabase } from '../services/supabase';
import { getPrayerData, ZONE } from '../services/prayerTimes';
import { useToast } from '../components/Feedback';
import { useAuth } from '../hooks/useAuth';
import { addDays, formatISO, todayKey } from '../utils/date';
import { KUIZ } from '../data/kuiz';
import { HADIS40 } from '../data/hadis40';
import { PANDUAN_SOLAT } from '../data/panduanSolat';
import { ZIKIR_DOA } from '../data/zikirDoa';

interface Stats {
  annActive: number;
  annUpcoming: number;
  imamToday: { prayer: string; name: string }[];
  events: { title: string; start_date: string }[];
  content: number;
  videos: number;
  lastChange: { table_name: string; action: string; changed_by_email: string | null; created_at: string } | null;
}

export function Dashboard() {
  const [s, setS] = useState<Stats | null>(null);
  const { role } = useAuth();
  const isAdmin = role === 'admin' || role === 'superadmin';
  const toast = useToast();
  const load = async () => {
    if (!supabase) return;
    const now = new Date().toISOString();
    const today = todayKey();
    const count = async (t: string, f?: (q: any) => any) => {
      let q = supabase!.from(t).select('*', { count: 'exact', head: true });
      if (f) q = f(q);
      const { count: c } = await q;
      return c || 0;
    };
    const [annActive, annUpcoming, imam, ev, quiz, hadith, articles, videos, ivid, last] = await Promise.all([
      count('announcements', (q) => q.eq('status', 'published').or(`publish_at.is.null,publish_at.lte.${now}`).or(`expires_at.is.null,expires_at.gt.${now}`)),
      count('announcements', (q) => q.eq('status', 'published').gt('publish_at', now)),
      supabase.from('imam_schedules').select('prayer, imam_name, status, imam_profiles(name)').eq('date', today),
      supabase.from('events').select('title,start_date').eq('status', 'published').gte('start_date', today).lte('start_date', addDays(today, 30)).order('start_date').limit(5),
      count('quiz_questions'),
      count('daily_hadith'),
      count('religious_articles'),
      count('video_library'),
      count('interactive_videos'),
      supabase.from('audit_logs').select('table_name,action,changed_by_email,created_at').order('created_at', { ascending: false }).limit(1)
    ]);
    setS({
      annActive,
      annUpcoming,
      imamToday: ((imam.data as any[]) || []).map((r) => ({ prayer: r.prayer, name: `${r.imam_profiles?.name || r.imam_name}${r.status !== 'published' ? ' (draf)' : ''}` })),
      events: (ev.data as Stats['events']) || [],
      content: quiz + hadith + articles + KUIZ.length + HADIS40.length + PANDUAN_SOLAT.length + ZIKIR_DOA.length,
      videos: videos + ivid + 1,
      lastChange: ((last.data as Stats['lastChange'][]) || [])[0] || null
    });
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const archive = async () => {
    const { data, error } = await supabase!.rpc('archive_expired_announcements');
    toast(error ? error.message : `${data} pengumuman diarkibkan.`, error ? 'warn' : 'ok');
    load();
  };
  const cachePrayer = async () => {
    const r = await getPrayerData(true);
    if (!r.data) return toast('Tidak dapat memuatkan waktu solat daripada sumber rasmi.', 'warn');
    const rows = r.data.days.filter((d) => d.date >= todayKey()).map((d) => ({ zone: ZONE, date: d.date, hijri: d.hijri, times: { imsak: d.imsak, subuh: d.subuh, syuruk: d.syuruk, zohor: d.zohor, asar: d.asar, maghrib: d.maghrib, isyak: d.isyak }, source: r.data!.source, fetched_at: r.data!.fetchedAt }));
    const { error } = await supabase!.from('prayer_times_cache').upsert(rows);
    toast(error ? error.message : `${rows.length} hari waktu solat disimpan sebagai sandaran.`, error ? 'warn' : 'ok');
  };

  const Card = ({ to, icon: I, n, l, c }: { to: string; icon: typeof Megaphone; n: number | string; l: string; c: string }) => (
    <Link to={to} className="clay tilt press flex items-center gap-3 p-4">
      <span className="icon3d" style={{ width: 52, height: 52, ['--c1' as string]: c, ['--c2' as string]: '#142c44' }}>
        <I size={24} />
      </span>
      <div>
        <p className="text-2xl font-extrabold">{n}</p>
        <p className="text-sm text-navy-400">{l}</p>
      </div>
    </Link>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-extrabold">Papan Pemuka</h1>
        {!isAdmin && <span className="chip bg-brand-100 text-brand-700">Pendaftar: pengumuman · jadual imam · kalendar</span>}
        <button className="btn3d ghost sm" onClick={load}>
          <RefreshCw size={16} /> Muat semula
        </button>
      </div>
      {!s ? (
        <p className="text-navy-400">Memuatkan…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <Card to="/admin/pengumuman" icon={Megaphone} n={s.annActive} l="Pengumuman aktif" c="#fca5a5" />
            <Card to="/admin/pengumuman" icon={CalendarClock} n={s.annUpcoming} l="Pengumuman akan datang" c="#fdba74" />
            <Card to="/admin/kalendar" icon={CalendarDays} n={s.events.length} l="Program 30 hari" c="#fde68a" />
            <Card to={isAdmin ? '/admin/kuiz' : '/admin'} icon={BookOpen} n={s.content} l="Kandungan pembelajaran" c="#6ee7b7" />
            <Card to={isAdmin ? '/admin/video' : '/admin'} icon={Video} n={s.videos} l="Video pembelajaran" c="#a5b4fc" />
            <Card to="/admin/jadual-imam" icon={Users} n={s.imamToday.length} l="Slot imam hari ini" c="#86efac" />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="clay p-4">
              <p className="mb-2 font-extrabold">🕌 Jadual imam hari ini</p>
              {s.imamToday.length ? (
                <ul className="text-sm">
                  {s.imamToday.map((r) => (
                    <li key={r.prayer} className="flex justify-between border-b border-navy-50 py-1 dark:border-navy-600">
                      <span className="capitalize text-navy-400">{r.prayer}</span> <b>{r.name}</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-navy-400">Belum ditetapkan. <Link to="/admin/jadual-imam" className="font-bold text-brand-600">Tetapkan sekarang →</Link></p>
              )}
            </div>
            <div className="clay p-4">
              <p className="mb-2 font-extrabold">📅 Program akan datang</p>
              {s.events.length ? (
                <ul className="text-sm">
                  {s.events.map((e) => (
                    <li key={e.title + e.start_date} className="flex justify-between gap-2 border-b border-navy-50 py-1 dark:border-navy-600">
                      <span>{e.title}</span> <b className="whitespace-nowrap">{e.start_date}</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-navy-400">Tiada program dalam 30 hari.</p>
              )}
            </div>
          </div>
          <div className="clay mt-4 p-4">
            <p className="font-extrabold">🕒 Status kemas kini terakhir</p>
            <p className="text-sm text-navy-500 dark:text-navy-100">{s.lastChange ? `${s.lastChange.action} pada ${s.lastChange.table_name} oleh ${s.lastChange.changed_by_email || 'sistem'} · ${formatISO(s.lastChange.created_at)}` : 'Belum ada perubahan.'}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn3d ghost sm" onClick={archive}>
                <Archive size={16} /> Arkibkan pengumuman tamat tempoh
              </button>
              {isAdmin && (
                <button className="btn3d ghost sm" onClick={cachePrayer}>
                  <CloudDownload size={16} /> Simpan sandaran waktu solat (JAKIM)
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
