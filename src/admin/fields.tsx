import { useState } from 'react';
import { ImagePlus, Loader2, Plus, Trash2, X } from 'lucide-react';
import { uploadMedia } from '../services/supabase';
import { assetUrl, cx } from '../utils/misc';

export type FieldType = 'text' | 'textarea' | 'date' | 'time' | 'datetime' | 'select' | 'checkbox' | 'image' | 'url' | 'number' | 'lines' | 'options' | 'committee' | 'gallery' | 'arabic' | 'json';

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: readonly string[] | { v: string; l: string }[];
  help?: string;
  folder?: string;
  half?: boolean;
  answerKey?: string; // untuk jenis 'options'
  max?: number;
}

type Rec = Record<string, unknown>;

const toLocalInput = (iso: unknown) => {
  if (!iso || typeof iso !== 'string') return '';
  const d = new Date(iso);
  const t = new Date(d.getTime() + 8 * 3600 * 1000); // paparan waktu Malaysia
  return t.toISOString().slice(0, 16);
};
const fromLocalInput = (v: string) => (v ? new Date(`${v}:00+08:00`).toISOString() : null);

export function FieldInput({ f, value, onChange, rec, setRec }: { f: Field; value: unknown; onChange: (v: unknown) => void; rec: Rec; setRec: (r: Rec) => void }) {
  const id = `f-${f.key}`;
  const common = { id, className: 'input', required: f.required };
  switch (f.type) {
    case 'textarea':
      return <textarea {...common} rows={5} maxLength={f.max ?? 5000} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />;
    case 'arabic':
      return <textarea {...common} dir="rtl" lang="ar" rows={4} className="input arabic text-xl" value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />;
    case 'date':
      return <input {...common} type="date" value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value || null)} />;
    case 'time':
      return <input {...common} type="time" value={((value as string) ?? '').slice(0, 5)} onChange={(e) => onChange(e.target.value || null)} />;
    case 'datetime':
      return <input {...common} type="datetime-local" value={toLocalInput(value)} onChange={(e) => onChange(fromLocalInput(e.target.value))} />;
    case 'number':
      return <input {...common} type="number" step="0.1" value={value == null ? '' : String(value)} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />;
    case 'url':
      return <input {...common} type="url" inputMode="url" placeholder="https://" value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value.trim() || null)} />;
    case 'select':
      return (
        <select {...common} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)}>
          {(f.options || []).map((o) => (typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.v} value={o.v}>{o.l}</option>))}
        </select>
      );
    case 'checkbox':
      return (
        <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-navy-50 p-3 dark:bg-navy-800">
          <input id={id} type="checkbox" className="size-5 accent-brand-600" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="text-sm font-semibold">{f.help || 'Ya'}</span>
        </label>
      );
    case 'image':
      return <ImageUpload value={(value as string) ?? null} onChange={onChange} folder={f.folder || 'umum'} />;
    case 'gallery': {
      const list = (value as string[]) || [];
      return (
        <div className="grid gap-2">
          <div className="grid grid-cols-3 gap-2">
            {list.map((u, i) => (
              <div key={u} className="relative">
                <img src={assetUrl(u) || ''} alt="" className="aspect-square w-full rounded-xl object-cover" />
                <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="absolute right-1 top-1 grid size-7 place-items-center rounded-full bg-red-500 text-white" aria-label="Buang">
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
          <ImageUpload value={null} onChange={(u) => u && onChange([...list, u])} folder={f.folder || 'galeri'} label="Tambah gambar" />
        </div>
      );
    }
    case 'lines':
      return (
        <textarea
          {...common}
          rows={4}
          value={((value as string[]) || []).join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n'))}
          placeholder="Satu item setiap baris"
        />
      );
    case 'options': {
      const opts = ((value as string[]) || ['', '', '', '']).slice(0, 6);
      const ans = Number(rec[f.answerKey || 'answer_index'] ?? 0);
      return (
        <div className="grid gap-2">
          {opts.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="radio" name={`${id}-ans`} className="size-5 accent-brand-600" checked={ans === i} onChange={() => setRec({ ...rec, [f.answerKey || 'answer_index']: i })} aria-label={`Jawapan betul: pilihan ${i + 1}`} />
              <input className="input py-2" value={o} placeholder={`Pilihan ${String.fromCharCode(65 + i)}`} onChange={(e) => onChange(opts.map((x, j) => (j === i ? e.target.value : x)))} />
              {opts.length > 2 && (
                <button type="button" className="text-red-500" onClick={() => onChange(opts.filter((_, j) => j !== i))} aria-label="Buang pilihan">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}
          {opts.length < 6 && (
            <button type="button" className="btn3d ghost sm w-fit" onClick={() => onChange([...opts, ''])}>
              <Plus size={15} /> Tambah pilihan
            </button>
          )}
          <p className="text-xs text-navy-400">Tandakan bulatan bagi jawapan yang betul.</p>
        </div>
      );
    }
    case 'committee': {
      const list = (value as { jawatan: string; nama: string; telefon?: string | null; foto?: string | null }[]) || [];
      const set = (i: number, k: 'jawatan' | 'nama' | 'telefon' | 'foto', v: string | null) => onChange(list.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
      const move = (i: number, d: -1 | 1) => {
        const n = [...list];
        const j = i + d;
        if (j < 0 || j >= n.length) return;
        [n[i], n[j]] = [n[j], n[i]];
        onChange(n);
      };
      return (
        <div className="grid gap-2">
          {list.map((c, i) => (
            <div key={i} className="grid gap-2 rounded-2xl bg-navy-50/60 p-2 sm:grid-cols-[auto_1fr_1.4fr_1fr_auto] dark:bg-navy-800/50">
              <FotoAhli value={c.foto ?? null} onChange={(v) => set(i, 'foto', v)} />
              <input className="input py-2" placeholder="Jawatan (cth. Pengerusi)" value={c.jawatan} onChange={(e) => set(i, 'jawatan', e.target.value)} />
              <input className="input py-2" placeholder="Nama penuh" value={c.nama} onChange={(e) => set(i, 'nama', e.target.value)} />
              <input className="input py-2" type="tel" inputMode="tel" placeholder="No. telefon (pilihan)" value={c.telefon ?? ''} onChange={(e) => set(i, 'telefon', e.target.value)} />
              <div className="flex items-center gap-1">
                <button type="button" className="rounded-lg px-1.5 text-navy-400 disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Naik">
                  ▲
                </button>
                <button type="button" className="rounded-lg px-1.5 text-navy-400 disabled:opacity-30" disabled={i === list.length - 1} onClick={() => move(i, 1)} aria-label="Turun">
                  ▼
                </button>
                <button type="button" className="text-red-500" onClick={() => onChange(list.filter((_, j) => j !== i))} aria-label="Buang">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          <button type="button" className="btn3d ghost sm w-fit" onClick={() => onChange([...list, { jawatan: '', nama: '', telefon: '', foto: null }])}>
            <Plus size={15} /> Tambah ahli
          </button>
        </div>
      );
    }
    case 'json':
      return <textarea {...common} rows={4} className="input font-mono text-sm" value={typeof value === 'string' ? value : JSON.stringify(value ?? null, null, 2)} onChange={(e) => {
        try {
          onChange(JSON.parse(e.target.value));
        } catch {
          onChange(e.target.value);
        }
      }} />;
    default:
      return <input {...common} type="text" maxLength={f.max ?? 250} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />;
  }
}

export function ImageUpload({ value, onChange, folder, label = 'Muat naik gambar' }: { value: string | null; onChange: (v: string | null) => void; folder: string; label?: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  return (
    <div>
      {value && (
        <div className="relative mb-2 w-fit">
          <img src={value} alt="Pratonton" className="max-h-48 rounded-2xl border border-navy-100" />
          <button type="button" onClick={() => onChange(null)} className="absolute right-1 top-1 grid size-8 place-items-center rounded-full bg-red-500 text-white" aria-label="Buang gambar">
            <X size={16} />
          </button>
        </div>
      )}
      <label className={cx('btn3d ghost sm cursor-pointer', busy && 'opacity-60')}>
        {busy ? <Loader2 className="animate-spin" size={16} /> : <ImagePlus size={16} />} {busy ? 'Memuat naik…' : label}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            setBusy(true);
            setErr('');
            try {
              onChange(await uploadMedia(file, folder));
            } catch (x) {
              setErr((x as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      <p className="mt-1 text-xs text-navy-400">PNG/JPG/WEBP, maks 5 MB. Imej dimampatkan secara automatik.</p>
      {err && <p className="mt-1 text-sm text-red-600">{err}</p>}
    </div>
  );
}

/** Foto kecil ahli AJK: pratonton + muat naik ke storan (folder ajk/) */
function FotoAhli({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const [busy, setBusy] = useState(false);
  const src = assetUrl(value);
  return (
    <div className="flex items-center gap-1.5">
      <label className={cx('relative grid h-14 w-11 cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-dashed border-navy-200 bg-white text-navy-300 dark:bg-navy-700', busy && 'opacity-60')} title="Muat naik foto">
        {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : busy ? <Loader2 className="animate-spin" size={16} /> : <ImagePlus size={16} />}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            setBusy(true);
            try {
              onChange(await uploadMedia(file, 'ajk'));
            } catch (x) {
              alert((x as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      {value && (
        <button type="button" className="text-xs text-red-500" onClick={() => onChange(null)} aria-label="Buang foto">
          <X size={14} />
        </button>
      )}
    </div>
  );
}
