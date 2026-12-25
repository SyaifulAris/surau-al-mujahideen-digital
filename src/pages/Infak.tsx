import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ChevronRight, Download, HandCoins, Maximize2, QrCode, Share2, ShieldCheck } from 'lucide-react';
import { LogoSurau } from '../components/Logos';
import { DataStatus } from '../components/DataStatus';
import { Arabic, Card, Modal, PageHeader, ReviewBadge } from '../components/ui';
import { useToast } from '../components/Feedback';
import { useTable } from '../hooks/useTable';
import { qSingle } from '../services/content';
import type { DonationSettings } from '../types';
import { safeUrl } from '../utils/misc';
import { downloadFile } from '../utils/ics';
import { APP_URL, nativeShare, shareWhatsApp } from '../utils/share';
import { formatISO } from '../utils/date';

const HADIS_SEDEKAH = [
  { ar: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ', ms: 'Sedekah tidak sekali-kali mengurangkan harta.', src: 'Riwayat Muslim (no. 2588), daripada Abu Hurairah r.a.' },
  {
    ar: 'إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ',
    ms: 'Apabila seseorang manusia meninggal dunia, terputuslah amalannya kecuali tiga perkara: sedekah jariah, ilmu yang dimanfaatkan, atau anak soleh yang mendoakannya.',
    src: 'Riwayat Muslim (no. 1631), daripada Abu Hurairah r.a.'
  }
];

export default function Infak() {
  const { rows, status, updatedAt, reload } = useTable<DonationSettings>('donation', qSingle('donation_settings'), { realtime: ['donation_settings'] });
  const d = rows[0];
  const qr = d?.verified ? safeUrl(d.qr_image_url) : null;
  const [big, setBig] = useState(false);
  const toast = useToast();

  const save = async () => {
    if (!qr) return;
    try {
      const blob = await (await fetch(qr)).blob();
      downloadFile('QR-Infak-Surau-Al-Mujahideen.png', blob);
    } catch {
      window.open(qr, '_blank', 'noopener');
      toast('Tekan lama pada gambar untuk menyimpan.', 'info');
    }
  };
  const share = async () => {
    const text = `🕌 *Jom Infak, Bersama Mengimarahkan Surau*\nSurau Al-Mujahideen, Residensi Desa Satumas\n${d?.recipient_name ? `Penerima: ${d.recipient_name}\n` : ''}${d?.purpose ? `Tujuan: ${d.purpose}\n` : ''}\nImbas kod QR rasmi di aplikasi:\n${APP_URL()}#/infak`;
    if (qr) {
      try {
        const blob = await (await fetch(qr)).blob();
        const file = new File([blob], 'QR-Infak-Surau-Al-Mujahideen.png', { type: blob.type || 'image/png' });
        if (await nativeShare({ title: 'Jom Infak', text, files: [file] })) return;
      } catch {
        /* teruskan */
      }
    }
    shareWhatsApp(text);
  };

  return (
    <div>
      <PageHeader title="Jom Infak" subtitle="Bersama Mengimarahkan Surau" icon={HandCoins} c={['#fcd34d', '#a16207']} />
      <Card className="relative overflow-hidden text-center">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-gold-100 to-transparent dark:from-gold-700/20" />
        <div className="relative">
          <div className="mx-auto w-48 rounded-2xl bg-white p-2 shadow-sm">
            <LogoSurau />
          </div>
          <h2 className="mt-3 text-xl font-extrabold text-navy-700 dark:text-white">Jom Infak, Bersama Mengimarahkan Surau</h2>
          {qr ? (
            <>
              <button onClick={() => setBig(true)} className="mx-auto mt-4 block w-64 max-w-full rounded-3xl bg-white p-3 shadow-[0_10px_0_#e5c45a,0_20px_30px_-12px_#8a6d18]" aria-label="Besarkan kod QR">
                <img src={qr} alt="Kod QR rasmi sumbangan Surau Al-Mujahideen" className="w-full" />
              </button>
              <p className="mt-4 flex items-center justify-center gap-1 text-sm font-bold text-brand-600 dark:text-brand-200">
                <ShieldCheck size={16} /> Kod QR rasmi — disahkan oleh pentadbir surau
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button className="btn3d gold sm" onClick={() => setBig(true)}>
                  <Maximize2 size={16} /> Besarkan
                </button>
                <button className="btn3d sm" onClick={save}>
                  <Download size={16} /> Simpan
                </button>
                <button className="btn3d navy sm" onClick={share}>
                  <Share2 size={16} /> Kongsi
                </button>
              </div>
            </>
          ) : (
            <div className="clay-inset mx-auto mt-4 max-w-sm p-6">
              <QrCode className="mx-auto text-navy-200" size={80} />
              <p className="mt-2 font-extrabold text-navy-600 dark:text-white">Maklumat sumbangan belum tersedia</p>
              <p className="mt-1 text-sm text-navy-400">Kod QR rasmi akan dipaparkan selepas dimuat naik dan disahkan oleh pentadbir surau. Aplikasi ini tidak menjana kod QR atau nombor akaun.</p>
            </div>
          )}
        </div>
      </Card>

      {d && (
        <Card className="mt-4">
          <p className="mb-2 font-extrabold">Maklumat penerima</p>
          <dl className="grid gap-2 text-sm">
            {d.recipient_name && <Row k="Nama penerima" v={d.recipient_name} />}
            {d.bank_name && <Row k="Bank" v={d.bank_name} />}
            {d.account_number && <Row k="No. akaun" v={d.account_number} />}
            {d.purpose && <Row k="Tujuan sumbangan" v={d.purpose} />}
            {d.notes && <Row k="Catatan" v={d.notes} />}
          </dl>
          {d.updated_at && <p className="mt-2 text-xs text-navy-400">Dikemas kini: {formatISO(d.updated_at)}</p>}
          {!d.verified && <p className="mt-2 text-sm font-bold text-gold-700">Maklumat ini belum disahkan oleh pentadbir.</p>}
        </Card>
      )}

      <Link to="/zakat" className="clay tilt press mt-4 flex items-center gap-3 p-3.5!">
        <span className="icon3d" style={{ width: 46, height: 46, borderRadius: 15, ['--c1' as string]: '#fde68a', ['--c2' as string]: '#b45309' }}>
          <Calculator size={21} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-navy-700 dark:text-white">Bayar zakat? Kira dahulu</span>
          <span className="block text-sm text-navy-500 dark:text-navy-100">Panduan & kalkulator rasmi PPZ-MAIWP</span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-navy-300" />
      </Link>

      <h2 className="mb-2 mt-6 text-lg font-extrabold">🌱 Kelebihan bersedekah</h2>
      <div className="grid gap-3">
        {HADIS_SEDEKAH.map((h) => (
          <Card key={h.src}>
            <Arabic size="text-2xl">{h.ar}</Arabic>
            <p className="mt-1 text-navy-600 dark:text-navy-50">{h.ms}</p>
            <p className="mt-1 text-xs font-semibold text-navy-400">📚 {h.src}</p>
          </Card>
        ))}
      </div>
      <ReviewBadge className="mt-3" text="Terjemahan menunggu semakan" />
      <DataStatus status={status} updatedAt={updatedAt} onRetry={reload} />

      <Modal open={big} onClose={() => setBig(false)} title="Kod QR Infak">
        {qr && <img src={qr} alt="Kod QR rasmi sumbangan" className="mx-auto w-full max-w-md rounded-2xl bg-white p-3" />}
        <p className="mt-2 text-center text-sm text-navy-400">Imbas menggunakan aplikasi perbankan anda. Tingkatkan kecerahan skrin jika perlu.</p>
      </Modal>
    </div>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-3 border-b border-navy-50 pb-1.5 dark:border-navy-600">
    <dt className="text-navy-400">{k}</dt>
    <dd className="text-right font-bold">{v}</dd>
  </div>
);
