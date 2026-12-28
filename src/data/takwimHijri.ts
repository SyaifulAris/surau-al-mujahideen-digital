// Takwim Hijrah rasmi JAKIM (zon WLY01 · Kuala Lumpur & Putrajaya) — tarikh 1 haribulan setiap bulan Hijrah.
// Diambil daripada medan "hijri" takwim solat JAKIM e-Solat (2026 & 2027, disemak sama dengan api.waktusolat.app)
// pada 28 Disember 2026. Setiap deployment mingguan, skrip scripts/fetch-takwim-hijri.mjs menjana
// public/data/takwim-hijri.json yang lebih baharu; salinan ini hanya sandaran jika fail itu tiada.
// Nota: awal Ramadan, Syawal dan Zulhijjah tertakluk kepada pengisytiharan rasmi Penyimpan Mohor Besar Raja-Raja.

export interface TakwimHijri {
  sumber: string;
  sumberUrl: string;
  diambil: string; // ISO
  hingga: string; // tarikh Masihi terakhir yang diliputi data (YYYY-MM-DD)
  mula: Record<string, string>; // 'YYYY-MM' Hijrah → 'YYYY-MM-DD' Masihi bagi 1 haribulan
}

export const TAKWIM_SNAPSHOT: TakwimHijri = {
  sumber: 'Takwim JAKIM e-Solat (WLY01)',
  sumberUrl: 'https://www.e-solat.gov.my/',
  diambil: '2026-12-28T10:00:00+08:00',
  hingga: '2027-12-31',
  mula: {
    '1447-08': '2026-01-20',
    '1447-09': '2026-02-19',
    '1447-10': '2026-03-21',
    '1447-11': '2026-04-19',
    '1447-12': '2026-05-18',
    '1448-01': '2026-06-17',
    '1448-02': '2026-07-16',
    '1448-03': '2026-08-14',
    '1448-04': '2026-09-13',
    '1448-05': '2026-10-12',
    '1448-06': '2026-11-11',
    '1448-07': '2026-12-11',
    '1448-08': '2027-01-10',
    '1448-09': '2027-02-08',
    '1448-10': '2027-03-10',
    '1448-11': '2027-04-09',
    '1448-12': '2027-05-08',
    '1449-01': '2027-06-06',
    '1449-02': '2027-07-06',
    '1449-03': '2027-08-04',
    '1449-04': '2027-09-02',
    '1449-05': '2027-10-02',
    '1449-06': '2027-10-31',
    '1449-07': '2027-11-30',
    '1449-08': '2027-12-29'
  }
};
