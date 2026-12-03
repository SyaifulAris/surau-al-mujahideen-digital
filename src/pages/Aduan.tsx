import { useMemo, useState } from 'react';
import { Copy, Mail, MessageSquareText, Send } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { useToast } from '../components/Feedback';
import { copyText } from '../utils/share';
import { EMAIL_RASMI } from './Tentang';

const KATEGORI = ['Kebersihan surau', 'Kemudahan surau', 'Program agama', 'Jadual imam', 'Cadangan aktiviti', 'Keselamatan', 'Masalah aplikasi', 'Lain-lain'];
const clean = (s: string, max: number) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max);

export default function Aduan() {
  const [f, setF] = useState({ nama: '', kategori: KATEGORI[0], tajuk: '', mesej: '', emel: '' });
  const [touched, setTouched] = useState(false);
  const [opened, setOpened] = useState(false);
  const toast = useToast();
  const set = (k: keyof typeof f, max: number) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((x) => ({ ...x, [k]: clean(e.target.value, max) }));
  const emailOk = !f.emel || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.emel);
  const valid = f.tajuk.trim().length >= 3 && f.mesej.trim().length >= 10 && emailOk;

  const subject = `[${f.kategori}] ${f.tajuk.trim()}`;
  const body = useMemo(
    () =>
      `Assalamualaikum pihak pengurusan Surau Al-Mujahideen,\n\nKategori: ${f.kategori}\nTajuk: ${f.tajuk.trim()}\n\n${f.mesej.trim()}\n\n—\nNama: ${f.nama.trim() || '(tidak dinyatakan)'}\nEmel untuk dihubungi: ${f.emel.trim() || '(tidak dinyatakan)'}\nDihantar melalui aplikasi Surau Al-Mujahideen Digital`,
    [f]
  );
  const mailto = `mailto:${EMAIL_RASMI}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div>
      <PageHeader title="Aduan & Cadangan" subtitle="Suara anda membantu kami memperbaiki surau" icon={MessageSquareText} c={['#93c5fd', '#1d4ed8']} />
      <Card>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setTouched(true);
            if (!valid) return;
            window.location.href = mailto;
            setOpened(true);
          }}
          className="grid gap-4"
          noValidate
        >
          <div>
            <label className="label" htmlFor="nama">
              Nama <span className="font-normal text-navy-300">(pilihan)</span>
            </label>
            <input id="nama" className="input" value={f.nama} onChange={set('nama', 80)} autoComplete="name" />
          </div>
          <div>
            <label className="label" htmlFor="kat">
              Kategori maklum balas
            </label>
            <select id="kat" className="input" value={f.kategori} onChange={set('kategori', 40)}>
              {KATEGORI.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="tajuk">
              Tajuk *
            </label>
            <input id="tajuk" className="input" value={f.tajuk} onChange={set('tajuk', 120)} required aria-invalid={touched && f.tajuk.trim().length < 3} />
            {touched && f.tajuk.trim().length < 3 && <p className="mt-1 text-sm text-red-600">Sila isi tajuk (sekurang-kurangnya 3 aksara).</p>}
          </div>
          <div>
            <label className="label" htmlFor="mesej">
              Aduan atau cadangan *
            </label>
            <textarea id="mesej" rows={6} className="input" value={f.mesej} onChange={set('mesej', 1500)} required />
            <p className="mt-1 text-right text-xs text-navy-300">{f.mesej.length}/1500</p>
            {touched && f.mesej.trim().length < 10 && <p className="text-sm text-red-600">Sila terangkan dengan lebih lanjut (sekurang-kurangnya 10 aksara).</p>}
          </div>
          <div>
            <label className="label" htmlFor="emel">
              Emel untuk dihubungi <span className="font-normal text-navy-300">(pilihan)</span>
            </label>
            <input id="emel" type="email" inputMode="email" className="input" value={f.emel} onChange={set('emel', 120)} autoComplete="email" />
            {touched && !emailOk && <p className="mt-1 text-sm text-red-600">Format emel tidak sah.</p>}
          </div>
          <button type="submit" className="btn3d w-full text-lg">
            <Send size={20} /> Buka dan Hantar Emel
          </button>
          {opened && (
            <p className="rounded-2xl bg-navy-50 p-3 text-sm dark:bg-navy-800">
              📨 Aplikasi emel anda telah dibuka dengan kandungan yang disusun. <b>Sila tekan "Hantar" dalam aplikasi emel</b> untuk menghantar. Jika aplikasi emel tidak terbuka, gunakan butang salin di bawah.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn3d ghost sm" onClick={async () => (await copyText(EMAIL_RASMI)) && toast('Alamat emel disalin.')}>
              <Mail size={16} /> Salin alamat emel
            </button>
            <button type="button" className="btn3d ghost sm" onClick={async () => (await copyText(`${subject}\n\n${body}`)) && toast('Kandungan aduan disalin.')}>
              <Copy size={16} /> Salin kandungan
            </button>
          </div>
        </form>
      </Card>
      <p className="mt-3 text-xs text-navy-400">
        Emel rasmi: <b>{EMAIL_RASMI}</b>. Aplikasi ini tidak menyimpan aduan anda; ia hanya menyusun emel untuk dihantar melalui aplikasi emel peranti anda.
      </p>
    </div>
  );
}
