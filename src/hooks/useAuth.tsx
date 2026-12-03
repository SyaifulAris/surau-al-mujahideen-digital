import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabase';

export type AdminRole = 'superadmin' | 'admin' | 'pendaftar' | null;
interface AuthCtx {
  session: Session | null;
  role: AdminRole;
  loading: boolean;
  recovery: boolean;
  clearRecovery: () => void;
  refreshRole: () => Promise<void>;
}
const C = createContext<AuthCtx>({ session: null, role: null, loading: false, recovery: false, clearRecovery: () => {}, refreshRole: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<AdminRole>(null);
  const [loading, setLoading] = useState(!!supabase);
  const [recovery, setRecovery] = useState(false);

  const loadRole = async (s: Session | null) => {
    if (!supabase || !s) {
      setRole(null);
      return;
    }
    // Peranan disahkan di pelayan melalui fungsi SQL my_role() (SECURITY DEFINER) + RLS
    const { data, error } = await supabase.rpc('my_role');
    setRole(!error && (data === 'superadmin' || data === 'admin' || data === 'pendaftar') ? data : null);
  };

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      await loadRole(data.session);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange(async (event, s) => {
      if (event === 'PASSWORD_RECOVERY') {
        setRecovery(true);
        window.location.hash = '#/admin/reset';
      }
      setSession(s);
      await loadRole(s);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <C.Provider value={{ session, role, loading, recovery, clearRecovery: () => setRecovery(false), refreshRole: () => loadRole(session) }}>{children}</C.Provider>
  );
}

export const useAuth = () => useContext(C);
