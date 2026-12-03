import { CloudOff, DatabaseZap, RefreshCw, Wifi } from 'lucide-react';
import type { TableStatus } from '../hooks/useTable';
import { formatISO } from '../utils/date';

export function DataStatus({ status, updatedAt, onRetry }: { status: TableStatus; updatedAt: string | null; onRetry?: () => void }) {
  if (status === 'live')
    return (
      <p className="mt-2 flex items-center gap-1.5 text-xs text-navy-400 dark:text-navy-200">
        <Wifi size={13} className="text-brand-500" /> Disegerakkan {updatedAt ? `· ${formatISO(updatedAt)}` : ''}
      </p>
    );
  if (status === 'loading') return <p className="mt-2 text-xs text-navy-400">Memuatkan…</p>;
  if (status === 'not-configured')
    return (
      <p className="mt-2 flex items-center gap-1.5 text-xs text-gold-700 dark:text-gold-200">
        <DatabaseZap size={13} /> Pangkalan data surau belum disambungkan (konfigurasi Supabase diperlukan).
      </p>
    );
  return (
    <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-gold-700 dark:text-gold-200">
      <CloudOff size={13} /> {status === 'offline' ? 'Luar talian' : 'Tidak dapat dihubungi'} — memaparkan data tersimpan {updatedAt ? `(${formatISO(updatedAt)})` : ''}
      {onRetry && (
        <button onClick={onRetry} className="inline-flex items-center gap-1 font-bold underline">
          <RefreshCw size={12} /> Cuba lagi
        </button>
      )}
    </p>
  );
}
