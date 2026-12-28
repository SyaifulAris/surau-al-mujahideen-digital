import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, LocateFixed, MapPin, RotateCw } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { Senarai } from '../components/IlmuUI';
import { ISTIWA_AZAM } from '../data/tarikhPenting';
import { arahKiblat, bezaSudut, darjahMinit, huraiDariBarat, jarakKaabah, LOKASI_LALAI, mataAngin } from '../utils/kiblat';
import { dateKey, formatTarikh, klParts } from '../utils/date';
import { cx, vibrate } from '../utils/misc';

type StatusKompas = 'mati' | 'meminta' | 'aktif' | 'tiada' | 'ditolak';
type OrientasiEvent = DeviceOrientationEvent & { webkitCompassHeading?: number; webkitCompassAccuracy?: number };
const TOLERANSI = 3; // darjah — dianggap menghadap kiblat

/** Kompas peranti: iPhone (webkitCompassHeading, perlu izin) dan Android (deviceorientationabsolute) */
function useKompas() {
  const [status, setStatus] = useState<StatusKompas>('mati');
  const [arah, setArah] = useState<number | null>(null);
  const [ketepatan, setKetepatan] = useState<number | null>(null);
  const vek = useRef<{ x: number; y: number } | null>(null);
  const raf = useRef(0);
  const henti = useRef<() => void>(() => {});

  useEffect(() => () => henti.current(), []);

  const mula = useCallback(async () => {
    const DOE = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }).DeviceOrientationEvent;
    if (!DOE) {
      setStatus('tiada');
      return;
    }
    setStatus('meminta');
    // iPhone (iOS 13+) memerlukan izin; sesetengah pelayar lain juga menyediakan fungsi ini.
    // Pendengar tetap dipasang — status "ditolak" hanya jika tiada bacaan diterima.
    let ditolak = false;
    if (typeof DOE.requestPermission === 'function') {
      try {
        ditolak = (await DOE.requestPermission()) !== 'granted';
      } catch {
        ditolak = true;
      }
    }
    henti.current();
    let dapat = false;
    const pengendali = (ev: Event) => {
      const e = ev as OrientasiEvent;
      let h: number | null = null;
      if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
      else if (e.absolute && typeof e.alpha === 'number') h = 360 - e.alpha;
      if (h == null) return;
      const skrin = (screen.orientation?.angle ?? (window as unknown as { orientation?: number }).orientation ?? 0) || 0;
      h = (((h + skrin) % 360) + 360) % 360;
      // pelicin bacaan (purata vektor) supaya jarum tidak terketar-ketar
      const r = (h * Math.PI) / 180;
      const v = vek.current;
      vek.current = v ? { x: v.x * 0.75 + Math.cos(r) * 0.25, y: v.y * 0.75 + Math.sin(r) * 0.25 } : { x: Math.cos(r), y: Math.sin(r) };
      if (typeof e.webkitCompassAccuracy === 'number' && e.webkitCompassAccuracy >= 0) setKetepatan(e.webkitCompassAccuracy);
      if (!dapat) {
        dapat = true;
        setStatus('aktif');
      }
      if (!raf.current)
        raf.current = requestAnimationFrame(() => {
          raf.current = 0;
          const c = vek.current!;
          setArah(((Math.atan2(c.y, c.x) * 180) / Math.PI + 360) % 360);
        });
    };
    // Android/Chrome: deviceorientationabsolute (alpha relatif Utara). iPhone: deviceorientation + webkitCompassHeading.
    // Bacaan alpha yang tidak mutlak (absolute = false) diabaikan kerana tidak merujuk arah Utara.
    const jenis = ['deviceorientationabsolute', 'deviceorientation'];
    jenis.forEach((j) => window.addEventListener(j, pengendali, true));
    const masa = window.setTimeout(() => {
      if (!dapat) {
        jenis.forEach((j) => window.removeEventListener(j, pengendali, true));
        setStatus(ditolak ? 'ditolak' : 'tiada');
      }
    }, 3500);
    henti.current = () => {
      jenis.forEach((j) => window.removeEventListener(j, pengendali, true));
      window.clearTimeout(masa);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, []);

  const tutup = useCallback(() => {
    henti.current();
    vek.current = null;
    setArah(null);
    setStatus('mati');
  }, []);

  return { status, arah, ketepatan, mula, tutup };
}

