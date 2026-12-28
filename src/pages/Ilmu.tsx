import { Link } from 'react-router-dom';
import { CalendarHeart, Compass, BookAudio, Calculator, Moon, Tent, BookHeart, BookMarked, BookOpenText, BookOpen, Clapperboard, HandHeart, Landmark, MoonStar, NotebookText, Scale, ScrollText, Sparkles, CircleDot } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Mascot } from '../components/Illustrations';

const ITEMS = [
  { to: '/ilmu/panduan-solat', t: 'Panduan Solat', d: 'Asas, berjemaah & permasalahan harian', icon: Landmark, c: ['#6ee7b7', '#145a46'] },
  { to: '/ilmu/puasa', t: 'Puasa & Ramadan', d: 'Sejarah, ayat, niat, sunat, kelebihan, amalan, tarawih & doa selepas tarawih', icon: Moon, c: ['#fde68a', '#1e3a5f'] },
  { to: '/tarikh-penting', t: 'Tarikh Penting Islam', d: 'Countdown Israk Mikraj, Nisfu Syaaban, 1 Ramadan, Nuzul al-Quran, hari raya, Maal Hijrah & lain-lain', icon: CalendarHeart, c: ['#c4b5fd', '#6d28d9'] },
  { to: '/kiblat', t: 'Arah Kiblat', d: 'Kompas kiblat dengan GPS, kiraan darjah & semakan Istiwa A‘zam', icon: Compass, c: ['#fde68a', '#9a3412'] },
  { to: '/ilmu/qurban-haji', t: 'Qurban, Haji & Zulhijjah', d: 'Kelebihan 10 awal Zulhijjah, haiwan korban, rukun haji & umrah, platform korban & bank', icon: Tent, c: ['#fcd34d', '#7c2d12'] },
  { to: '/ilmu/solat-sunat', t: 'Solat Sunat Pilihan', d: 'Tatacara 14 solat sunat — tahajjud, taubat, hajat, tasbih, gerhana…', icon: MoonStar, c: ['#a5b4fc', '#4338ca'] },
  { to: '/ilmu/bacaan-solat', t: 'Maksud Bacaan Solat', d: 'Arab, rumi & terjemahan ayat demi ayat', icon: BookMarked, c: ['#7dd3fc', '#0369a1'] },
  { to: '/ilmu/quran', t: 'Al-Quran & Tazkirah', d: 'Ringkasan 114 surah, al-Quran lengkap + terjemahan Melayu, ayat pilihan & tazkirah', icon: BookOpenText, c: ['#6ee7b7', '#145a46'] },
  { to: '/ilmu/surah-pilihan', t: 'Surah Pilihan', d: 'Al-Kahfi, Yasin, as-Sajdah, ar-Rahman, al-Mulk… amalan & kelebihan', icon: BookHeart, c: ['#6ee7b7', '#0f766e'] },
  { to: '/ilmu/tajwid', t: 'Tajwid: Hukum Mad', d: '16 hukum mad, contoh ayat, audio bacaan & kuiz', icon: BookAudio, c: ['#5eead4', '#0f766e'] },
  { to: '/zakat', t: 'Zakat (PPZ-MAIWP)', d: 'Panduan jenis zakat & kalkulator rasmi — pendapatan, simpanan, emas, KWSP, fitrah…', icon: Calculator, c: ['#fde68a', '#b45309'] },
  { to: '/ilmu/fiqh', t: 'Fiqh Harian', d: 'Carian soalan & artikel Mufti WP', icon: Scale, c: ['#a5b4fc', '#4338ca'] },
  { to: '/ilmu/fiqh#video', t: 'Video Ilmu', d: 'Saluran rasmi Jabatan Mufti WP', icon: Clapperboard, c: ['#fca5a5', '#b91c1c'] },
  { to: '/ilmu/hadis-40', t: 'Hadis 40 Imam Nawawi', d: '42 hadis dengan pengajaran & kuiz', icon: ScrollText, c: ['#fde68a', '#b45309'] },
  { to: '/ilmu/zikir-doa', t: 'Zikir & Doa', d: '17 kategori zikir dan doa harian', icon: Sparkles, c: ['#f9a8d4', '#be185d'] },
  { to: '/ilmu/doa-pilihan', t: 'Doa Pilihan', d: 'Selepas solat, rabitah, masuk/keluar surau & tandas, awal/akhir tahun…', icon: HandHeart, c: ['#f9a8d4', '#9d174d'] },
  { to: '/ilmu/tahlil', t: 'Bacaan Tahlil', d: 'Tahlil lengkap & doa arwah, mod bacaan dan pengira', icon: NotebookText, c: ['#c4b5fd', '#6d28d9'] },
  { to: '/ilmu/tasbih', t: 'Tasbih Digital', d: 'Pengira zikir 33 / 100 / tersuai', icon: CircleDot, c: ['#86efac', '#15803d'] }
];

export default function Ilmu() {
  return (
    <div>
      <PageHeader title="Pusat Ilmu" subtitle="Menyuburkan ilmu, memperkukuh amal" icon={BookOpen} back={false} />
      <div className="clay mb-5 flex items-center gap-4 bg-gradient-to-r from-brand-50 to-gold-50 p-4! dark:from-navy-700 dark:to-brand-900">
        <div className="w-20 shrink-0 animate-float">
          <Mascot mood="happy" />
        </div>
        <p className="text-sm font-semibold text-navy-600 dark:text-navy-50">
          Kandungan berpandukan Mazhab Syafie dan pihak berautoriti agama di Malaysia. Untuk persoalan yang kompleks, rujuk Pejabat Mufti atau ustaz bertauliah.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map((i, n) => (
          <Link key={i.to} to={i.to} className="clay tilt press flex items-center gap-4 p-4 animate-fade-up" style={{ animationDelay: `${n * 40}ms` }}>
            <span className="icon3d" style={{ width: 58, height: 58, ['--c1' as string]: i.c[0], ['--c2' as string]: i.c[1] }}>
              <i.icon size={28} />
            </span>
            <div>
              <p className="font-extrabold text-navy-700 dark:text-white">{i.t}</p>
              <p className="text-sm text-navy-400 dark:text-navy-200">{i.d}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
