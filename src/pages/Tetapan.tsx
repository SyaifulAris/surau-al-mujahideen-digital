import { Moon, Settings, Sun, SunMoon, Type, Vibrate, Eye, Sparkles, Trash2, RefreshCw } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { NotifikasiSolat } from '../components/NotifikasiSolat';
import { useSettings, type Theme } from '../hooks/useSettings';
import { useProgress } from '../hooks/useProgress';
import { useToast } from '../components/Feedback';
import { cx } from '../utils/misc';

const SIZES = [
  { v: 1, l: 'Biasa' },
  { v: 1.125, l: 'Besar' },
  { v: 1.25, l: 'Lebih besar' },
  { v: 1.375, l: 'Paling besar' }
];

export default function Tetapan() {
  const { settings, update } = useSettings();
  const { reset } = useProgress();
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Tetapan Aplikasi" icon={Settings} c={['#cbd5e1', '#334155']} />
      <div className="grid gap-4">
        <NotifikasiSolat />
        <Card>
          <p className="mb-3 font-extrabold">Tema paparan</p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['light', 'Cerah', Sun],
                ['dark', 'Gelap', Moon],
                ['auto', 'Ikut peranti', SunMoon]
              ] as [Theme, string, typeof Sun][]
            ).map(([v, l, I]) => (
              <button key={v} onClick={() => update({ theme: v })} className={cx('btn3d sm flex-col py-3!', settings.theme !== v && 'ghost')}>
                <I size={20} /> {l}
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <p className="mb-1 flex items-center gap-2 font-extrabold">
            <Type size={19} /> Saiz tulisan
          </p>
          <p className="mb-3 text-sm text-navy-400">Sesuai untuk warga emas dan mereka yang memerlukan tulisan lebih besar.</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SIZES.map((s) => (
              <button key={s.v} onClick={() => update({ fontScale: s.v })} className={cx('btn3d sm', settings.fontScale !== s.v && 'ghost')}>
                <span style={{ fontSize: `${s.v}em` }}>Aa</span> {s.l}
              </button>
            ))}
          </div>
          <p className="arabic mt-3 text-2xl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        </Card>
        <Card className="grid gap-3">
          <Toggle icon={Eye} label="Papar transliterasi Rumi" on={settings.showRumi} set={(v) => update({ showRumi: v })} />
          <Toggle icon={Vibrate} label="Getaran (tasbih & permainan)" on={settings.haptics} set={(v) => update({ haptics: v })} />
          <Toggle icon={Sparkles} label="Kurangkan animasi" on={settings.reduceMotion} set={(v) => update({ reduceMotion: v })} />
        </Card>
        <Card>
          <p className="mb-2 font-extrabold">Data pada peranti ini</p>
          <p className="mb-3 text-sm text-navy-400">Skor permainan, lencana, hadis kegemaran dan bacaan terakhir disimpan pada peranti ini sahaja.</p>
          <div className="flex flex-wrap gap-2">
            <button
              className="btn3d red sm"
              onClick={() => {
                if (confirm('Padam semua skor, XP dan lencana pada peranti ini?')) {
                  reset();
                  toast('Kemajuan pembelajaran telah dipadam.');
                }
              }}
            >
              <Trash2 size={16} /> Padam kemajuan
            </button>
            <button
              className="btn3d ghost sm"
              onClick={async () => {
                try {
                  const keys = await caches.keys();
                  await Promise.all(keys.map((k) => caches.delete(k)));
                } catch {
                  /* tidak disokong */
                }
                window.location.reload();
              }}
            >
              <RefreshCw size={16} /> Kemas kini aplikasi
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Toggle({ icon: I, label, on, set }: { icon: typeof Eye; label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <I size={20} className="text-brand-500" />
      <span className="flex-1 font-semibold">{label}</span>
      <button role="switch" aria-checked={on} onClick={() => set(!on)} className={cx('relative h-8 w-14 rounded-full transition', on ? 'bg-brand-500' : 'bg-navy-200 dark:bg-navy-600')}>
        <span className={cx('absolute top-1 size-6 rounded-full bg-white shadow transition-all', on ? 'left-7' : 'left-1')} />
      </button>
    </label>
  );
}
