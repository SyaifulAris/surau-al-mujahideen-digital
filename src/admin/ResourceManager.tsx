import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Archive, Copy, Eye, Loader2, Pencil, Plus, Search, Send, Trash2 } from 'lucide-react';
import { supabase } from '../services/supabase';
import { Modal } from '../components/ui';
import { useToast } from '../components/Feedback';
import { cx } from '../utils/misc';
import { formatISO } from '../utils/date';
import { FieldInput, type Field } from './fields';

type Rec = Record<string, unknown> & { id?: string };

export const STATUS_LABEL: Record<string, { l: string; c: string }> = {
  draft: { l: 'Draf', c: 'bg-navy-100 text-navy-600' },
  pending_review: { l: 'Menunggu semakan', c: 'bg-gold-100 text-gold-700' },
  reviewed: { l: 'Disemak', c: 'bg-sky-100 text-sky-700' },
  published: { l: 'Diterbitkan', c: 'bg-brand-100 text-brand-700' },
  archived: { l: 'Arkib', c: 'bg-slate-200 text-slate-600' }
};
export const StatusChip = ({ s }: { s?: string }) => (s && STATUS_LABEL[s] ? <span className={cx('chip', STATUS_LABEL[s].c)}>{STATUS_LABEL[s].l}</span> : null);

export interface ResourceConfig {
  table: string;
  title: string;
  singular: string;
  fields: Field[];
  defaults: Rec;
  order: { column: string; ascending?: boolean };
  /** 'religious' = Draf → Menunggu semakan → Disemak → Diterbitkan; 'simple' = Draf/Diterbitkan/Arkib; 'none' = tiada status */
  workflow: 'religious' | 'simple' | 'none';
  primary: (r: Rec) => ReactNode;
  secondary?: (r: Rec) => ReactNode;
  preview?: (r: Rec) => ReactNode;
  searchKeys: string[];
  validate?: (r: Rec) => string | null;
  note?: ReactNode;
  pk?: string;
}

