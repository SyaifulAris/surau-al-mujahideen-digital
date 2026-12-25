// ═══════════════ ZAKAT — PAUTAN RASMI PPZ-MAIWP ═══════════════
// Pusat Pungutan Zakat, Majlis Agama Islam Wilayah Persekutuan (PPZ-MAIWP) — pemungut zakat bagi
// Kuala Lumpur, Putrajaya & Labuan. Semua pautan disahkan daripada www.zakat.com.my dan
// www.zakat2u.com.my pada 25 Disember 2026. Aplikasi surau TIDAK memungut zakat dan TIDAK
// menyimpan sebarang maklumat kewangan; pengiraan & bayaran dibuat terus di laman PPZ-MAIWP.

export interface PautanZakat {
  t: string;
  d?: string;
  url: string;
  e: string;
}

const INFO = 'https://www.zakat.com.my/info-zakat/';
const JENIS = `${INFO}jenis-jenis-zakat/`;
const KIRA = 'https://zakat2u.com.my/kiraan/zakat/';
const SALURAN = 'https://www.zakat.com.my/perkhidmatan/saluran-bayaran/';

export const PPZ = {
  nama: 'Pusat Pungutan Zakat-MAIWP (PPZ-MAIWP)',
  laman: 'https://www.zakat.com.my/',
  telefon: '1-300-88-5757',
  tel: 'tel:1300885757'
};

export const KALKULATOR_ZAKAT: PautanZakat[] = [
  { t: 'Zakat Pendapatan', d: 'Gaji, elaun, bonus & pendapatan bebas', url: `${KIRA}pendapatan`, e: '💼' },
  { t: 'Zakat Wang Simpanan', d: 'Simpanan bank, deposit & tabung', url: `${KIRA}simpanan`, e: '🏦' },
  { t: 'Zakat Emas', d: 'Emas simpanan & perhiasan', url: `${KIRA}emas`, e: '🪙' },
  { t: 'Zakat Perak', url: `${KIRA}perak`, e: '🥈' },
  { t: 'Zakat Saham', d: 'Saham & unit amanah', url: `${KIRA}saham`, e: '📈' },
  { t: 'Zakat KWSP', d: 'Semasa pengeluaran KWSP', url: `${KIRA}kwsp`, e: '🧓' },
  { t: 'Zakat Perniagaan', d: 'Modal kerja perniagaan', url: `${KIRA}perniagaan`, e: '🏪' },
  { t: 'Zakat Fitrah', d: 'Kadar fitrah Wilayah Persekutuan', url: `${KIRA}fitrah`, e: '🌾' },
  { t: 'Fidyah', d: 'Ganti puasa yang ditinggalkan', url: 'https://zakat2u.com.my/kalkulator/fidyah', e: '🍚' }
];
export const SEMUA_KALKULATOR = 'https://www.zakat2u.com.my/kiraan/zakat';

export const JENIS_ZAKAT: PautanZakat[] = [
  { t: 'Zakat Pendapatan', url: `${JENIS}zakat-pendapatan/`, e: '💼' },
  { t: 'Zakat Wang Simpanan', url: `${JENIS}zakat-wang-simpanan/`, e: '🏦' },
  { t: 'Zakat Emas', url: `${JENIS}zakat-emas/`, e: '🪙' },
  { t: 'Zakat Perak', url: `${JENIS}zakat-perak/`, e: '🥈' },
  { t: 'Zakat Saham', url: `${JENIS}zakat-saham/`, e: '📈' },
  { t: 'Zakat KWSP', url: `${JENIS}zakat-kwsp/`, e: '🧓' },
  { t: 'Zakat Perniagaan', url: `${JENIS}zakat-perniagaan/`, e: '🏪' },
  { t: 'Zakat Aset Digital', url: `${JENIS}zakat-aset-digital/`, e: '💻' },
  { t: 'Zakat Pertanian', url: `${JENIS}zakat-pertanian/`, e: '🌾' },
  { t: 'Zakat Ternakan', url: `${JENIS}zakat-ternakan/`, e: '🐄' },
  { t: 'Zakat Galian', url: `${JENIS}zakat-galian/`, e: '⛏️' }
];
export const SEMUA_JENIS = JENIS;

export const ASAS_ZAKAT: PautanZakat[] = [
  { t: 'Syarat wajib zakat', d: 'Siapa yang wajib berzakat', url: `${INFO}syarat-wajib/`, e: '✅' },
  { t: 'Nisab tahunan', d: 'Nilai nisab semasa & arkib', url: `${INFO}arkib-nisab-tahunan/`, e: '⚖️' },
  { t: 'Asnaf zakat', d: '8 golongan penerima zakat', url: `${INFO}asnaf-zakat/`, e: '🤝' },
  { t: 'Zakat & cukai', d: 'Rebat cukai pendapatan', url: 'https://www.zakat.com.my/zakat-cukai/', e: '🧾' },
  { t: 'Wakalah', d: 'Agihan zakat oleh pembayar', url: `${INFO}wakalah/`, e: '🔁' },
  { t: 'Fidyah', d: 'Hukum & kadar fidyah', url: `${INFO}fidyah/`, e: '🍚' }
];

export const BAYAR_ZAKAT: PautanZakat[] = [
  { t: 'Bayar dalam talian', d: 'Portal zakat2u PPZ-MAIWP', url: 'https://www.zakat2u.com.my/cart/troli', e: '💳' },
  { t: 'Semua saluran bayaran', d: 'Perbankan internet, e-Wallet, JomPAY, pos', url: SALURAN, e: '🧭' },
  { t: 'Potongan gaji (PZB)', d: 'Skim Potongan Zakat Bulanan', url: `${SALURAN}skim-potongan-zakat-bulanan-pzb/`, e: '🗓️' },
  { t: 'Semak rekod & penyata', d: 'Rekod rasmi untuk rebat LHDN', url: 'https://www.zakat2u.com.my/akaun/rekod-rasmi', e: '📄' },
  { t: 'Aplikasi MyZakat', d: 'Kira, bayar & simpan penyata', url: 'https://www.zakat.com.my/perkhidmatan/lain-lain/myzakat/', e: '📱' },
  { t: 'Kaunter PPZ-MAIWP', d: 'Lokasi kaunter di KL, Putrajaya & Labuan', url: 'https://www.zakat.com.my/perkhidmatan/kaunter-ppz-maiwp/', e: '📍' },
  { t: 'Temujanji pegawai zakat', d: 'Kaunter digital, ke rumah atau bergerak', url: 'https://mytemujanji.zakat.com.my/', e: '🤵' }
];
