import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BellOff, BellRing, Send } from 'lucide-react';
import { useToast } from './Feedback';
import { aktifkan, hantarUjian, isIOS, kemasKiniWaktu, keadaanSemasa, matikan, WAKTU_NOTIFIKASI, waktuDipilih, type Keadaan, type KunciWaktu } from '../services/notifikasi';
import { cx } from '../utils/misc';

/** Kad tetapan notifikasi waktu solat (Web Push) */
export function NotifikasiSolat({ className }: { className?: string }) {
  const [keadaan, setKeadaan] = useState<Keadaan | null>(null);
  const [waktu, setWaktu] = useState<KunciWaktu[]>(waktuDipilih);
  const [sibuk, setSibuk] = useState(false);
  const toast = useToast();

  useEffect(() => {
    keadaanSemasa().then(setKeadaan);
  }, []);

  const jalankan = async (fn: () => Promise<unknown>, berjaya: string) => {
    setSibuk(true);
    try {
      await fn();
      toast(berjaya);
    } catch (e) {
      toast((e as Error).message || 'Ralat tidak diketahui', 'warn');
    } finally {
      setSibuk(false);
      setKeadaan(await keadaanSemasa());
    }
  };

  const togol = (k: KunciWaktu) => {
    const baru = waktu.includes(k) ? waktu.filter((x) => x !== k) : [...waktu, k];
    if (!baru.length) return toast('Pilih sekurang-kurangnya satu waktu.', 'warn');
    const susun = WAKTU_NOTIFIKASI.map((w) => w.k).filter((x) => baru.includes(x));
    setWaktu(susun);
    if (keadaan === 'aktif') kemasKiniWaktu(susun).catch((e) => toast((e as Error).message, 'warn'));
  };

  if (keadaan === 'tiada-pelayan' || keadaan === null) return null;

  return (
    <section id="notifikasi" className={cx('clay overflow-hidden p-0!', className)} aria-labelledby="notif-tajuk">
      <div className="flex items-center gap-3 bg-gradient-to-r from-brand-600 to-navy-700 p-4 text-white">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/20 text-2xl">🔔</span>
        <div className="min-w-0">
          <h2 id="notif-tajuk" className="font-extrabold leading-tight">Notifikasi waktu solat</h2>
          <p className="text-xs text-white/85">Tepat masuk waktu (Kuala Lumpur) — walaupun apps ditutup</p>
        </div>
        {keadaan === 'aktif' && <span className="chip ml-auto shrink-0 bg-emerald-400/90 text-[11px] text-emerald-950">AKTIF</span>}
      </div>

      <div className="space-y-3 p-4 text-sm">
        {keadaan === 'ios-perlu-pasang' && (
          <div className="rounded-2xl bg-amber-50 p-3 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100">
            <p className="font-bold">📱 iPhone/iPad: pasang apps ke Skrin Utama dahulu</p>
            <p className="mt-1">Notifikasi di iPhone hanya berfungsi apabila apps dibuka dari ikon di Skrin Utama (iOS 16.4 ke atas). Safari → ••• → Kongsi → <b>Tambah ke Skrin Utama</b>, kemudian buka apps dari ikon itu dan kembali ke sini.</p>
            <Link to="/pasang" className="mt-2 inline-block font-bold text-brand-700 underline dark:text-brand-200">
              Panduan pemasangan →
            </Link>
          </div>
        )}
        {keadaan === 'tidak-disokong' && <p className="rounded-2xl bg-navy-50 p-3 text-navy-600 dark:bg-navy-700 dark:text-navy-100">Pelayar ini tidak menyokong notifikasi. Cuba buka apps dalam Google Chrome (Android/Windows) atau Safari (iPhone, selepas dipasang ke Skrin Utama).</p>}
        {keadaan === 'disekat' && (
          <p className="rounded-2xl bg-red-50 p-3 text-red-800 dark:bg-red-900/30 dark:text-red-100">
            Notifikasi telah <b>disekat</b> untuk apps ini. Buka tetapan pelayar/telefon → Notifikasi → benarkan untuk <i>syaifularis.github.io</i>, kemudian muat semula apps.
          </p>
        )}

        {(keadaan === 'mati' || keadaan === 'aktif') && (
          <>
            <div>
              <p className="mb-2 font-bold text-navy-600 dark:text-navy-100">Pilih waktu:</p>
              <div className="flex flex-wrap gap-2">
                {WAKTU_NOTIFIKASI.map((w) => {
                  const on = waktu.includes(w.k);
                  return (
                    <button key={w.k} onClick={() => togol(w.k)} aria-pressed={on} className={cx('press chip border-2 px-3 py-1.5 text-sm font-bold transition', on ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100' : 'border-navy-100 bg-white text-navy-400 dark:border-navy-600 dark:bg-navy-800')}>
                      {w.e} {w.n} {on ? '✓' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="rounded-2xl bg-brand-50/70 p-3 text-navy-600 dark:bg-brand-900/20 dark:text-navy-100">
              Contoh: <b>🕌 Waktu Maghrib (7:17 malam)</b> — “Telah masuk waktu solat Maghrib bagi Kuala Lumpur. Jom sama-sama ke rumah Allah menunaikan solat berjemaah 😊”
            </p>
            {keadaan === 'mati' ? (
              <button disabled={sibuk} onClick={() => jalankan(() => aktifkan(waktu), '🔔 Notifikasi waktu solat diaktifkan')} className="btn3d w-full text-base">
                <BellRing /> {sibuk ? 'Mengaktifkan…' : 'Aktifkan notifikasi'}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button disabled={sibuk} onClick={() => jalankan(hantarUjian, 'Notifikasi ujian dihantar — semak telefon anda 📲')} className="btn3d sm">
                  <Send size={16} /> Hantar ujian
                </button>
                <button disabled={sibuk} onClick={() => jalankan(matikan, 'Notifikasi dimatikan')} className="btn3d ghost sm">
                  <BellOff size={16} /> Matikan
                </button>
              </div>
            )}
            <p className="text-[11px] text-navy-400">
              {isIOS() ? 'iPhone: pastikan Tetapan → Notifikasi → Al-Mujahideen dibenarkan. ' : ''}Tiada maklumat peribadi dikumpul — hanya alamat notifikasi peranti ini dan waktu yang dipilih.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
