import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, KeyRound, Loader2, LogIn, Mail } from 'lucide-react';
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
  const [mode, setMode] = useState<'login' | 'forgot'>('login');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMsg(null);
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pw });
      if (error) setMsg({ t: error.message === 'Invalid login credentials' ? 'Emel atau kata laluan tidak sah.' : error.message });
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
      <h1 className="text-xl font-extrabold">Portal Pentadbir</h1>
      <p className="text-sm text-navy-400">Khas untuk wakil surau yang diberi kebenaran</p>
      <form onSubmit={submit} className="mt-5 grid gap-3 text-left">
        <div>
          <label className="label" htmlFor="em">
            Emel
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
            <input id="em" type="email" autoComplete="username" required className="input pl-11" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        {mode === 'login' && (
          <div>
            <label className="label" htmlFor="pw">
              Kata laluan
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
              <input id="pw" type={show ? 'text' : 'password'} autoComplete="current-password" required minLength={8} className="input px-11" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400" aria-label={show ? 'Sembunyi kata laluan' : 'Papar kata laluan'}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        )}
        {msg && <p className={msg.ok ? 'rounded-xl bg-brand-50 p-3 text-sm text-brand-700' : 'rounded-xl bg-red-50 p-3 text-sm text-red-700'}>{msg.t}</p>}
        <button className="btn3d w-full" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" size={18} /> : mode === 'login' ? <LogIn size={18} /> : <Mail size={18} />} {mode === 'login' ? 'Log masuk' : 'Hantar pautan tetapan semula'}
        </button>
        <button type="button" className="text-sm font-bold text-brand-600" onClick={() => { setMode(mode === 'login' ? 'forgot' : 'login'); setMsg(null); }}>
          {mode === 'login' ? 'Lupa kata laluan?' : '← Kembali ke log masuk'}
        </button>
      </form>
      <p className="mt-4 text-xs text-navy-400">Tiada pendaftaran terbuka. Akaun pentadbir dicipta oleh superadmin melalui Supabase.</p>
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
