import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { formatISO } from '../utils/date';
import { cx } from '../utils/misc';

interface Log {
  id: number;
  table_name: string;
  record_id: string | null;
  action: string;
  changed_by_email: string | null;
  old_data: Record<string, unknown> | null;
  new_data: Record<string, unknown> | null;
  created_at: string;
}
const ACT: Record<string, string> = { INSERT: 'bg-brand-100 text-brand-700', UPDATE: 'bg-sky-100 text-sky-700', DELETE: 'bg-red-100 text-red-700' };

export function AuditLog() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [table, setTable] = useState('');
  useEffect(() => {
    let q = supabase!.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200);
    if (table) q = q.eq('table_name', table);
    q.then(({ data }) => setLogs((data as Log[]) || []));
  }, [table]);
  const diff = (l: Log) => {
    if (l.action !== 'UPDATE' || !l.old_data || !l.new_data) return '';
    return Object.keys(l.new_data)
      .filter((k) => !['updated_at', 'updated_by'].includes(k) && JSON.stringify(l.old_data![k]) !== JSON.stringify(l.new_data![k]))
      .join(', ');
  };
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold">Rekod Perubahan</h1>
      <p className="mb-3 text-sm text-navy-400">Setiap perubahan direkod secara automatik oleh pangkalan data dan tidak boleh diubah atau dipadam.</p>
      <select className="input mb-3 w-auto py-2" value={table} onChange={(e) => setTable(e.target.value)} aria-label="Tapis jadual">
        <option value="">Semua jadual</option>
        {['announcements', 'imam_schedules', 'events', 'daily_hadith', 'video_library', 'interactive_videos', 'quiz_questions', 'donation_settings', 'mosque_information', 'admin_roles'].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <div className="clay overflow-x-auto p-0!">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="bg-navy-600 text-left text-xs uppercase text-white">
              <th className="px-3 py-2">Masa</th>
              <th className="px-2 py-2">Tindakan</th>
              <th className="px-2 py-2">Jadual</th>
              <th className="px-2 py-2">Oleh</th>
              <th className="px-2 py-2">Medan berubah / tajuk</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id} className="border-t border-navy-50 dark:border-navy-600">
                <td className="whitespace-nowrap px-3 py-2">{formatISO(l.created_at)}</td>
                <td className="px-2 py-2">
                  <span className={cx('chip', ACT[l.action])}>{l.action}</span>
                </td>
                <td className="px-2 py-2">{l.table_name}</td>
                <td className="px-2 py-2">{l.changed_by_email || 'sistem'}</td>
                <td className="max-w-xs truncate px-2 py-2 text-navy-500">{diff(l) || String((l.new_data || l.old_data)?.title ?? (l.new_data || l.old_data)?.name ?? l.record_id ?? '')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!logs.length && <p className="p-4 text-center text-navy-400">Tiada rekod.</p>}
      </div>
    </div>
  );
}
