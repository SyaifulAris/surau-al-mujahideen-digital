import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Clock, Eye, EyeOff, KeyRound, Loader2, LogIn, LogOut, Mail, RefreshCw, UserPlus, UserRound, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from '../hooks/useAuth';
import { LogoSurau } from '../components/Logos';
import { Center } from './AdminApp';

export function Login() {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ t: string; ok?: boolean } | null>(null);
  const [mode, setMode] = useState<'login' | 'forgot' | 'daftar'>('login');
  const [nama, setNama] = useState('');
  const [jawatan, setJawatan] = useState('');
  const [pw2, setPw2] = useState('');
  const strong = pw.length >= 10 && /[A-Za-z]/.test(pw) && /\d/.test(pw);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMsg(null);
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pw });
      if (error) setMsg({ t: error.message === 'Invalid login credentials' ? 'Emel atau kata laluan tidak sah.' : error.message === 'Email not confirmed' ? 'Emel belum disahkan. Semak peti masuk emel anda.' : error.message });
    } else if (mode === 'daftar') {
      if (nama.trim().length < 3) {
        setBusy(false);
        return setMsg({ t: 'Sila isi nama penuh.' });
      }
      if (!strong) {
        setBusy(false);
        return setMsg({ t: 'Kata laluan mesti sekurang-kurangnya 10 aksara dan mengandungi huruf serta nombor.' });
      }
      if (pw !== pw2) {
        setBusy(false);
        return setMsg({ t: 'Kata laluan tidak sepadan.' });
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: pw,
        options: { data: { full_name: nama.trim().slice(0, 120), jawatan: jawatan.trim().slice(0, 80) }, emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}#/admin` }
      });
      if (error) setMsg({ t: /registered|exists/i.test(error.message) ? 'Emel ini sudah didaftarkan. Sila log masuk.' : /signups not allowed/i.test(error.message) ? 'Pendaftaran baharu sedang ditutup oleh pentadbir.' : error.message });
      else if (!data.session) setMsg({ t: 'Pendaftaran diterima. Semak emel anda untuk pengesahan, kemudian log masuk. Akaun akan aktif selepas diluluskan pentadbir surau.', ok: true });
    } else {
      const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}`;
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
      setMsg(error ? { t: error.message } : { t: 'Jika emel ini berdaftar, pautan tetapan semula telah dihantar. Buka pautan menggunakan pelayar yang SAMA.', ok: true });
    }
    setBusy(false);
  };

  return (
    <Center>
      <div className="mx-auto mb-3 w-44 rounded-2xl bg-white p-2 shadow-sm">
        <LogoSurau />
      </div>
      <h1 className="text-xl font-extrabold">{mode === 'daftar' ? 'Daftar Pendaftar' : 'Login Pendaftar'}</h1>
      <p className="text-sm text-navy-400">{mode === 'daftar' ? 'Untuk AJK / wakil surau yang mengemas kini pengumuman & jadual imam' : 'Pendaftar & pentadbir Surau Al-Mujahideen'}</p>
      {mode !== 'forgot' && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" className={mode === 'login' ? 'btn3d sm' : 'btn3d ghost sm'} onClick={() => { setMode('login'); setMsg(null); }}>
            <LogIn size={16} /> Log masuk
          </button>
          <button type="button" className={mode === 'daftar' ? 'btn3d sm' : 'btn3d ghost sm'} onClick={() => { setMode('daftar'); setMsg(null); }}>
            <UserPlus size={16} /> Daftar
          </button>
        </div>
      )}
      <form onSubmit={submit} className="mt-5 grid gap-3 text-left">
        {mode === 'daftar' && (
          <>
            <div>
              <label className="label" htmlFor="nm">
                Nama penuh
              </label>
              <div className="relative">
                <UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
                <input id="nm" required maxLength={120} autoComplete="name" className="input pl-11" value={nama} onChange={(e) => setNama(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="jw">
                Jawatan / peranan di surau
              </label>
              <input id="jw" maxLength={80} className="input" placeholder="cth: AJK Imarah, Bilal, Setiausaha" value={jawatan} onChange={(e) => setJawatan(e.target.value)} />
            </div>
          </>
        )}
        <div>
          <label className="label" htmlFor="em">
            Emel
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
            <input id="em" type="email" autoComplete="username" required className="input pl-11" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        {mode !== 'forgot' && (
          <div>
            <label className="label" htmlFor="pw">
              Kata laluan {mode === 'daftar' && <span className="font-normal text-navy-300">(min. 10 aksara, huruf + nombor)</span>}
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
              <input id="pw" type={show ? 'text' : 'password'} autoComplete={mode === 'daftar' ? 'new-password' : 'current-password'} required minLength={8} className="input px-11" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400" aria-label={show ? 'Sembunyi kata laluan' : 'Papar kata laluan'}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        )}
        {mode === 'daftar' && (
          <div>
            <label className="label" htmlFor="pw2">
              Ulang kata laluan
            </label>
            <input id="pw2" type="password" autoComplete="new-password" required className="input" value={pw2} onChange={(e) => setPw2(e.target.value)} />
          </div>
        )}
        {msg && <p className={msg.ok ? 'rounded-xl bg-brand-50 p-3 text-sm text-brand-700' : 'rounded-xl bg-red-50 p-3 text-sm text-red-700'}>{msg.t}</p>}
        <button className="btn3d w-full" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" size={18} /> : mode === 'login' ? <LogIn size={18} /> : mode === 'daftar' ? <UserPlus size={18} /> : <Mail size={18} />} {mode === 'login' ? 'Log masuk' : mode === 'daftar' ? 'Daftar sebagai pendaftar' : 'Hantar pautan tetapan semula'}
        </button>
        {mode !== 'daftar' && (
          <button type="button" className="text-sm font-bold text-brand-600" onClick={() => { setMode(mode === 'login' ? 'forgot' : 'login'); setMsg(null); }}>
            {mode === 'login' ? 'Lupa kata laluan?' : '← Kembali ke log masuk'}
          </button>
        )}
      </form>
      <p className="mt-4 text-xs text-navy-400">Akaun baharu <b>tiada sebarang akses</b> sehingga diluluskan oleh pentadbir surau. Pendaftar hanya boleh mengemas kini pengumuman, jadual imam dan kalendar aktiviti.</p>
      <Link to="/" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-navy-500">
        <ArrowLeft size={15} /> Aplikasi awam
      </Link>
    </Center>
  );
}

export function ResetPassword() {
  const { session, clearRecovery } = useAuth();
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [msg, setMsg] = useState<{ t: string; ok?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const strong = pw.length >= 10 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
  return (
    <Center>
      <h1 className="text-xl font-extrabold">Tetapkan kata laluan baharu</h1>
      {!session ? (
        <p className="mt-3 text-sm text-navy-500">Pautan tetapan semula tidak sah atau telah tamat tempoh. Minta pautan baharu di halaman log masuk dan buka menggunakan pelayar yang sama.</p>
      ) : (
        <form
          className="mt-4 grid gap-3 text-left"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!strong) return setMsg({ t: 'Kata laluan mesti sekurang-kurangnya 10 aksara dan mengandungi huruf serta nombor.' });
            if (pw !== pw2) return setMsg({ t: 'Kata laluan tidak sepadan.' });
            setBusy(true);
            const { error } = await supabase!.auth.updateUser({ password: pw });
            setBusy(false);
            if (error) return setMsg({ t: error.message });
            clearRecovery();
            setMsg({ t: 'Kata laluan dikemas kini.', ok: true });
            setTimeout(() => nav('/admin'), 1200);
          }}
        >
          <input type="password" className="input" placeholder="Kata laluan baharu" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <input type="password" className="input" placeholder="Ulang kata laluan" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
          {msg && <p className={msg.ok ? 'text-sm text-brand-700' : 'text-sm text-red-600'}>{msg.t}</p>}
          <button className="btn3d" disabled={busy}>
            Simpan kata laluan
          </button>
        </form>
      )}
    </Center>
  );
}

export function PendingApproval() {
  const { session, refreshRole } = useAuth();
  const [info, setInfo] = useState<{ full_name: string | null; jawatan: string | null; rejected: boolean } | null>(null);
  useEffect(() => {
    supabase?.rpc('my_registration').then(({ data }) => setInfo((data as NonNullable<typeof info>[] | null)?.[0] ?? null));
  }, []);
  const rejected = info?.rejected;
  return (
    <Center>
      {rejected ? <XCircle className="mx-auto text-red-500" size={52} /> : <Clock className="mx-auto text-gold-500" size={52} />}
      <h1 className="mt-2 text-xl font-extrabold">{rejected ? 'Pendaftaran tidak diluluskan' : 'Menunggu kelulusan pentadbir'}</h1>
      <div className="clay-inset mt-3 p-3 text-left text-sm">
        <p className="flex items-center gap-2">
          <BadgeCheck size={16} className="text-brand-500" /> <b>{info?.full_name || 'Pendaftar'}</b>
        </p>
        {info?.jawatan && <p className="ml-6 text-navy-400">{info.jawatan}</p>}
        <p className="ml-6 text-navy-400">{session?.user.email}</p>
      </div>
      <p className="mt-3 text-sm text-navy-500 dark:text-navy-100">
        {rejected
          ? 'Sila hubungi pihak pengurusan surau jika anda rasa ini satu kesilapan.'
          : 'Akaun anda telah didaftarkan. Maklumkan kepada pentadbir surau supaya meluluskan akaun anda. Selepas diluluskan, tekan "Semak semula".'}
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <button className="btn3d ghost sm" onClick={() => refreshRole()}>
          <RefreshCw size={16} /> Semak semula
        </button>
        <button className="btn3d red sm" onClick={() => supabase?.auth.signOut()}>
          <LogOut size={16} /> Log keluar
        </button>
      </div>
      <Link to="/" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-navy-500">
        <ArrowLeft size={15} /> Aplikasi awam
      </Link>
    </Center>
  );
}
