import { useEffect, useState } from 'react';
import { ISTIWA_AZAM, PERISTIWA, type IstiwaAzam, type Peristiwa } from '../data/tarikhPenting';
import type { TakwimHijri } from '../data/takwimHijri';
import { addDays, klEpoch, parseKey } from '../utils/date';
import { bezaHari, hijriKeMasihi, masihiKeHijri, muatTakwim, takwimSemasa } from '../utils/hijri';

export interface Acara {
  kunci: string; // unik (id + tarikh)
  id: string;
  nama: string;
  e: string;
  c: [string, string];
  tarikh: string; // YYYY-MM-DD (Masihi)
  masa: string; // HH:MM sasaran countdown
  sasaran: number; // epoch ms
  hijri?: { y: number; m: number; d: number };
  rasmi: boolean; // false = tarikh anggaran (di luar data takwim JAKIM)
  malamTarikh?: string; // tarikh Masihi malamnya (selepas Maghrib)
  p?: Peristiwa;
  istiwa?: IstiwaAzam;
}

const lompat = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** Senarai acara dari hari ini hingga `hadHari` ke hadapan, disusun mengikut masa */
export function senaraiAcara(t: TakwimHijri, hariIni: string, sekarang = Date.now(), hadHari = 400): Acara[] {
  const out: Acara[] = [];
  const h = masihiKeHijri(t, hariIni);
  const tahunH = h?.y ?? 1448;
  for (let y = tahunH - 1; y <= tahunH + 2; y++) {
    for (const p of PERISTIWA) {
      const r = hijriKeMasihi(t, y, p.bulan, p.hari);
      if (!r || r.tarikh < hariIni || bezaHari(hariIni, r.tarikh) > hadHari) continue;
      out.push({
        kunci: `${p.id}-${r.tarikh}`,
        id: p.id,
        nama: p.nama,
        e: p.e,
        c: p.c,
        tarikh: r.tarikh,
        masa: '00:00',
        sasaran: klEpoch(r.tarikh, '00:00'),
        hijri: { y, m: p.bulan, d: p.hari },
        rasmi: r.rasmi,
        malamTarikh: p.malam ? addDays(r.tarikh, -1) : undefined,
        p
      });
    }
  }
  const tahunM = parseKey(hariIni).y;
  for (let y = tahunM; y <= tahunM + 1; y++) {
    for (const s of ISTIWA_AZAM) {
      const tarikh = `${y}-${String(s.bulan).padStart(2, '0')}-${String(lompat(y) ? s.hariLompat : s.hari).padStart(2, '0')}`;
      const sasaran = klEpoch(tarikh, s.masa);
      // kekalkan sehingga 15 minit selepas waktu semakan
      if (sasaran + 15 * 60000 < sekarang || bezaHari(hariIni, tarikh) > hadHari) continue;
      out.push({ kunci: `${s.id}-${tarikh}`, id: s.id, nama: s.nama, e: '☀️', c: ['#fde047', '#ca8a04'], tarikh, masa: s.masa, sasaran, rasmi: false, istiwa: s });
    }
  }
  return out.sort((a, b) => a.sasaran - b.sasaran);
}

/** Takwim Hijrah: salinan pada peranti dahulu, kemudian versi terkini daripada pelayan */
export function useTakwimHijri() {
  const [t, setT] = useState<TakwimHijri>(takwimSemasa);
  useEffect(() => {
    let aktif = true;
    muatTakwim().then((x) => aktif && setT(x));
    return () => {
      aktif = false;
    };
  }, []);
  return t;
}

/** Baki masa dalam hari/jam/minit/saat */
export function baki(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { hari: Math.floor(s / 86400), jam: Math.floor((s % 86400) / 3600), minit: Math.floor((s % 3600) / 60), saat: s % 60 };
}
