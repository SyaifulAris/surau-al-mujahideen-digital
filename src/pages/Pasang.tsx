import { Download, MoreVertical, PlusSquare, Share, Smartphone, CheckCircle2 } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { useInstallPrompt, usePlatform } from '../hooks/useInstall';
import { cx } from '../utils/misc';
import { APP_URL } from '../utils/share';

export default function Pasang() {
  const { ios, android, standalone } = usePlatform();
  const { canInstall, install } = useInstallPrompt();
  return (
    <div>
      <PageHeader title="Pasang Aplikasi" subtitle="Tambah ke skrin utama telefon anda" icon={Smartphone} />
      {standalone ? (
        <Card className="flex items-center gap-3 bg-brand-50 dark:bg-brand-900/40">
          <CheckCircle2 className="text-brand-500" size={32} />
          <p className="font-bold">Alhamdulillah! Aplikasi sudah dipasang pada peranti ini.</p>
        </Card>
      ) : (
        canInstall && (
          <Card className="mb-4 text-center">
            <p className="mb-3 font-bold">Peranti anda menyokong pemasangan terus.</p>
            <button className="btn3d w-full text-lg" onClick={install}>
              <Download /> Pasang Sekarang
            </button>
          </Card>
        )
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card className={cx(ios && 'ring-2 ring-gold-400')}>
          <p className="mb-3 text-lg font-extrabold">🍎 iPhone / iPad (Safari)</p>
          <ol className="space-y-3 text-sm">
            <Step n={1}>Buka pautan aplikasi menggunakan pelayar <b>Safari</b>.</Step>
            <Step n={2}>
              Tekan butang <b>Kongsi</b> <Share className="inline" size={16} /> di bahagian bawah skrin.
            </Step>
            <Step n={3}>
              Pilih <b>Add to Home Screen / Tambah ke Skrin Utama</b> <PlusSquare className="inline" size={16} />.
            </Step>
            <Step n={4}>
              Tekan <b>Add / Tambah</b>. Ikon Surau Al-Mujahideen akan muncul di skrin utama.
            </Step>
          </ol>
        </Card>
        <Card className={cx(android && 'ring-2 ring-gold-400')}>
          <p className="mb-3 text-lg font-extrabold">🤖 Android (Chrome)</p>
          <ol className="space-y-3 text-sm">
            <Step n={1}>Buka pautan aplikasi menggunakan <b>Google Chrome</b>.</Step>
            <Step n={2}>
              Tekan menu <MoreVertical className="inline" size={16} /> di penjuru kanan atas.
            </Step>
            <Step n={3}>
              Pilih <b>Install app / Pasang aplikasi</b> atau <b>Add to Home screen</b>.
            </Step>
            <Step n={4}>Sahkan pemasangan. Aplikasi boleh dibuka seperti aplikasi biasa.</Step>
          </ol>
        </Card>
      </div>
      <Card className="mt-4 text-sm">
        <p className="font-bold">Pautan aplikasi untuk dikongsi:</p>
        <p className="mt-1 break-all rounded-xl bg-navy-50 p-2 font-mono text-xs dark:bg-navy-800">{APP_URL()}</p>
        <p className="mt-2 text-navy-400">Selepas dipasang, waktu solat, hadis, panduan dan permainan boleh dibuka walaupun tanpa internet (kandungan terpilih). Pengumuman dan jadual imam memerlukan internet untuk dikemas kini.</p>
      </Card>
    </div>
  );
}

const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <li className="flex gap-3">
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-extrabold text-white">{n}</span>
    <span className="pt-0.5">{children}</span>
  </li>
);
