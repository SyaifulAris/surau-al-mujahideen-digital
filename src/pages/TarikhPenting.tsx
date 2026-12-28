import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, ChevronDown, Compass, ExternalLink, Share2 } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { SenaraiDalil, Senarai } from '../components/IlmuUI';
import { useToast } from '../components/Feedback';
import { useNow } from '../hooks/useNow';
import { baki, senaraiAcara, useTakwimHijri, type Acara } from '../hooks/useTarikhPenting';
import { NOTA_TARIKH } from '../data/tarikhPenting';
import { dateKey, formatHijri, formatISO, formatTarikh, klParts, pad } from '../utils/date';
import { bezaHari, masihiKeHijri } from '../utils/hijri';
import { APP_URL, nativeShare, shareWhatsApp } from '../utils/share';
import { cx } from '../utils/misc';

const hijriTeks = (a: Acara) => (a.hijri ? formatHijri(`${a.hijri.y}-${pad(a.hijri.m)}-${pad(a.hijri.d)}`) : '');

export function labelHari(n: number) {
  return n <= 0 ? 'Hari ini' : n === 1 ? 'Esok' : `${n} hari lagi`;
}

export default function TarikhPenting() {
  const now = useNow(1000);
  const hariIni = dateKey(klParts(now));
  const takwim = useTakwimHijri();
  const senarai = useMemo(() => senaraiAcara(takwim, hariIni, now.getTime()), [takwim, hariIni, Math.floor(now.getTime() / 60000)]); // eslint-disable-line react-hooks/exhaustive-deps
  const [buka, setBuka] = useState<string | null>(null);
  const toast = useToast();
  const hIni = masihiKeHijri(takwim, hariIni);
  const utama = senarai[0];

  const kongsi = async (a: Acara) => {
    const n = bezaHari(hariIni, a.tarikh);
    const teks = `${a.e} ${a.nama} — ${formatTarikh(a.tarikh, { hari: true })}${a.hijri ? ` (${hijriTeks(a)})` : ''}. ${n <= 0 ? 'Hari ini!' : `Lagi ${n} hari!`}\n\nCountdown tarikh penting Islam: Surau Al-Mujahideen Digital\n${APP_URL()}#/tarikh-penting`;
    if (!(await nativeShare({ title: a.nama, text: teks }))) shareWhatsApp(teks);
    else toast('Dikongsi ✅');
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Tarikh Penting Islam" subtitle="Countdown ikut takwim rasmi JAKIM" icon={CalendarHeart} c={['#c4b5fd', '#6d28d9']} />

      {hIni && (
        <div className="flex flex-wrap gap-2">
          <span className="chip bg-white text-navy-600 shadow-sm dark:bg-navy-800 dark:text-white">📅 {formatTarikh(hariIni, { hari: true })}</span>
          <span className="chip bg-gold-100 text-gold-700 shadow-sm dark:bg-gold-700/30 dark:text-gold-100">
            🌙 {formatHijri(`${hIni.y}-${pad(hIni.m)}-${pad(hIni.d)}`)}
            {!hIni.rasmi && ' (anggaran)'}
          </span>
        </div>
      )}

      {utama && <Hero a={utama} now={now.getTime()} hariIni={hariIni} onButiran={() => { setBuka(utama.kunci); setTimeout(() => document.getElementById(utama.kunci)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }} onKongsi={() => kongsi(utama)} />}

      <h2 className="px-1 text-lg font-extrabold text-navy-700 dark:text-white">🗓️ Akan datang</h2>
      <div className="space-y-3">
        {senarai.map((a, i) => (
          <ItemAcara key={a.kunci} a={a} hariIni={hariIni} buka={buka === a.kunci} onToggle={() => setBuka(buka === a.kunci ? null : a.kunci)} onKongsi={() => kongsi(a)} delay={i * 30} />
        ))}
      </div>

      <section className="clay p-4 text-sm">
        <p className="mb-2 font-extrabold text-navy-700 dark:text-white">ℹ️ Nota tarikh</p>
        <Senarai items={NOTA_TARIKH} />
        <p className="mt-3 text-xs text-navy-400">
          Data: {takwim.sumber} · dikemas kini {formatISO(takwim.diambil)} · liputan rasmi hingga {formatTarikh(takwim.hingga)}.{' '}
          <a href={takwim.sumberUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-bold text-brand-600 underline dark:text-brand-200">
            e-Solat JAKIM <ExternalLink size={12} />
          </a>
        </p>
      </section>
    </div>
  );
}

function Hero({ a, now, hariIni, onButiran, onKongsi }: { a: Acara; now: number; hariIni: string; onButiran: () => void; onKongsi: () => void }) {
  const b = baki(a.sasaran - now);
  const hariIniAcara = a.tarikh === hariIni && !a.istiwa;
  const lalu = a.sasaran <= now;
  return (
    <section className="clay relative overflow-hidden p-0! text-white animate-fade-up" style={{ background: `linear-gradient(135deg, ${a.c[0]}, ${a.c[1]})` }}>
      <div className="pointer-events-none absolute -right-6 -top-6 text-[120px] opacity-20 select-none">{a.e}</div>
      <div className="relative p-5">
        <p className="text-xs font-extrabold uppercase tracking-widest text-white/80">Seterusnya</p>
        <div className="mt-1 flex items-center gap-3">
          <span className="text-5xl drop-shadow animate-float">{a.e}</span>
          <div className="min-w-0">
            <h2 className="text-2xl font-extrabold leading-tight drop-shadow-sm">{a.nama}</h2>
            <p className="text-sm font-semibold text-white/90">
              {formatTarikh(a.tarikh, { hari: true })}
              {a.hijri && ` · ${hijriTeks(a)}`}
              {a.istiwa && ` · ${a.istiwa.masaTeks}`}
            </p>
          </div>
        </div>

        {hariIniAcara || (a.istiwa && lalu) ? (
          <p className="mt-4 rounded-2xl bg-white/20 p-3 text-center text-xl font-extrabold backdrop-blur">🎉 {a.istiwa ? 'Sedang berlaku sekarang!' : 'Hari ini!'}</p>
        ) : (
          <div className="mt-4 grid grid-cols-4 gap-2" role="timer" aria-live="off" aria-label={`${b.hari} hari ${b.jam} jam ${b.minit} minit lagi`}>
            {[
              [b.hari, 'Hari'],
              [b.jam, 'Jam'],
              [b.minit, 'Minit'],
              [b.saat, 'Saat']
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/25 px-1 py-2 text-center shadow-[inset_0_-4px_0_rgba(0,0,0,0.12)] backdrop-blur">
                <p className="text-3xl font-extrabold tabular-nums leading-none sm:text-4xl">{String(n).padStart(2, '0')}</p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-white/85">{l}</p>
              </div>
            ))}
          </div>
        )}

        {a.malamTarikh && a.p?.malam && (
          <p className="mt-3 text-sm font-semibold text-white/95">🌙 {a.p.malam}: {formatTarikh(a.malamTarikh, { hari: true })}, selepas Maghrib</p>
        )}
        <Lencana a={a} terang />
        <div className="mt-4 flex gap-2">
          <button onClick={onButiran} className="press flex-1 rounded-2xl bg-white px-4 py-2.5 text-sm font-extrabold text-navy-700 shadow">
            Butiran & amalan
          </button>
          <button onClick={onKongsi} className="press grid size-11 place-items-center rounded-2xl bg-white/25 backdrop-blur" aria-label="Kongsi">
            <Share2 size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Lencana({ a, terang }: { a: Acara; terang?: boolean }) {
  const kelas = terang ? 'bg-white/25 text-white' : '';
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {a.p?.cuti && <span className={cx('chip text-[11px]', kelas || 'bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-100')}>🏖️ Cuti umum (WP KL)</span>}
      {a.p?.rukyah && <span className={cx('chip text-[11px]', kelas || 'bg-gold-100 text-gold-700 dark:bg-gold-700/30 dark:text-gold-100')}>🔭 Tertakluk pengisytiharan rasmi</span>}
      {!a.rasmi && !a.istiwa && <span className={cx('chip text-[11px]', kelas || 'bg-navy-100 text-navy-600 dark:bg-navy-700 dark:text-navy-100')}>≈ Tarikh anggaran</span>}
      {a.istiwa && <span className={cx('chip text-[11px]', kelas || 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-100')}>🧭 Semak arah kiblat</span>}
    </div>
  );
}

function ItemAcara({ a, hariIni, buka, onToggle, onKongsi, delay }: { a: Acara; hariIni: string; buka: boolean; onToggle: () => void; onKongsi: () => void; delay: number }) {
  const n = bezaHari(hariIni, a.tarikh);
  const p = a.p;
  return (
    <article id={a.kunci} className="clay scroll-mt-24 overflow-hidden p-0! animate-fade-up" style={{ animationDelay: `${Math.min(delay, 300)}ms` }}>
      <button onClick={onToggle} className="press flex w-full items-center gap-3 p-3.5 text-left" aria-expanded={buka}>
        <span className="icon3d shrink-0 text-2xl" style={{ width: 52, height: 52, borderRadius: 18, ['--c1' as string]: a.c[0], ['--c2' as string]: a.c[1] }}>
          {a.e}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold leading-tight text-navy-700 dark:text-white">{a.nama}</span>
          <span className="block text-xs font-semibold text-navy-400 dark:text-navy-200">
            {formatTarikh(a.tarikh, { hari: true, pendek: true })}
            {a.hijri && ` · ${hijriTeks(a)}`}
            {!a.rasmi && !a.istiwa && ' ≈'}
          </span>
        </span>
        <span className={cx('shrink-0 rounded-2xl px-2.5 py-1.5 text-center text-xs font-extrabold', n <= 1 ? 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-100' : 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100')}>
          {n > 1 ? (
            <>
              <span className="block text-lg leading-none">{n}</span>hari
            </>
          ) : (
            labelHari(n)
          )}
        </span>
        <ChevronDown size={18} className={cx('shrink-0 text-navy-300 transition', buka && 'rotate-180')} />
      </button>

      {buka && (
        <div className="space-y-3 border-t border-navy-50 p-4 text-sm dark:border-navy-600">
          <Lencana a={a} />
          {p && (
            <>
              <p className="leading-relaxed text-navy-600 dark:text-navy-100">{p.ringkas}</p>
              {a.malamTarikh && p.malam && (
                <p className="rounded-2xl bg-indigo-50 p-2.5 font-semibold text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-100">
                  🌙 {p.malam}: {formatTarikh(a.malamTarikh, { hari: true })}, selepas Maghrib
                </p>
              )}
              {p.amalan && (
                <div>
                  <p className="mb-1 font-extrabold text-navy-700 dark:text-white">💎 Amalan</p>
                  <Senarai items={p.amalan} tanda="✓" />
                </div>
              )}
              {p.dalil && (
                <div>
                  <p className="mb-1 font-extrabold text-navy-700 dark:text-white">📚 Dalil</p>
                  <SenaraiDalil dalil={p.dalil} />
                </div>
              )}
              {p.nota && <p className="rounded-2xl bg-amber-50 p-2.5 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100">⚠️ {p.nota}</p>}
            </>
          )}
          {a.istiwa && (
            <>
              <p className="leading-relaxed text-navy-600 dark:text-navy-100">
                Matahari berada tegak di atas Kaabah ({a.istiwa.masaTeks} waktu Malaysia). Bayang-bayang objek yang tegak lurus akan menunjuk ke arah yang <b>bertentangan</b> dengan kiblat — cara semula jadi untuk menyemak arah kiblat di rumah.
              </p>
              <Senarai
                tanda="✓"
                items={['Pacak kayu atau tiang lurus secara tegak (90°) di tempat yang terkena cahaya matahari', 'Selaraskan jam dengan waktu rasmi (SIRIM) dan tunggu masa yang ditetapkan', 'Tandakan garisan bayang-bayang; arah kiblat ialah arah bertentangan dengan bayang', 'Masa tepat diumumkan oleh JAKIM setiap tahun']}
              />
              <Link to="/kiblat" className="press inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 px-3 py-2 font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-100">
                <Compass size={16} /> Buka kompas kiblat
              </Link>
            </>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {p?.pautan?.map((l) => (
              <Link key={l.to} to={l.to} className="press rounded-2xl bg-brand-50 px-3 py-2 text-xs font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">
                {l.label} →
              </Link>
            ))}
            <button onClick={onKongsi} className="press inline-flex items-center gap-1 rounded-2xl bg-navy-50 px-3 py-2 text-xs font-bold text-navy-600 dark:bg-navy-700 dark:text-navy-100">
              <Share2 size={14} /> Kongsi
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
