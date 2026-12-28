import { Link } from 'react-router-dom';
import { CalendarHeart, Compass, Calculator, ChevronRight, Ellipsis, HandCoins, Lock, MessageSquareText, Settings, Smartphone, Sparkles, ScrollText, Trophy, CalendarRange, CircleDot } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { LogoPair } from '../components/Logos';

const ITEMS = [
  { to: '/kiblat', t: 'Arah Kiblat (Kompas)', icon: Compass, c: ['#fcd34d', '#7c2d12'] },
  { to: '/tarikh-penting', t: 'Tarikh Penting Islam (Countdown)', icon: CalendarHeart, c: ['#c4b5fd', '#6d28d9'] },
  { to: '/ilmu/hadis-40', t: 'Hadis 40', icon: ScrollText, c: ['#fde68a', '#b45309'] },
  { to: '/ilmu/zikir-doa', t: 'Zikir & Doa', icon: Sparkles, c: ['#f9a8d4', '#be185d'] },
  { to: '/ilmu/tasbih', t: 'Tasbih Digital', icon: CircleDot, c: ['#86efac', '#15803d'] },
  { to: '/waktu-solat', t: 'Jadual Waktu Solat Bulanan', icon: CalendarRange, c: ['#a5b4fc', '#3730a3'] },
  { to: '/infak', t: 'Jom Infak', icon: HandCoins, c: ['#fcd34d', '#a16207'] },
  { to: '/zakat', t: 'Zakat — Panduan & Kalkulator (PPZ-MAIWP)', icon: Calculator, c: ['#fde68a', '#b45309'] },
  { to: '/aduan', t: 'Aduan & Cadangan', icon: MessageSquareText, c: ['#93c5fd', '#1d4ed8'] },
  { to: '/pencapaian', t: 'Pencapaian Saya', icon: Trophy, c: ['#c4b5fd', '#6d28d9'] },
  { to: '/tetapan', t: 'Tetapan Aplikasi', icon: Settings, c: ['#cbd5e1', '#334155'] },
  { to: '/pasang', t: 'Panduan Pemasangan', icon: Smartphone, c: ['#6ee7b7', '#145a46'] },
  { to: '/admin', t: 'Login Pendaftar', icon: Lock, c: ['#94a3b8', '#142c44'] }
];

export default function Lagi() {
  return (
    <div>
      <PageHeader title="Lagi" icon={Ellipsis} c={['#cbd5e1', '#334155']} back={false} />
      <div className="clay divide-y divide-navy-50 p-2! dark:divide-navy-600">
        {ITEMS.map((i) => (
          <Link key={i.to} to={i.to} className="press flex items-center gap-3 rounded-2xl p-3 hover:bg-navy-50/60 dark:hover:bg-navy-600/40">
            <span className="icon3d" style={{ width: 44, height: 44, borderRadius: 15, ['--c1' as string]: i.c[0], ['--c2' as string]: i.c[1] }}>
              <i.icon size={21} />
            </span>
            <span className="flex-1 font-bold">{i.t}</span>
            <ChevronRight className="text-navy-300" />
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-col items-center gap-2 text-center text-xs text-navy-400">
        <LogoPair compact />
        <p>Surau Al-Mujahideen Digital · versi 1.0.0</p>
        <p>Tiada iklan · tiada pembelian dalam aplikasi · tiada pendaftaran untuk jemaah</p>
      </div>
    </div>
  );
}
