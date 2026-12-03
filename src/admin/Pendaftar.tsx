import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Loader2, RefreshCw, ShieldCheck, UserMinus, Users } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Feedback';
import { formatISO } from '../utils/date';
import { cx } from '../utils/misc';

interface Reg {
  user_id: string;
  email: string;
  full_name: string | null;
  jawatan: string | null;
  registered_at: string;
  role: 'superadmin' | 'admin' | 'pendaftar' | null;
  rejected: boolean;
}
const ROLE_LABEL = { superadmin: 'Superadmin', admin: 'Pentadbir', pendaftar: 'Pendaftar' } as const;

export function Pendaftar() {
  const { session, role: myRole } = useAuth();
  const [list, setList] = useState<Reg[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase!.rpc('list_registrations');
    if (error) toast(error.message, 'warn');
    setList((data as Reg[]) || []);
    setLoading(false);
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const approve = async (r: Reg, role: 'pendaftar' | 'admin' | 'superadmin') => {
    setBusy(r.user_id);
    const { error } = await supabase!.rpc('approve_registration', { target_user: r.user_id, target_role: role });
    setBusy(null);
    if (error) return toast(error.message, 'warn');
    toast(`${r.full_name || r.email} kini ${ROLE_LABEL[role]}.`);
    load();
  };
  const reject = async (r: Reg) => {
    if (!confirm(`${r.role ? 'Tarik balik akses' : 'Tolak pendaftaran'} ${r.full_name || r.email}?`)) return;
    setBusy(r.user_id);
    const { error } = await supabase!.rpc('reject_registration', { target_user: r.user_id });
    setBusy(null);
    if (error) return toast(error.message, 'warn');
    toast('Akses dikeluarkan.');
    load();
  };

  const pending = list.filter((r) => !r.role && !r.rejected);
  const active = list.filter((r) => r.role);
  const rejected = list.filter((r) => !r.role && r.rejected);

  const Row = ({ r }: { r: Reg }) => {
    const self = r.user_id === session?.user.id;
    return (
      <div className="clay flex flex-wrap items-center gap-3 p-3.5">
        <span className={cx('grid size-11 place-items-center rounded-2xl', r.role ? 'bg-brand-100 text-brand-700' : r.rejected ? 'bg-red-100 text-red-600' : 'bg-gold-100 text-gold-700')}>
          {r.role ? <ShieldCheck size={20} /> : r.rejected ? <UserMinus size={20} /> : <Clock size={20} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">
            {r.full_name || '(tiada nama)'} {self && <span className="chip bg-navy-100 text-navy-600">Anda</span>}
          </p>
          <p className="truncate text-sm text-navy-400">
            {r.jawatan ? `${r.jawatan} · ` : ''}
            {r.email}
          </p>
          <p className="text-[11px] text-navy-300">
            Daftar {formatISO(r.registered_at)} {r.role && `· ${ROLE_LABEL[r.role]}`}
          </p>
        </div>
        {!self && (
          <div className="flex flex-wrap gap-1.5">
            {busy === r.user_id && <Loader2 className="animate-spin" />}
            {r.role !== 'pendaftar' && (r.role !== 'superadmin' || myRole === 'superadmin') && (
              <button className="btn3d sm" onClick={() => approve(r, 'pendaftar')} disabled={!!busy}>
                <CheckCircle2 size={15} /> {r.role ? 'Jadikan pendaftar' : 'Luluskan'}
              </button>
            )}
            {myRole === 'superadmin' && r.role !== 'admin' && (
              <button className="btn3d navy sm" onClick={() => approve(r, 'admin')} disabled={!!busy}>
                Jadikan pentadbir
              </button>
            )}
            {(r.role || !r.rejected) && (r.role === 'pendaftar' || !r.role || myRole === 'superadmin') && (
              <button className="btn3d red sm" onClick={() => reject(r)} disabled={!!busy}>
                <UserMinus size={15} /> {r.role ? 'Tarik balik' : 'Tolak'}
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-extrabold">Pendaftar & Kelulusan</h1>
        <button className="btn3d ghost sm" onClick={load}>
          <RefreshCw size={16} /> Muat semula
        </button>
      </div>
      <p className="mb-4 text-sm text-navy-400">
        Wakil surau mendaftar sendiri melalui <b>Login Pendaftar → Daftar</b>. Akaun baharu tiada akses sehingga diluluskan di sini. <b>Pendaftar</b> boleh mengurus pengumuman, jadual imam dan kalendar sahaja; <b>Pentadbir</b> boleh mengurus semua kandungan (hanya superadmin boleh melantik pentadbir).
      </p>
      {loading ? (
        <p className="text-navy-400">Memuatkan…</p>
      ) : (
        <div className="grid gap-6">
          <section>
            <h2 className="mb-2 flex items-center gap-2 font-extrabold">
              <Clock size={18} className="text-gold-600" /> Menunggu kelulusan ({pending.length})
            </h2>
            <div className="grid gap-2">{pending.length ? pending.map((r) => <Row key={r.user_id} r={r} />) : <p className="clay p-4 text-sm text-navy-400">Tiada pendaftaran baharu.</p>}</div>
          </section>
          <section>
            <h2 className="mb-2 flex items-center gap-2 font-extrabold">
              <Users size={18} className="text-brand-600" /> Akses aktif ({active.length})
            </h2>
            <div className="grid gap-2">
              {active.map((r) => (
                <Row key={r.user_id} r={r} />
              ))}
            </div>
          </section>
          {rejected.length > 0 && (
            <section>
              <h2 className="mb-2 font-extrabold text-navy-400">Ditolak / ditarik balik ({rejected.length})</h2>
              <div className="grid gap-2">
                {rejected.map((r) => (
                  <Row key={r.user_id} r={r} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
