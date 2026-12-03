import { useCallback, useEffect, useRef, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../services/supabase';
import { load, save } from '../services/cache';

export type TableStatus = 'loading' | 'live' | 'cached' | 'offline' | 'not-configured' | 'error';

type Query = (sb: SupabaseClient) => PromiseLike<{ data: unknown; error: { message: string } | null }>;

/**
 * Baca data awam (yang telah diterbitkan) daripada Supabase, simpan salinan pada peranti untuk
 * paparan luar talian, dan dengar perubahan masa nyata supaya semua peranti disegerakkan.
 */
export function useTable<T>(cacheKey: string, query: Query, opts: { realtime?: string[] } = {}) {
  const cached = load<{ data: T[]; at: string } | null>(`tbl:${cacheKey}`, null);
  const [rows, setRows] = useState<T[]>(cached?.data || []);
  const [status, setStatus] = useState<TableStatus>(isSupabaseConfigured ? 'loading' : 'not-configured');
  const [updatedAt, setUpdatedAt] = useState<string | null>(cached?.at || null);
  const qRef = useRef(query);
  qRef.current = query;

  const reload = useCallback(async () => {
    if (!supabase) {
      setStatus('not-configured');
      return;
    }
    try {
      const { data, error } = await qRef.current(supabase);
      if (error) throw new Error(error.message);
      const list = (data as T[]) || [];
      const at = new Date().toISOString();
      setRows(list);
      setUpdatedAt(at);
      setStatus('live');
      save(`tbl:${cacheKey}`, { data: list, at });
    } catch {
      setStatus(navigator.onLine ? 'error' : 'offline');
      if (load(`tbl:${cacheKey}`, null)) setStatus((s) => (s === 'error' ? 'cached' : 'offline'));
    }
  }, [cacheKey]);

  useEffect(() => {
    reload();
    const onFocus = () => document.visibilityState === 'visible' && reload();
    document.addEventListener('visibilitychange', onFocus);
    window.addEventListener('online', reload);
    let channel: ReturnType<SupabaseClient['channel']> | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (supabase && opts.realtime?.length) {
      channel = supabase.channel(`rt-${cacheKey}-${Math.random().toString(36).slice(2, 7)}`);
      for (const table of opts.realtime) {
        channel.on('postgres_changes', { event: '*', schema: 'public', table }, () => {
          clearTimeout(timer);
          timer = setTimeout(reload, 600);
        });
      }
      channel.subscribe();
    }
    return () => {
      document.removeEventListener('visibilitychange', onFocus);
      window.removeEventListener('online', reload);
      clearTimeout(timer);
      if (channel && supabase) supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey, reload]);

  return { rows, status, updatedAt, reload };
}