type Lokasi = { lat: number; lng: number; label: string; ketepatan?: number };

export default function Kiblat() {
  const [lokasi, setLokasi] = useState<Lokasi>(LOKASI_LALAI);
  const [gps, setGps] = useState<'lalai' | 'mencari' | 'ok' | 'ralat'>('lalai');
  const [ralatGps, setRalatGps] = useState('');
  const kompas = useKompas();
  const kiblat = useMemo(() => arahKiblat(lokasi.lat, lokasi.lng), [lokasi]);
  const jarak = useMemo(() => jarakKaabah(lokasi.lat, lokasi.lng), [lokasi]);
  const aktif = kompas.status === 'aktif' && kompas.arah != null;
  const beza = aktif ? bezaSudut(kiblat, kompas.arah!) : null;
  const tepat = beza != null && Math.abs(beza) <= TOLERANSI;
  const tadiTepat = useRef(false);

  useEffect(() => {
    if (tepat && !tadiTepat.current) vibrate([40, 40, 80]);
    tadiTepat.current = tepat;
  }, [tepat]);

  const cariLokasi = () => {
    if (!('geolocation' in navigator)) {
      setGps('ralat');
      setRalatGps('Peranti ini tidak menyokong lokasi. Arah dikira untuk Kuala Lumpur.');
      return;
    }
    setGps('mencari');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLokasi({ lat: p.coords.latitude, lng: p.coords.longitude, label: 'Lokasi semasa anda', ketepatan: p.coords.accuracy });
        setGps('ok');
      },
      (e) => {
        setGps('ralat');
        setRalatGps(e.code === e.PERMISSION_DENIED ? 'Akses lokasi tidak dibenarkan. Arah dikira untuk Kuala Lumpur — masih tepat untuk kawasan Lembah Klang.' : 'Lokasi tidak dapat ditentukan. Cuba di kawasan terbuka, atau guna arah untuk Kuala Lumpur.');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10 * 60000 }
    );
  };

  const putaranDail = aktif ? -kompas.arah! : 0;
  const istiwa = istiwaSeterusnya();

  return (
    <div className="space-y-5">
      <PageHeader title="Arah Kiblat" subtitle="Kompas kiblat & kiraan arah ke Kaabah" icon={Compass} c={['#fcd34d', '#7c2d12']} />

      {/* Kompas */}
      <section className={cx('clay relative overflow-hidden p-5 text-center transition-colors', tepat && 'ring-4 ring-emerald-400')}>
        <div className={cx('absolute inset-0 -z-0 transition-opacity', tepat ? 'bg-emerald-50 opacity-100 dark:bg-emerald-900/30' : 'opacity-0')} />
        <div className="relative">
          <Dail kiblat={kiblat} putaran={putaranDail} tepat={tepat} aktif={aktif} />

          <div className="mt-4 min-h-[64px]" aria-live="polite">
            {aktif ? (
              tepat ? (
                <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-300">✅ Anda sedang menghadap kiblat</p>
              ) : (
                <p className="text-xl font-extrabold text-navy-700 dark:text-white">
                  Pusing ke {beza! > 0 ? 'kanan ↻' : 'kiri ↺'} <span className="tabular-nums">{Math.abs(beza!).toFixed(0)}°</span>
                </p>
              )
            ) : (
              <p className="text-lg font-extrabold text-navy-700 dark:text-white">
                Kiblat: <span className="text-gold-700 dark:text-gold-300">{kiblat.toFixed(1)}°</span> dari Utara
              </p>
            )}
            <p className="mt-0.5 text-sm text-navy-400 dark:text-navy-200">
              {aktif ? `Arah telefon ${kompas.arah!.toFixed(0)}° · kiblat ${kiblat.toFixed(1)}°` : `${mataAngin(kiblat)} — ${huraiDariBarat(kiblat)}`}
            </p>
            {aktif && kompas.ketepatan != null && kompas.ketepatan > 15 && (
              <p className="mt-1 text-xs font-bold text-amber-600">⚠️ Ketepatan kompas rendah (±{Math.round(kompas.ketepatan)}°). Gerakkan telefon membentuk angka 8 untuk kalibrasi.</p>
            )}
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-center">
            {kompas.status === 'aktif' ? (
              <button onClick={kompas.tutup} className="btn3d ghost">
                Matikan kompas
              </button>
            ) : (
              <button onClick={kompas.mula} className="btn3d text-base" disabled={kompas.status === 'meminta'}>
                <Compass /> {kompas.status === 'meminta' ? 'Menunggu sensor…' : 'Hidupkan kompas'}
              </button>
            )}
            <button onClick={cariLokasi} className="btn3d ghost" disabled={gps === 'mencari'}>
              {gps === 'mencari' ? <RotateCw className="animate-spin" /> : <LocateFixed />} {gps === 'ok' ? 'Kemas kini lokasi' : 'Guna lokasi saya'}
            </button>
          </div>

          {kompas.status === 'ditolak' && <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-900/30 dark:text-amber-100">Akses sensor gerakan tidak dibenarkan. Pada iPhone, tutup dan buka semula aplikasi, kemudian tekan “Hidupkan kompas” dan pilih <b>Allow / Benarkan</b>.</p>}
          {kompas.status === 'tiada' && (
            <p className="mt-3 rounded-2xl bg-sky-50 p-3 text-sm text-sky-900 dark:bg-sky-900/30 dark:text-sky-100">
              Peranti ini tiada sensor kompas (contohnya komputer). Gunakan kompas biasa: hadap <b>{kiblat.toFixed(1)}°</b> dari Utara — iaitu {huraiDariBarat(kiblat)}.
            </p>
          )}
        </div>
      </section>

      {/* Maklumat lokasi */}
      <section className="grid grid-cols-2 gap-3">
        <div className="clay p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-navy-400">Arah kiblat</p>
          <p className="text-2xl font-extrabold text-gold-700 dark:text-gold-300">{darjahMinit(kiblat)}</p>
          <p className="text-xs text-navy-400 dark:text-navy-200">dari Utara benar ({mataAngin(kiblat)})</p>
        </div>
        <div className="clay p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-navy-400">Jarak ke Kaabah</p>
          <p className="text-2xl font-extrabold text-brand-700 dark:text-brand-200">{Math.round(jarak).toLocaleString('ms-MY')} km</p>
          <p className="text-xs text-navy-400 dark:text-navy-200">jarak bulatan agung</p>
        </div>
        <div className="clay col-span-2 flex items-start gap-3 p-4 text-sm">
          <MapPin className="mt-0.5 shrink-0 text-brand-600" size={20} />
          <div>
            <p className="font-bold text-navy-700 dark:text-white">
              {lokasi.label}
              {gps === 'lalai' && ' (lalai)'}
            </p>
            <p className="text-xs text-navy-400 dark:text-navy-200">
              {lokasi.lat.toFixed(4)}°, {lokasi.lng.toFixed(4)}°{lokasi.ketepatan ? ` · ketepatan ±${Math.round(lokasi.ketepatan)} m` : ''}
            </p>
            {gps === 'ralat' && <p className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-300">{ralatGps}</p>}
            <p className="mt-1 text-[11px] text-navy-400">🔒 Lokasi hanya digunakan dalam peranti ini untuk mengira arah. Ia tidak dihantar atau disimpan.</p>
          </div>
        </div>
      </section>

      {/* Panduan */}
      <section className="clay p-4">
        <h2 className="mb-2 font-extrabold text-navy-700 dark:text-white">📱 Cara guna kompas</h2>
        <Senarai
          tanda="#"
          items={[
            'Tekan “Hidupkan kompas”. Pada iPhone, pilih Allow / Benarkan untuk akses gerakan & orientasi.',
            'Pegang telefon secara mendatar (rata) dalam keadaan potret, skrin menghadap ke atas.',
            'Pusing badan perlahan-lahan sehingga ikon Kaabah 🕋 berada di bawah penanda segi tiga di atas dail.',
            'Apabila tepat, dail bertukar hijau dan telefon bergetar (Android).',
            'Tekan “Guna lokasi saya” jika anda berada di luar Lembah Klang.'
          ]}
        />
      </section>

      <section className="clay p-4">
        <h2 className="mb-2 font-extrabold text-navy-700 dark:text-white">💡 Tip ketepatan</h2>
        <Senarai
          items={[
            'Jauhkan telefon daripada besi, magnet, speaker, kereta dan sarung telefon bermagnet — semuanya boleh memesongkan kompas.',
            'Jika bacaan tidak stabil, gerakkan telefon membentuk angka 8 beberapa kali untuk kalibrasi.',
            'Kompas telefon sesuai untuk panduan di rumah, pejabat atau ketika bermusafir. Bandingkan juga dengan arah kiblat masjid atau surau berhampiran.',
            'Sisihan magnet di Malaysia kurang daripada 1°, jadi tidak menjejaskan bacaan.',
            'Jangan ubah arah kiblat masjid atau surau berdasarkan aplikasi. Rujuk pihak berkuasa agama negeri jika ada keraguan.'
          ]}
        />
      </section>

      {/* Istiwa A'zam */}
      <section className="clay overflow-hidden p-0!">
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-4 text-white">
          <p className="text-lg font-extrabold">☀️ Semak kiblat dengan matahari (Istiwa A‘zam)</p>
          <p className="text-sm text-white/90">Dua kali setahun matahari berada tegak di atas Kaabah.</p>
        </div>
        <div className="space-y-2 p-4 text-sm">
          <Senarai
            tanda="✓"
            items={[
              ...ISTIWA_AZAM.map((s) => `${s.hari} ${s.bulan === 5 ? 'Mei' : 'Julai'} (${s.hariLompat} ${s.bulan === 5 ? 'Mei' : 'Julai'} pada tahun lompat), ${s.masaTeks} waktu Malaysia`),
              'Pacak kayu lurus secara tegak di tempat terkena cahaya matahari; arah kiblat ialah arah yang bertentangan dengan bayang-bayangnya.'
            ]}
          />
          <p className="font-semibold text-navy-600 dark:text-navy-100">
            Seterusnya: <b>{formatTarikh(istiwa.tarikh, { hari: true })}</b>, {istiwa.masaTeks}.
          </p>
          <Link to="/tarikh-penting" className="press inline-flex rounded-2xl bg-amber-100 px-3 py-2 font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-100">
            Lihat countdown tarikh penting →
          </Link>
        </div>
      </section>

      <p className="px-1 text-center text-xs text-navy-400">Kiraan: azimut bulatan agung dari lokasi anda ke Kaabah (21.4225° U, 39.8262° T).</p>
    </div>
  );
}

function istiwaSeterusnya() {
  const p = klParts();
  const hariIni = dateKey(p);
  for (let y = p.y; y <= p.y + 1; y++) {
    const lompat = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    for (const s of ISTIWA_AZAM) {
      const tarikh = `${y}-${String(s.bulan).padStart(2, '0')}-${String(lompat ? s.hariLompat : s.hari).padStart(2, '0')}`;
      if (tarikh >= hariIni) return { tarikh, masaTeks: s.masaTeks };
    }
  }
  return { tarikh: hariIni, masaTeks: ISTIWA_AZAM[0].masaTeks };
}

/** Dail kompas: dail berpusing mengikut arah telefon; penanda di atas = arah hadapan telefon */
function Dail({ kiblat, putaran, tepat, aktif }: { kiblat: number; putaran: number; tepat: boolean; aktif: boolean }) {
  const S = 300;
  const C = S / 2;
  const R = 132;
  const titik = (sudut: number, r: number) => {
    const a = ((sudut - 90) * Math.PI) / 180;
    return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
  };
  const kaabah = titik(kiblat, R - 30);
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px]">
      {/* penanda arah hadapan telefon */}
      <svg viewBox="0 0 24 16" className={cx('absolute left-1/2 top-0 z-10 h-5 w-7 -translate-x-1/2 drop-shadow transition-colors', tepat ? 'fill-emerald-500' : 'fill-pink-500')} aria-hidden>
        <path d="M12 16 0 0h24z" />
      </svg>
      <svg viewBox={`0 0 ${S} ${S}`} className="h-full w-full" role="img" aria-label={`Dail kompas, arah kiblat ${kiblat.toFixed(1)} darjah dari Utara`}>
        <defs>
          <radialGradient id="dail-bg" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor={tepat ? '#ecfdf5' : '#ffffff'} />
            <stop offset="100%" stopColor={tepat ? '#a7f3d0' : '#e2e8f0'} />
          </radialGradient>
          <filter id="dail-sh" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.18" />
          </filter>
        </defs>
        <circle cx={C} cy={C} r={R + 12} fill="url(#dail-bg)" stroke={tepat ? '#10b981' : '#cbd5e1'} strokeWidth="4" filter="url(#dail-sh)" />
        <g style={{ transform: `rotate(${putaran}deg)`, transformOrigin: '50% 50%', transition: aktif ? 'transform 120ms linear' : 'transform 400ms ease' }}>
          {ticks.map((t) => {
            const besar = t % 30 === 0;
            const a = titik(t, R + 6);
            const b = titik(t, besar ? R - 8 : R - 2);
            return <line key={t} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={t === 0 ? '#e11d48' : '#64748b'} strokeWidth={besar ? 2.5 : 1} strokeLinecap="round" />;
          })}
          {[
            ['U', 0, '#e11d48'],
            ['T', 90, '#334155'],
            ['S', 180, '#334155'],
            ['B', 270, '#334155']
          ].map(([l, d, c]) => {
            const p = titik(d as number, R - 22);
            return (
              <text key={l as string} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="800" fill={c as string} style={{ transform: `rotate(${-putaran}deg)`, transformOrigin: `${p.x}px ${p.y}px`, transformBox: 'view-box' }}>
                {l as string}
              </text>
            );
          })}
          {/* garis ke kiblat */}
          <line x1={C} y1={C} x2={kaabah.x} y2={kaabah.y} stroke="#ca8a04" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" />
          <circle cx={kaabah.x} cy={kaabah.y} r="21" fill={tepat ? '#10b981' : '#fbbf24'} stroke="#fff" strokeWidth="3" />
          <text x={kaabah.x} y={kaabah.y + 1} textAnchor="middle" dominantBaseline="central" fontSize="22" style={{ transform: `rotate(${-putaran}deg)`, transformOrigin: `${kaabah.x}px ${kaabah.y}px`, transformBox: 'view-box' }}>
            🕋
          </text>
        </g>
        {/* jarum tetap: arah hadapan telefon */}
        <line x1={C} y1={C} x2={C} y2={C - R + 40} stroke={tepat ? '#10b981' : '#e11d48'} strokeWidth="5" strokeLinecap="round" opacity={aktif ? 1 : 0.25} />
        <circle cx={C} cy={C} r="11" fill="#0f2a3f" stroke="#fff" strokeWidth="3" />
      </svg>
    </div>
  );
}
