import { Link } from 'react-router-dom';
import { BookAudio, ChevronRight, Trophy } from 'lucide-react';
import { PageHeader, ReviewBadge, SectionTitle, Sources } from '../components/ui';
import { HarakatMeter, TeksAr } from '../components/Tajwid';
import { HUKUM_MAD, HURAIAN_HARAKAT, KUMPULAN, SUMBER_TAJWID, type KumpulanMad } from '../data/tajwid';
import { cx } from '../utils/misc';

const HURUF = [
  { h: 'ا', n: 'Alif', s: 'didahului baris atas', e: 'قَا' },
  { h: 'و', n: 'Wau sukun', s: 'didahului baris hadapan', e: 'قُو' },
  { h: 'ي', n: 'Ya sukun', s: 'didahului baris bawah', e: 'قِي' }
];

export const harakatTone = (n: number) => (n >= 6 ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-100' : n >= 4 ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-100' : 'bg-brand-100 text-brand-700 dark:bg-brand-800/50 dark:text-brand-100');

export default function Tajwid() {
  return (
    <div>
      <PageHeader title="Tajwid: Hukum Mad" subtitle="16 hukum mad, contoh ayat & audio bacaan" icon={BookAudio} c={['#5eead4', '#0f766e']} />

      <div className="clay mb-5 overflow-hidden bg-gradient-to-br from-teal-600 to-navy-700 p-5! text-white">
        <p lang="ar" dir="rtl" className="arabic text-2xl text-gold-200">
          وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا
        </p>
        <p className="mt-1 text-sm text-white/85">"…dan bacalah Al-Quran dengan tartil." (al-Muzzammil 73:4)</p>
        <p className="mt-3 text-sm leading-relaxed">
          <b>Mad</b> bermaksud memanjangkan suara pada huruf mad. Ia terbahagi kepada <b>Mad Asli</b> (2 harakat) dan <b>Mad Far'i</b> — mad yang dipanjangkan kerana sebab tertentu seperti hamzah atau sukun.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <ReviewBadge text="Menunggu semakan guru Al-Quran" className="bg-white/90!" />
          <span className="chip bg-white/15 text-white">Riwayat Hafs 'an 'Asim</span>
        </div>
      </div>

      <SectionTitle>🔤 Huruf mad</SectionTitle>
      <div className="grid grid-cols-3 gap-2.5">
        {HURUF.map((h) => (
          <div key={h.n} className="clay tilt p-3 text-center">
            <p className="arabic text-center! text-4xl text-teal-700 dark:text-teal-200">{h.h}</p>
            <p className="text-sm font-extrabold">{h.n}</p>
            <p className="text-[11px] text-navy-400 dark:text-navy-200">{h.s}</p>
            <p className="arabic mt-1 text-center! text-xl text-gold-700 dark:text-gold-200">{h.e}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-navy-500 dark:text-navy-100">
        <b>Huruf lin:</b> <TeksAr t="wau sukun atau ya sukun yang didahului baris atas (ـَوْ) / (ـَيْ) — cth. خَوْف, بَيْت." />
      </p>

      <SectionTitle>⏱️ Ukuran harakat</SectionTitle>
      <p className="mb-2 text-sm text-navy-500 dark:text-navy-100">{HURAIAN_HARAKAT}</p>
      <HarakatMeter values={[2, 4, 5, 6]} />

      <Link to="/ilmu/tajwid/kuiz" className="clay tilt press mt-5 flex items-center gap-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 p-4! text-white">
        <Trophy size={34} className="shrink-0" />
        <div className="flex-1">
          <p className="font-extrabold">Kuiz Kenal Hukum Mad</p>
          <p className="text-sm text-white/85">10 soalan dengan ayat & audio sebenar · dapatkan XP</p>
        </div>
        <ChevronRight />
      </Link>

      {(Object.keys(KUMPULAN) as KumpulanMad[]).map((k) => {
        const g = KUMPULAN[k];
        const list = HUKUM_MAD.filter((m) => m.kumpulan === k);
        return (
          <section key={k}>
            <SectionTitle>
              <span className="mr-2 inline-block size-3 rounded-full align-middle" style={{ background: g.c[1] }} />
              {g.t}
            </SectionTitle>
            <p className="-mt-2 mb-3 text-sm text-navy-400 dark:text-navy-200">{g.d}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((m, i) => (
                <Link key={m.id} to={`/ilmu/tajwid/${m.id}`} className="clay tilt press flex items-center gap-3 p-4 animate-fade-up" style={{ animationDelay: `${i * 35}ms` }}>
                  <span className="icon3d shrink-0 font-extrabold" style={{ width: 52, height: 52, ['--c1' as string]: g.c[0], ['--c2' as string]: g.c[1] }}>
                    {HUKUM_MAD.indexOf(m) + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold leading-tight text-navy-700 dark:text-white">{m.nama}</p>
                    <p className="arabic text-base text-teal-700 dark:text-teal-200" dir="rtl">
                      {m.ar}
                    </p>
                    <p className="line-clamp-2 text-xs text-navy-400 dark:text-navy-200">
                      <TeksAr t={m.ringkas} />
                    </p>
                  </div>
                  <span className={cx('chip shrink-0 text-[11px]', harakatTone(Math.max(...m.harakat)))}>{m.harakat.join('/')}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <SectionTitle>📋 Jadual ringkas</SectionTitle>
      <div className="clay overflow-x-auto p-0!">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="bg-teal-700 text-left text-xs uppercase text-white">
              <th className="px-3 py-2">Hukum</th>
              <th className="px-3 py-2">Sebab / keadaan</th>
              <th className="px-3 py-2">Panjang</th>
            </tr>
          </thead>
          <tbody>
            {HUKUM_MAD.map((m) => (
              <tr key={m.id} className="border-t border-navy-50 dark:border-navy-600">
                <td className="px-3 py-2 font-bold">
                  <Link to={`/ilmu/tajwid/${m.id}`} className="text-teal-700 underline-offset-2 hover:underline dark:text-teal-200">
                    {m.nama}
                  </Link>
                </td>
                <td className="px-3 py-2 text-navy-500 dark:text-navy-100">
                  <TeksAr t={m.ringkas} />
                </td>
                <td className="px-3 py-2 font-semibold">
                  <TeksAr t={m.harakatLabel} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-2xl bg-gold-50 p-3 text-sm text-gold-800 dark:bg-gold-700/20 dark:text-gold-100">
        Huraian ini ringkasan untuk ulang kaji. Tajwid paling baik dipelajari secara <b>talaqqi musyafahah</b> (bersemuka) dengan guru Al-Quran bertauliah. Audio ialah bacaan qari sebenar untuk rujukan pendengaran.
      </div>
      <Sources items={SUMBER_TAJWID} />
    </div>
  );
}
