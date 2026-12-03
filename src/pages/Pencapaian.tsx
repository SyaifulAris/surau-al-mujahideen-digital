import { useRef, useState } from 'react';
import { Award, Download, Trophy } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { BADGES, LEVEL_NAMES, LEVEL_XP } from '../data/permainan';
import { useProgress } from '../hooks/useProgress';
import { GAMES } from './Permainan';
import { cx, asset } from '../utils/misc';
import { formatTarikh, todayKey } from '../utils/date';
import { downloadFile } from '../utils/ics';

export default function Pencapaian() {
  const { p, level } = useProgress();
  const [name, setName] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);

  const makeCert = async () => {
    const c = canvas.current!;
    const ctx = c.getContext('2d')!;
    const W = 1600, H = 1130;
    c.width = W;
    c.height = H;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#FAF8F2');
    g.addColorStop(1, '#eef7f2');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#145A46';
    ctx.lineWidth = 18;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 5;
    ctx.strokeRect(70, 70, W - 140, H - 140);
    try {
      const img = new Image();
      img.src = asset('images/logo-surau.png');
      await img.decode();
      const w = 460, h = (img.height / img.width) * w;
      ctx.drawImage(img, (W - w) / 2, 110, w, h);
    } catch {
      /* logo tidak dimuatkan */
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#145A46';
    ctx.font = '800 64px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SIJIL PENYERTAAN', W / 2, 400);
    ctx.fillStyle = '#142C44';
    ctx.font = '500 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Dengan ini diakui bahawa', W / 2, 470);
    ctx.fillStyle = '#8a6d18';
    ctx.font = '800 72px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(name.trim() || 'Pelajar Cilik', W / 2, 570);
    ctx.fillStyle = '#142C44';
    ctx.font = '500 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('telah menyertai program pembelajaran interaktif', W / 2, 640);
    ctx.fillText('Surau Al-Mujahideen Digital', W / 2, 690);
    ctx.font = '700 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#145A46';
    ctx.fillText(`Tahap ${level.index}: ${level.name} · ${p.xp} XP · ${p.badges.length} lencana`, W / 2, 780);
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#4d6f93';
    ctx.fillText(formatTarikh(todayKey()), W / 2, 850);
    ctx.font = 'italic 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Sijil ini menghargai usaha belajar — bukan ukuran pahala atau keimanan.', W / 2, 960);
    ctx.fillText('Mengimarahkan Surau, Menyuburkan Ilmu, Membina Ummah.', W / 2, 1000);
    c.toBlob((b) => b && downloadFile('Sijil-Surau-Al-Mujahideen.png', b), 'image/png');
  };

  return (
    <div>
      <PageHeader title="Pencapaian Saya" subtitle="Disimpan pada peranti ini sahaja" icon={Trophy} c={['#c4b5fd', '#6d28d9']} />
      <Card className="mb-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-navy-400">Tahap {level.index}</p>
            <p className="text-2xl font-extrabold text-brand-700 dark:text-brand-100">{level.name}</p>
          </div>
          <p className="text-3xl font-extrabold text-gold-600">{p.xp} XP</p>
        </div>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-navy-50 dark:bg-navy-800">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-gold-400" style={{ width: `${level.pct}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {LEVEL_NAMES.map((n, i) => (
            <span key={n} className={cx('chip', i < level.index ? 'bg-brand-100 text-brand-700 dark:bg-brand-800 dark:text-brand-100' : 'bg-navy-50 text-navy-300 dark:bg-navy-800')}>
              {LEVEL_XP[i]} · {n}
            </span>
          ))}
        </div>
      </Card>
      <h2 className="mb-2 flex items-center gap-2 text-lg font-extrabold">
        <Award className="text-gold-500" /> Lencana
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BADGES.map((b) => {
          const got = p.badges.includes(b.id);
          return (
            <div key={b.id} className={cx('clay flex flex-col items-center p-4 text-center', !got && 'opacity-55 grayscale')}>
              <span className="icon3d mb-2 text-3xl" style={{ width: 64, height: 64, ['--c1' as string]: b.warna[0], ['--c2' as string]: b.warna[1] }}>
                {got ? b.icon : '🔒'}
              </span>
              <p className="text-sm font-extrabold">{b.nama}</p>
              <p className="text-[11px] text-navy-400">{b.syarat}</p>
            </div>
          );
        })}
      </div>
      <h2 className="mb-2 mt-6 text-lg font-extrabold">📊 Rekod permainan</h2>
      <Card>
        <ul className="divide-y divide-navy-50 dark:divide-navy-600">
          {GAMES.map((g) => {
            const r = p.records[g.to.split('/').pop()!];
            return (
              <li key={g.to} className="flex items-center gap-3 py-2.5">
                <span className="text-2xl">{g.e}</span>
                <span className="flex-1 font-semibold">{g.t}</span>
                <span className="text-sm text-navy-400">{r ? `Terbaik ${r.best}% · ${r.plays}× main` : 'Belum dimain'}</span>
              </li>
            );
          })}
        </ul>
      </Card>
      <h2 className="mb-2 mt-6 text-lg font-extrabold">🎓 Sijil penyertaan digital</h2>
      <Card>
        <label className="label" htmlFor="nm">
          Nama pada sijil (tidak disimpan)
        </label>
        <input id="nm" className="input" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} placeholder="cth: Adik Aisyah" />
        <button className="btn3d gold mt-3 w-full" onClick={makeCert}>
          <Download size={18} /> Muat turun sijil (PNG)
        </button>
        <p className="mt-2 text-xs text-navy-400">Nama hanya digunakan untuk menjana sijil pada peranti ini dan tidak dihantar atau disimpan.</p>
        <canvas ref={canvas} className="hidden" />
      </Card>
    </div>
  );
}
