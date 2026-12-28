import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useNow } from '../hooks/useNow';
import { baki, senaraiAcara, useTakwimHijri } from '../hooks/useTarikhPenting';
import { arahKiblat, LOKASI_LALAI, mataAngin } from '../utils/kiblat';
import { dateKey, formatTarikh, klParts } from '../utils/date';
import { bezaHari } from '../utils/hijri';

/** Dua kad kecil di halaman Utama: countdown tarikh penting Islam & arah kiblat */
export function KadPintasIslam() {
  const now = useNow(30000);
  const hariIni = dateKey(klParts(now));
  const takwim = useTakwimHijri();
  const seterus = useMemo(() => senaraiAcara(takwim, hariIni, now.getTime()).find((a) => !a.istiwa), [takwim, hariIni, now]);
  const kiblat = arahKiblat(LOKASI_LALAI.lat, LOKASI_LALAI.lng);
  const n = seterus ? bezaHari(hariIni, seterus.tarikh) : 0;
  const b = seterus ? baki(seterus.sasaran - now.getTime()) : null;

  return (
    <section className="grid grid-cols-2 gap-3" aria-label="Tarikh penting & arah kiblat">
      <Link to="/tarikh-penting" className="clay tilt press relative overflow-hidden p-3.5! text-white" style={seterus ? { background: `linear-gradient(135deg, ${seterus.c[0]}, ${seterus.c[1]})` } : undefined}>
        <span className="pointer-events-none absolute -right-3 -top-3 text-6xl opacity-25 select-none">{seterus?.e || '🌙'}</span>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/85">Tarikh penting</p>
        {seterus ? (
          <>
            <p className="mt-0.5 line-clamp-2 text-[15px] font-extrabold leading-tight drop-shadow-sm">
              {seterus.e} {seterus.nama}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold leading-none drop-shadow-sm">{n <= 0 ? 'Hari ini!' : n === 1 ? 'Esok' : `${n} hari`}</p>
            {n > 0 && b && n <= 1 && <p className="text-[11px] font-bold text-white/90">{b.jam} jam {b.minit} minit lagi</p>}
            <p className="mt-1 text-[11px] font-semibold text-white/90">{formatTarikh(seterus.tarikh, { pendek: true })}</p>
          </>
        ) : (
          <p className="mt-1 font-extrabold">Lihat kalendar Islam</p>
        )}
      </Link>
      <Link to="/kiblat" className="clay tilt press relative overflow-hidden bg-gradient-to-br from-amber-300 to-orange-700 p-3.5! text-white">
        <span className="pointer-events-none absolute -right-2 -top-2 text-6xl opacity-25 select-none">🧭</span>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/85">Arah kiblat</p>
        <p className="mt-0.5 text-[15px] font-extrabold leading-tight drop-shadow-sm">🕋 Kompas Kiblat</p>
        <p className="mt-1.5 text-2xl font-extrabold leading-none drop-shadow-sm">{kiblat.toFixed(1)}°</p>
        <p className="mt-1 text-[11px] font-semibold text-white/90">{mataAngin(kiblat)} · tekan untuk kompas</p>
      </Link>
    </section>
  );
}