export function ResourceManager({ cfg }: { cfg: ResourceConfig }) {
  const [rows, setRows] = useState<Rec[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [st, setSt] = useState('semua');
  const [edit, setEdit] = useState<Rec | null>(null);
  const [preview, setPreview] = useState<Rec | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const pk = cfg.pk || 'id';

  const load = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase.from(cfg.table).select('*').order(cfg.order.column, { ascending: cfg.order.ascending ?? false }).limit(500);
    if (error) toast(`Ralat: ${error.message}`, 'warn');
    setRows((data as Rec[]) || []);
    setLoading(false);
  }, [cfg.table, cfg.order.column, cfg.order.ascending, toast]);
  useEffect(() => {
    load();
  }, [load]);

  const list = useMemo(() => {
    const s = q.toLowerCase();
    return rows.filter((r) => (st === 'semua' || r.status === st) && (!s || cfg.searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(s))));
  }, [rows, q, st, cfg.searchKeys]);

  const save = async (rec: Rec, status?: string) => {
    if (!supabase) return;
    const body: Rec = { ...rec };
    if (status) body.status = status;
    for (const f of cfg.fields) {
      if (f.required && (body[f.key] === '' || body[f.key] == null)) return toast(`Sila isi "${f.label}".`, 'warn');
      if (f.type === 'options') body[f.key] = ((body[f.key] as string[]) || []).map((s) => s.trim()).filter(Boolean);
      if (f.type === 'lines') body[f.key] = ((body[f.key] as string[]) || []).map((s) => s.trim()).filter(Boolean);
      if (typeof body[f.key] === 'string') body[f.key] = (body[f.key] as string).trim() || (f.required ? '' : null);
    }
    const err = cfg.validate?.(body);
    if (err) return toast(err, 'warn');
    for (const k of ['created_at', 'updated_at', 'created_by', 'updated_by', 'imam_profiles', 'interactive_video_questions']) delete body[k];
    setSaving(true);
    const isNew = !rec[pk] || (pk !== 'id' && !rows.some((r) => r[pk] === rec[pk]));
    const res = isNew ? await supabase.from(cfg.table).insert(pk === 'id' ? { ...body, id: undefined } : body) : await supabase.from(cfg.table).update(body).eq(pk, rec[pk] as string);
    setSaving(false);
    if (res.error) return toast(`Gagal menyimpan: ${res.error.message}`, 'warn');
    toast(status === 'published' ? 'Diterbitkan kepada umum ✔' : 'Disimpan ✔');
    setEdit(null);
    load();
  };

  const setStatus = async (r: Rec, s: string) => {
    if (!supabase) return;
    const { error } = await supabase.from(cfg.table).update({ status: s }).eq(pk, r[pk] as string);
    if (error) return toast(error.message, 'warn');
    toast(`Status: ${STATUS_LABEL[s]?.l}`);
    load();
  };
  const remove = async (r: Rec) => {
    if (!supabase || !confirm(`Padam "${String(r[cfg.searchKeys[0]] ?? '')}"? Tindakan ini tidak boleh dibatalkan.`)) return;
    const { error } = await supabase.from(cfg.table).delete().eq(pk, r[pk] as string);
    if (error) return toast(error.message, 'warn');
    toast('Dipadam.');
    load();
  };

  const statuses = cfg.workflow === 'religious' ? ['draft', 'pending_review', 'reviewed', 'published', 'archived'] : ['draft', 'published', 'archived'];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-extrabold">{cfg.title}</h1>
        <button className="btn3d" onClick={() => setEdit({ ...cfg.defaults })}>
          <Plus size={18} /> Tambah {cfg.singular}
        </button>
      </div>
      {cfg.note && <div className="mb-4 rounded-2xl bg-gold-50 p-3 text-sm text-gold-800 dark:bg-gold-700/20 dark:text-gold-100">{cfg.note}</div>}
      <div className="mb-3 flex flex-wrap gap-2">
        <label className="relative min-w-52 flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
          <input className="input py-2.5 pl-10" placeholder="Cari…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        {cfg.workflow !== 'none' && (
          <select className="input w-auto py-2.5" value={st} onChange={(e) => setSt(e.target.value)} aria-label="Tapis status">
            <option value="semua">Semua status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s].l}
              </option>
            ))}
          </select>
        )}
      </div>
      {loading ? (
        <p className="flex items-center gap-2 text-navy-400">
          <Loader2 className="animate-spin" size={18} /> Memuatkan…
        </p>
      ) : !list.length ? (
        <p className="clay p-6 text-center text-navy-400">Tiada rekod. Tekan "Tambah {cfg.singular}" untuk bermula.</p>
      ) : (
        <div className="grid gap-2.5">
          {list.map((r) => (
            <div key={String(r[pk])} className="clay flex flex-wrap items-center gap-3 p-3.5">
              <div className="min-w-0 flex-1">
                <div className="mb-0.5 flex flex-wrap items-center gap-1.5">
                  <StatusChip s={r.status as string} />
                  {cfg.secondary?.(r)}
                </div>
                <p className="truncate font-extrabold">{cfg.primary(r)}</p>
                {typeof r.updated_at === 'string' && <p className="text-[11px] text-navy-400">Dikemas kini {formatISO(r.updated_at)}</p>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cfg.preview && (
                  <button className="btn3d ghost sm" onClick={() => setPreview(r)} aria-label="Pratonton">
                    <Eye size={16} />
                  </button>
                )}
                {cfg.workflow !== 'none' && r.status !== 'published' && (
                  <button className="btn3d sm" onClick={() => setStatus(r, 'published')} title="Terbitkan">
                    <Send size={15} /> Terbit
                  </button>
                )}
                {cfg.workflow !== 'none' && r.status === 'published' && (
                  <button className="btn3d ghost sm" onClick={() => setStatus(r, 'archived')} title="Arkibkan">
                    <Archive size={15} />
                  </button>
                )}
                <button className="btn3d ghost sm" onClick={() => setEdit({ ...r })} aria-label="Edit">
                  <Pencil size={15} />
                </button>
                {pk === 'id' && (
                  <button className="btn3d ghost sm" onClick={() => setEdit({ ...r, id: undefined, status: 'draft' })} aria-label="Salin sebagai baharu" title="Salin">
                    <Copy size={15} />
                  </button>
                )}
                <button className="btn3d red sm" onClick={() => remove(r)} aria-label="Padam">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.[pk] ? `Edit ${cfg.singular}` : `${cfg.singular} baharu`} wide>
        {edit && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(edit);
            }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {cfg.fields.map((f) => (
              <div key={f.key} className={cx(!f.half && 'sm:col-span-2')}>
                {f.type !== 'checkbox' && (
                  <label className="label" htmlFor={`f-${f.key}`}>
                    {f.label} {f.required && <span className="text-red-500">*</span>}
                  </label>
                )}
                {f.type === 'checkbox' && <p className="label">{f.label}</p>}
                <FieldInput f={f} value={edit[f.key]} onChange={(v) => setEdit({ ...edit, [f.key]: v })} rec={edit} setRec={setEdit} />
                {f.help && f.type !== 'checkbox' && <p className="mt-1 text-xs text-navy-400">{f.help}</p>}
              </div>
            ))}
            {cfg.workflow !== 'none' && (
              <div className="sm:col-span-2">
                <label className="label" htmlFor="f-status">
                  Status
                </label>
                <select id="f-status" className="input" value={(edit.status as string) || 'draft'} onChange={(e) => setEdit({ ...edit, status: e.target.value })}>
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s].l}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-navy-400">Hanya kandungan berstatus "Diterbitkan" dipaparkan kepada orang awam.</p>
              </div>
            )}
            {cfg.preview && (
              <div className="sm:col-span-2">
                <p className="label">Pratonton</p>
                <div className="rounded-3xl bg-ivory p-3 dark:bg-navy-900">{cfg.preview(edit)}</div>
              </div>
            )}
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <button type="submit" className="btn3d ghost" disabled={saving}>
                {saving && <Loader2 className="animate-spin" size={16} />} Simpan
              </button>
              {cfg.workflow !== 'none' && (
                <button type="button" className="btn3d" disabled={saving} onClick={() => save(edit, 'published')}>
                  <Send size={16} /> Simpan & Terbitkan
                </button>
              )}
            </div>
          </form>
        )}
      </Modal>
      <Modal open={!!preview} onClose={() => setPreview(null)} title="Pratonton (paparan awam)" wide>
        {preview && cfg.preview?.(preview)}
      </Modal>
    </div>
  );
}
