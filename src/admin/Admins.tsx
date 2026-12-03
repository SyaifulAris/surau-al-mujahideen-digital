import { useEffect, useState } from 'react';
import { ShieldCheck, Trash2, UserPlus } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/Feedback';
import { formatISO } from '../utils/date';

interface A {
  user_id: string;
  email: string;
  role: string;
  created_at: string;
}

export function Admins() {
  const [list, setList] = useState<A[]>([]);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('admin');
  const { session } = useAuth();
  const toast = useToast();
  const load = async () => {
    const { data, error } = await supabase!.rpc('list_admins');
    if (error) toast(error.message, 'warn');
    setList((data as A[]) || []);
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold">Pentadbir</h1>
      <p className="mb-4 text-sm text-navy-400">
        Langkah 1: cipta/jemput akaun di <b>Supabase → Authentication → Users → Invite user</b>. Langkah 2: beri peranan di sini. Anda tidak boleh mengubah peranan anda sendiri.
      </p>
      <form
        className="clay mb-4 flex flex-wrap gap-2 p-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await supabase!.rpc('grant_admin', { target_email: email, target_role: role });
          if (error) return toast(error.message, 'warn');
          toast('Peranan diberikan.');
          setEmail('');
          load();
        }}
      >
        <input type="email" required className="input flex-1 py-2" placeholder="emel wakil surau" value={email} onChange={(e) => setEmail(e.target.value)} />
        <select className="input w-auto py-2" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Peranan">
          <option value="admin">Pentadbir</option>
          <option value="superadmin">Superadmin</option>
        </select>
        <button className="btn3d sm">
          <UserPlus size={16} /> Beri peranan
        </button>
      </form>
      <div className="grid gap-2">
        {list.map((a) => (
          <div key={a.user_id} className="clay flex items-center gap-3 p-3">
            <ShieldCheck className={a.role === 'superadmin' ? 'text-gold-500' : 'text-brand-500'} />
            <div className="flex-1">
              <p className="font-bold">{a.email}</p>
              <p className="text-xs text-navy-400">
                {a.role} · sejak {formatISO(a.created_at)}
              </p>
            </div>
            {a.user_id !== session?.user.id && (
              <button
                className="btn3d red sm"
                onClick={async () => {
                  if (!confirm(`Tarik balik peranan ${a.email}?`)) return;
                  const { error } = await supabase!.rpc('revoke_admin', { target_user: a.user_id });
                  if (error) return toast(error.message, 'warn');
                  load();
                }}
              >
                <Trash2 size={15} /> Tarik balik
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
