import { Link } from 'react-router-dom';
import { Calculator, ExternalLink, HandCoins, Phone } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { ASAS_ZAKAT, BAYAR_ZAKAT, JENIS_ZAKAT, KALKULATOR_ZAKAT, PPZ, SEMUA_JENIS, SEMUA_KALKULATOR, type PautanZakat } from '../data/zakat';
import { cx, safeUrl } from '../utils/misc';

function Luar({ p, className, kecil }: { p: PautanZakat; className?: string; kecil?: boolean }) {
  const u = safeUrl(p.url);
  if (!u) return null;
  return (
    <a href={u} target="_blank" rel="noopener noreferrer" className={cx('clay tilt press flex items-center animate-fade-up', kecil ? 'gap-2 p-2.5!' : 'gap-3 p-3.5!', className)}>
      <span className={cx('grid shrink-0 place-items-center rounded-2xl bg-gold-50 dark:bg-navy-700', kecil ? 'size-9 text-xl' : 'size-11 text-2xl')} aria-hidden>
        {p.e}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cx('block font-extrabold leading-snug text-navy-700 dark:text-white', kecil && 'text-sm')}>{p.t}</span>
        {p.d && <span className="block text-xs leading-snug text-navy-500 dark:text-navy-100">{p.d}</span>}
      </span>
      {!kecil && <ExternalLink size={15} className="shrink-0 text-navy-300" aria-hidden />}
      <span className="sr-only">(dibuka di laman PPZ-MAIWP)</span>
    </a>
  );
}

function Tajuk({ e, t, semua }: { e: string; t: string; semua?: string }) {
  return (
    <div className="mb-2 mt-6 flex items-end justify-between gap-2">
      <h2 className="text-lg font-extrabold text-navy-700 dark:text-white">
        {e} {t}
      </h2>
      {semua && (
        <a href={semua} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-brand-600 dark:text-brand-200">
          Lihat semua →
        </a>
      )}
    </div>
  );
}

export default function Zakat() {
  return (
    <div>
      <PageHeader title="Zakat" subtitle="Panduan & kalkulator rasmi PPZ-MAIWP" icon={Calculator} c={['#fcd34d', '#a16207']} />

      <div className="clay mb-2 bg-gradient-to-br from-gold-500 to-brand-700 p-5! text-white">
        <p className="text-xl font-extrabold">Tunaikan zakat, sucikan harta</p>
        <p className="mt-1 text-sm text-white/90">
          Bagi yang bermastautin atau bekerja di Kuala Lumpur, Putrajaya dan Labuan, zakat diuruskan oleh <b>{PPZ.nama}</b>. Kira jumlah zakat anda dan baca panduannya terus di laman rasmi PPZ-MAIWP.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={SEMUA_KALKULATOR} target="_blank" rel="noopener noreferrer" className="btn3d sm" style={{ ['--b' as string]: '#fbbf24', ['--bs' as string]: '#b45309', color: '#3b2600' }}>
            <Calculator size={16} /> Kalkulator zakat
          </a>
          <a href={PPZ.tel} className="btn3d ghost sm">
            <Phone size={15} /> {PPZ.telefon}
          </a>
        </div>
      </div>

      <Tajuk e="🧮" t="Kalkulator zakat" semua={SEMUA_KALKULATOR} />
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {KALKULATOR_ZAKAT.map((p) => (
          <Luar key={p.url} p={p} />
        ))}
      </div>

      <Tajuk e="📘" t="Panduan jenis zakat" semua={SEMUA_JENIS} />
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {JENIS_ZAKAT.map((p) => (
          <Luar key={p.url} p={{ ...p, t: p.t.replace('Zakat ', '') }} kecil />
        ))}
      </div>

      <Tajuk e="📚" t="Asas zakat" />
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {ASAS_ZAKAT.map((p) => (
          <Luar key={p.url} p={p} />
        ))}
      </div>

      <Tajuk e="💳" t="Bayar & semak zakat" />
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {BAYAR_ZAKAT.map((p) => (
          <Luar key={p.url} p={p} />
        ))}
      </div>

      <div className="clay mt-6 p-4 text-sm leading-relaxed text-navy-600 dark:text-navy-100">
        <p>
          ℹ️ Semua pautan di halaman ini dibuka di laman rasmi PPZ-MAIWP (<a href={PPZ.laman} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-700 underline-offset-2 hover:underline dark:text-brand-200">zakat.com.my</a>). Nilai nisab dan kadar zakat fitrah ditetapkan setiap tahun oleh MAIWP, jadi sila rujuk halaman nisab atau kalkulator untuk angka semasa.
        </p>
        <p className="mt-2">
          Surau <b>tidak memungut zakat</b> melalui aplikasi ini, dan aplikasi tidak menyimpan sebarang maklumat kewangan anda. Untuk infak dan sedekah kepada surau, sila ke{' '}
          <Link to="/infak" className="font-bold text-brand-700 underline-offset-2 hover:underline dark:text-brand-200">
            Jom Infak
          </Link>
          .
        </p>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-navy-400">
        <HandCoins size={14} /> Pautan disemak pada 25 Disember 2026.
      </p>
    </div>
  );
}
