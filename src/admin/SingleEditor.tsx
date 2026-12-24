import { useEffect, useState } from 'react';
import { Loader2, Save, ShieldAlert } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useToast } from '../components/Feedback';
import { FieldInput, type Field } from './fields';
import { cx } from '../utils/misc';
import { formatISO } from '../utils/date';

type Rec = Record<string, unknown>;

function SingleEditor({ table, title, fields, note }: { table: string; title: string; fields: Field[]; note?: React.ReactNode }) {
  const [rec, setRec] = useState<Rec | null>(null);
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const load = async () => {
    const { data, error } = await supabase!.from(table).select('*').order('updated_at', { ascending: false }).limit(1);
    if (error) toast(error.message, 'warn');
    setRec((data?.[0] as Rec) || {});
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);
  const save = async () => {
    if (!rec) return;
    const body: Rec = {};
    for (const f of fields) {
      let v = rec[f.key];
      if (f.type === 'lines') v = ((v as string[]) || []).map((x) => x.trim()).filter(Boolean);
      if (f.type === 'committee')
        v = ((v as { jawatan: string; nama: string; telefon?: string | null; foto?: string | null }[]) || [])
          .filter((c) => c.jawatan.trim() || c.nama.trim())
          .map((c) => ({ jawatan: c.jawatan.trim(), nama: c.nama.trim(), telefon: (c.telefon || '').replace(/[^\d+]/g, '') || null, foto: c.foto || null }));
      if (typeof v === 'string') v = v.trim() || null;
      body[f.key] = v ?? null;
    }
    setBusy(true);
    const res = rec.id ? await supabase!.from(table).update(body).eq('id', rec.id as string) : await supabase!.from(table).insert(body);
    setBusy(false);
    if (res.error) return toast(`Gagal menyimpan: ${res.error.message}`, 'warn');
    toast('Disimpan dan dipaparkan kepada semua pengguna ✔');
    load();
  };
  if (!rec) return <p className="text-navy-400">Memuatkan…</p>;
  return (
    <div>
      <h1 className="mb-3 text-2xl font-extrabold">{title}</h1>
      {note}
      <div className="clay grid gap-4 p-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={cx(!f.half && 'sm:col-span-2')}>
            <label className="label" htmlFor={`f-${f.key}`}>
              {f.label}
            </label>
            <FieldInput f={f} value={rec[f.key]} onChange={(v) => setRec({ ...rec, [f.key]: v })} rec={rec} setRec={setRec} />
            {f.help && f.type !== 'checkbox' && <p className="mt-1 text-xs text-navy-400">{f.help}</p>}
          </div>
        ))}
        <div className="flex items-center gap-3 sm:col-span-2">
          <button className="btn3d" onClick={save} disabled={busy}>
            {busy ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Simpan
          </button>
          {typeof rec.updated_at === 'string' && <span className="text-xs text-navy-400">Kemas kini terakhir: {formatISO(rec.updated_at)}</span>}
        </div>
      </div>
    </div>
  );
}

export function DonationEditor() {
  return (
    <SingleEditor
      table="donation_settings"
      title="Jom Infak — Kod QR & Maklumat Sumbangan"
      note={
        <div className="mb-4 flex gap-2 rounded-2xl bg-gold-50 p-3 text-sm text-gold-800 dark:bg-gold-700/20 dark:text-gold-100">
          <ShieldAlert className="shrink-0" size={20} />
          <p>
            Muat naik <b>kod QR rasmi</b> yang dikeluarkan oleh bank/akaun surau sahaja. Semak nama penerima dan nombor akaun dengan teliti. Maklumat hanya dipaparkan kepada umum selepas kotak <b>"Disahkan"</b> ditanda.
          </p>
        </div>
      }
      fields={[
        { key: 'title', label: 'Tajuk paparan', type: 'text', help: 'cth: Tabung Pengimarahan Surau' },
        { key: 'qr_image_url', label: 'Kod QR rasmi', type: 'image', folder: 'qr' },
        { key: 'recipient_name', label: 'Nama penerima (seperti dalam akaun bank)', type: 'text', half: true },
        { key: 'bank_name', label: 'Nama bank', type: 'text', half: true },
        { key: 'account_number', label: 'Nombor akaun (pilihan)', type: 'text', half: true, help: 'Nombor dan sengkang sahaja' },
        { key: 'purpose', label: 'Tujuan sumbangan', type: 'text', half: true },
        { key: 'notes', label: 'Catatan', type: 'textarea' },
        { key: 'verified', label: 'Pengesahan', type: 'checkbox', help: 'Saya mengesahkan kod QR dan maklumat ini adalah RASMI milik Surau Al-Mujahideen' }
      ]}
    />
  );
}

export function MosqueEditor() {
  return (
    <SingleEditor
      table="mosque_information"
      title="Maklumat Surau"
      note={<p className="mb-4 text-sm text-navy-400">Isi maklumat yang telah disahkan sahaja. Ruangan kosong akan dipaparkan sebagai "belum dibekalkan".</p>}
      fields={[
        { key: 'name', label: 'Nama surau', type: 'text', half: true },
        { key: 'address', label: 'Alamat penuh', type: 'text', half: true },
        { key: 'history', label: 'Sejarah penubuhan', type: 'textarea' },
        { key: 'vision', label: 'Visi', type: 'textarea', half: true },
        { key: 'mission', label: 'Misi', type: 'textarea', half: true },
        { key: 'committee', label: 'Jawatankuasa (carta organisasi)', type: 'committee', help: 'Susun ikut hierarki: Pengerusi, Timbalan, Setiausaha, Bendahari, kemudian AJK. Nombor telefon dipaparkan kepada umum (butang panggil & WhatsApp) — masukkan hanya dengan izin ahli.' },
        { key: 'facilities', label: 'Kemudahan (satu setiap baris)', type: 'lines', half: true },
        { key: 'activities', label: 'Aktiviti tetap (satu setiap baris)', type: 'lines', half: true },
        { key: 'gallery', label: 'Galeri gambar', type: 'gallery', folder: 'galeri' },
        { key: 'phone', label: 'Telefon', type: 'text', half: true },
        { key: 'email', label: 'Emel', type: 'text', half: true },
        { key: 'maps_url', label: 'Pautan Google Maps (lokasi tepat)', type: 'url' }
      ]}
    />
  );
}
