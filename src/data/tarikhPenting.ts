// ════════════════════ TARIKH PENTING ISLAM (countdown) ════════════════════
// Tarikh Masihi dikira daripada takwim Hijrah JAKIM (lihat utils/hijri.ts). Awal Ramadan, Syawal dan
// Zulhijjah tertakluk kepada pengisytiharan rasmi Penyimpan Mohor Besar Raja-Raja.
// Dalil: al-Quran, hadis dengan nombor riwayat, dan rujukan Pejabat Mufti Wilayah Persekutuan.
// Status cuti umum: Jadual Hari Kelepasan Am 2027 (kabinet.gov.my) bagi WP Kuala Lumpur.
import type { Dalil } from './puasa';

export interface Peristiwa {
  id: string;
  nama: string;
  e: string;
  c: [string, string];
  bulan: number; // bulan Hijrah 1–12
  hari: number;
  ringkas: string;
  malam?: string; // label malam (bermula selepas Maghrib hari sebelumnya)
  amalan?: string[];
  dalil?: Dalil[];
  nota?: string;
  pautan?: { to: string; label: string }[];
  cuti?: boolean; // cuti umum di WP Kuala Lumpur
  rukyah?: boolean; // tertakluk pengisytiharan rasmi (cerapan anak bulan)
}

export const PERISTIWA: Peristiwa[] = [
  {
    id: 'awal-muharram',
    nama: 'Awal Muharram (Maal Hijrah)',
    e: '🌙',
    c: ['#a5b4fc', '#3730a3'],
    bulan: 1,
    hari: 1,
    malam: 'Malam 1 Muharram',
    cuti: true,
    ringkas: 'Tahun baharu Hijrah. Kalendar Hijrah bermula daripada peristiwa hijrah Nabi SAW dari Makkah ke Madinah, dan mula digunakan pada zaman Khalifah ‘Umar al-Khattab r.a. Muharram ialah salah satu daripada empat bulan haram.',
    amalan: ['Doa akhir tahun selepas Asar hari terakhir Zulhijjah, dan doa awal tahun selepas Maghrib malam 1 Muharram', 'Muhasabah diri dan memasang azam baharu', 'Memperbanyak puasa sunat dalam bulan Muharram'],
    dalil: [{ teks: '“Puasa yang paling afdal selepas Ramadan ialah puasa pada bulan Allah, al-Muharram.”', sumber: 'Riwayat Muslim (1163), daripada Abu Hurairah r.a.', status: 'sahih' }],
    pautan: [
      { to: '/ilmu/doa-pilihan?d=akhir-tahun', label: 'Doa akhir tahun' },
      { to: '/ilmu/doa-pilihan?d=awal-tahun', label: 'Doa awal tahun' }
    ]
  },
  {
    id: 'asyura',
    nama: 'Hari ‘Asyura',
    e: '💧',
    c: ['#7dd3fc', '#0369a1'],
    bulan: 1,
    hari: 10,
    ringkas: 'Hari Allah menyelamatkan Nabi Musa a.s. dan kaumnya daripada Firaun. Nabi SAW berpuasa pada hari ini dan menyuruh para sahabat berpuasa. Disunatkan juga berpuasa pada 9 Muharram (Tasu‘a).',
    amalan: ['Puasa sunat Tasu‘a (9 Muharram) dan ‘Asyura (10 Muharram)'],
    dalil: [
      { teks: 'Nabi SAW tiba di Madinah dan mendapati orang Yahudi berpuasa pada hari ‘Asyura kerana Allah menyelamatkan Musa a.s. Baginda bersabda: “Kami lebih berhak terhadap Musa daripada kamu,” lalu baginda berpuasa dan menyuruh berpuasa.', sumber: 'Riwayat al-Bukhari (2004) dan Muslim (1130), daripada Ibn ‘Abbas r.a.', status: 'sahih' },
      { teks: 'Puasa hari ‘Asyura: “Aku mengharapkan daripada Allah agar ia menghapuskan dosa setahun sebelumnya.”', sumber: 'Riwayat Muslim (1162), daripada Abu Qatadah r.a.', status: 'sahih' },
      { teks: '“Jika aku masih hidup pada tahun hadapan, aku akan berpuasa pada hari yang kesembilan.”', sumber: 'Riwayat Muslim (1134), daripada Ibn ‘Abbas r.a.', status: 'sahih' }
    ],
    pautan: [{ to: '/ilmu/puasa?t=sejarah', label: 'Sejarah puasa ‘Asyura' }]
  },
  {
    id: 'maulidur-rasul',
    nama: 'Maulidur Rasul ﷺ',
    e: '💚',
    c: ['#86efac', '#15803d'],
    bulan: 3,
    hari: 12,
    cuti: true,
    ringkas: 'Memperingati kelahiran Nabi Muhammad SAW. Baginda dilahirkan pada hari Isnin; 12 Rabiulawal ialah tarikh yang masyhur disambut, walaupun sebahagian ulama berpendapat 9 Rabiulawal.',
    amalan: ['Memperbanyak selawat ke atas Nabi SAW', 'Mempelajari sirah dan meneladani akhlak baginda', 'Puasa sunat hari Isnin'],
    dalil: [
      { teks: '“Sesungguhnya Allah dan malaikat-Nya berselawat ke atas Nabi. Wahai orang-orang yang beriman, berselawatlah kamu ke atasnya dan ucapkanlah salam dengan penghormatan.”', sumber: 'Al-Ahzab: 56', status: 'quran' },
      { teks: 'Baginda ditanya tentang puasa hari Isnin, lalu bersabda: “Itulah hari aku dilahirkan, dan hari aku diutuskan (atau diturunkan wahyu kepadaku).”', sumber: 'Riwayat Muslim (1162), daripada Abu Qatadah r.a.', status: 'sahih' },
      { teks: '“Sesiapa yang berselawat ke atasku sekali, Allah berselawat ke atasnya sepuluh kali.”', sumber: 'Riwayat Muslim (408), daripada Abu Hurairah r.a.', status: 'sahih' }
    ],
    nota: 'Hadis-hadis yang menjanjikan ganjaran khusus kerana menyambut maulid (contohnya “sesiapa membelanjakan satu dirham pada hari maulidku…”) tidak sahih. (Pejabat Mufti WP, Irsyad al-Hadith Siri ke-3; Bayan Linnas Siri ke-80)',
    pautan: [{ to: '/permainan/sirah', label: 'Main Jejak Sirah' }]
  },
  {
    id: 'awal-rejab',
    nama: 'Awal Rejab',
    e: '🌱',
    c: ['#bef264', '#4d7c0f'],
    bulan: 7,
    hari: 1,
    ringkas: 'Rejab ialah salah satu daripada empat bulan haram (Zulkaedah, Zulhijjah, Muharram dan Rejab) — permulaan persediaan rohani menuju Ramadan.',
    amalan: ['Memperbanyak istighfar, taubat dan amal soleh', 'Menjaga diri daripada maksiat, sebagaimana firman Allah: “maka janganlah kamu menzalimi diri kamu dalam bulan-bulan itu”'],
    dalil: [
      { teks: '“Sesungguhnya bilangan bulan di sisi Allah ialah dua belas bulan… di antaranya empat bulan haram… maka janganlah kamu menzalimi diri kamu dalam bulan-bulan itu.”', sumber: 'At-Taubah: 36', status: 'quran' },
      { teks: '“…Empat daripadanya bulan haram: tiga berturut-turut iaitu Zulkaedah, Zulhijjah dan Muharram, serta Rejab Mudar yang terletak antara Jamadilakhir dan Syaaban.”', sumber: 'Riwayat al-Bukhari (4662) dan Muslim (1679), daripada Abu Bakrah r.a.', status: 'sahih' }
    ],
    nota: 'Solat al-Raghaib (12 rakaat pada malam Jumaat pertama Rejab) tidak sabit daripada Nabi SAW, sebagaimana dijelaskan oleh Imam al-Nawawi. (Pejabat Mufti WP, Irsyad al-Hadith Siri ke-70)'
  },
  {
    id: 'israk-mikraj',
    nama: 'Israk & Mikraj',
    e: '🕊️',
    c: ['#c4b5fd', '#6d28d9'],
    bulan: 7,
    hari: 27,
    malam: 'Malam Israk & Mikraj',
    ringkas: 'Perjalanan Nabi SAW pada satu malam dari Masjidil Haram ke Masjidil Aqsa (Israk), kemudian naik ke langit hingga Sidratul Muntaha (Mikraj). Pada peristiwa inilah solat fardu lima waktu difardukan.',
    amalan: ['Menghayati kisah Israk & Mikraj dan memperbaiki solat lima waktu', 'Menghadiri majlis ilmu sempena Israk & Mikraj di surau'],
    dalil: [
      { teks: '“Maha Suci Allah yang telah memperjalankan hamba-Nya (Muhammad) pada suatu malam dari Masjidil Haram ke Masjidil Aqsa yang Kami berkati sekelilingnya…”', sumber: 'Al-Isra’: 1', status: 'quran' },
      { teks: 'Pada malam Mikraj, Allah memfardukan 50 waktu solat, lalu dikurangkan hingga menjadi lima waktu dengan pahala lima puluh.', sumber: 'Riwayat al-Bukhari (3207) dan Muslim (164), daripada Malik bin Sa‘sa‘ah r.a.', status: 'sahih' }
    ],
    nota: 'Tarikh 27 Rejab ialah pendapat yang masyhur; ulama sirah berbeza pendapat tentang tarikh sebenar (Pejabat Mufti WP, al-Kafi #728). Tiada fadilat khusus berpuasa pada 27 Rejab kerana Israk Mikraj, kecuali jika ia jatuh pada hari Isnin atau Khamis (al-Kafi #731).',
    pautan: [{ to: '/ilmu/panduan-solat', label: 'Panduan solat' }]
  },
  {
    id: 'nisfu-syaaban',
    nama: 'Nisfu Syaaban',
    e: '🌕',
    c: ['#fde68a', '#b45309'],
    bulan: 8,
    hari: 15,
    malam: 'Malam Nisfu Syaaban',
    ringkas: 'Pertengahan bulan Syaaban — bulan amalan tahunan diangkat kepada Allah. Terdapat hadis tentang keampunan Allah pada malam Nisfu Syaaban kepada makhluk-Nya kecuali orang musyrik dan orang yang bermusuhan.',
    amalan: ['Memperbanyak doa, istighfar dan ibadah umum', 'Membersihkan hati — berbaik semula dengan orang yang bermusuhan', 'Memperbanyak puasa sunat dalam bulan Syaaban'],
    dalil: [
      { teks: '“Sesungguhnya Allah melihat (kepada hamba-Nya) pada malam Nisfu Syaaban, lalu mengampunkan semua makhluk-Nya kecuali orang musyrik atau orang yang bermusuhan.”', sumber: 'Riwayat Ibn Majah (1390), daripada Abu Musa al-Asy‘ari r.a.; dihuraikan dalam Pejabat Mufti WP, Irsyad al-Hadith Siri ke-70', status: 'hasan' },
      { teks: '“(Syaaban) ialah bulan yang dilupakan manusia antara Rejab dan Ramadan. Ia bulan amalan diangkat kepada Tuhan semesta alam, maka aku suka amalanku diangkat ketika aku sedang berpuasa.”', sumber: 'Riwayat al-Nasa’i (2357), daripada Usamah bin Zaid r.a.', status: 'hasan' }
    ],
    nota: 'Tiada solat khusus (seperti solat 100 rakaat) pada malam Nisfu Syaaban yang sabit daripada Nabi SAW. Hidupkan malam dengan ibadah umum. (Pejabat Mufti WP, Irsyad al-Hadith Siri ke-70)'
  },
  {
    id: 'awal-ramadan',
    nama: 'Awal Ramadan',
    e: '🏮',
    c: ['#fcd34d', '#a16207'],
    bulan: 9,
    hari: 1,
    malam: 'Tarawih pertama',
    rukyah: true,
    ringkas: 'Bermulanya puasa fardu Ramadan. Solat tarawih pertama pada malam sebelumnya. Tarikh rasmi diumumkan oleh Penyimpan Mohor Besar Raja-Raja selepas cerapan anak bulan.',
    amalan: ['Berniat puasa pada malam hari', 'Solat tarawih dan witir', 'Bersahur dan menyegerakan berbuka'],
    dalil: [{ teks: '“Wahai orang-orang yang beriman, diwajibkan ke atas kamu berpuasa sebagaimana diwajibkan ke atas orang-orang sebelum kamu, supaya kamu bertakwa.”', sumber: 'Al-Baqarah: 183', status: 'quran' }],
    pautan: [
      { to: '/ilmu/puasa?t=tatacara', label: 'Niat & tatacara puasa' },
      { to: '/ilmu/puasa?t=tarawih', label: 'Panduan tarawih' }
    ]
  },
  {
    id: 'nuzul-quran',
    nama: 'Nuzul al-Quran',
    e: '📖',
    c: ['#6ee7b7', '#145a46'],
    bulan: 9,
    hari: 17,
    malam: 'Malam 17 Ramadan',
    cuti: true,
    ringkas: 'Memperingati turunnya al-Quran kepada Nabi SAW. Di Malaysia diperingati pada 17 Ramadan. Ulama berbeza pendapat tentang tarikh sebenar, namun al-Quran pasti diturunkan pada bulan Ramadan, pada malam al-Qadar.',
    amalan: ['Tilawah dan tadabbur al-Quran', 'Menghadiri majlis tazkirah Nuzul al-Quran'],
    dalil: [
      { teks: '“Bulan Ramadan yang padanya diturunkan al-Quran sebagai petunjuk bagi manusia…”', sumber: 'Al-Baqarah: 185', status: 'quran' },
      { teks: '“Sesungguhnya Kami telah menurunkannya (al-Quran) pada malam al-Qadar.”', sumber: 'Al-Qadr: 1', status: 'quran' }
    ],
    pautan: [{ to: '/ilmu/quran', label: 'Baca al-Quran' }]
  },
  {
    id: 'sepuluh-akhir',
    nama: 'Sepuluh Malam Terakhir Ramadan',
    e: '✨',
    c: ['#f9a8d4', '#be185d'],
    bulan: 9,
    hari: 21,
    malam: 'Malam 21 Ramadan',
    rukyah: true,
    ringkas: 'Lailatul Qadar dicari pada malam-malam ganjil sepuluh terakhir Ramadan — malam yang lebih baik daripada seribu bulan.',
    amalan: ['Menghidupkan malam dengan solat, tilawah dan doa', 'Iktikaf di masjid atau surau', 'Membaca doa Lailatul Qadar'],
    dalil: [
      { teks: '“Carilah Lailatul Qadar pada malam-malam ganjil daripada sepuluh malam terakhir Ramadan.”', sumber: 'Riwayat al-Bukhari (2017), daripada ‘Aisyah r.a.', status: 'sahih' },
      { teks: '“Sesiapa yang menghidupkan malam al-Qadar dengan penuh keimanan dan mengharap pahala, diampunkan dosa-dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (1901) dan Muslim (760)', status: 'sahih' }
    ],
    pautan: [{ to: '/ilmu/puasa?t=amalan', label: 'Amalan Ramadan' }]
  },
  {
    id: 'aidilfitri',
    nama: 'Hari Raya Aidilfitri',
    e: '🎉',
    c: ['#5eead4', '#0f766e'],
    bulan: 10,
    hari: 1,
    malam: 'Malam raya (takbir)',
    cuti: true,
    rukyah: true,
    ringkas: 'Hari kemenangan selepas sebulan berpuasa. Haram berpuasa pada hari ini. Takbir raya bermula dari terbenam matahari malam raya hingga imam memulakan solat sunat Aidilfitri.',
    amalan: ['Membayar zakat fitrah sebelum solat sunat Aidilfitri', 'Bertakbir pada malam dan pagi raya', 'Solat sunat Aidilfitri', 'Bermaafan dan menziarahi keluarga', 'Puasa sunat enam hari Syawal'],
    dalil: [
      { teks: '“Dua hari ini Rasulullah SAW melarang berpuasa padanya: hari kamu berbuka daripada puasa kamu (Aidilfitri), dan hari kamu makan daging korban kamu (Aidiladha).”', sumber: 'Riwayat al-Bukhari (1990) dan Muslim (1137), daripada ‘Umar al-Khattab r.a.', status: 'sahih' },
      { teks: '“Sesiapa yang berpuasa Ramadan kemudian diikuti dengan enam hari pada bulan Syawal, maka ia seperti berpuasa sepanjang tahun.”', sumber: 'Riwayat Muslim (1164)', status: 'sahih' }
    ],
    pautan: [
      { to: '/zakat', label: 'Zakat fitrah' },
      { to: '/ilmu/solat-sunat/hari-raya', label: 'Solat sunat hari raya' }
    ]
  },
  {
    id: 'awal-zulhijjah',
    nama: 'Sepuluh Hari Awal Zulhijjah',
    e: '🌄',
    c: ['#fdba74', '#c2410c'],
    bulan: 12,
    hari: 1,
    rukyah: true,
    ringkas: 'Hari-hari yang paling dicintai Allah untuk beramal soleh. Bagi yang berniat korban, disunatkan tidak memotong kuku dan rambut sehingga haiwan korban disembelih.',
    amalan: ['Memperbanyak takbir, tahlil dan tahmid', 'Puasa sunat 1–9 Zulhijjah, terutama hari Arafah', 'Bersedekah dan memperbanyak amal soleh'],
    dalil: [{ teks: '“Tidak ada hari yang amal soleh padanya lebih dicintai Allah daripada hari-hari ini (sepuluh hari awal Zulhijjah).”', sumber: 'Riwayat al-Bukhari (969) dan Abu Dawud (2438), daripada Ibn ‘Abbas r.a.', status: 'sahih' }],
    pautan: [{ to: '/ilmu/qurban-haji?t=zulhijjah', label: 'Kelebihan Zulhijjah' }]
  },
  {
    id: 'arafah',
    nama: 'Hari Arafah',
    e: '⛰️',
    c: ['#fca5a5', '#b91c1c'],
    bulan: 12,
    hari: 9,
    rukyah: true,
    ringkas: 'Hari jemaah haji berwukuf di Arafah. Bagi yang tidak mengerjakan haji, disunatkan berpuasa — di Malaysia mengikut tarikh 9 Zulhijjah rasmi Malaysia. Takbir selepas solat (muqayyad) bermula selepas Subuh hari ini.',
    amalan: ['Puasa sunat hari Arafah', 'Memperbanyak doa dan zikir', 'Takbir selepas setiap solat fardu'],
    dalil: [
      { teks: 'Puasa hari Arafah: “Aku mengharapkan daripada Allah agar ia menghapuskan dosa setahun sebelumnya dan setahun selepasnya.”', sumber: 'Riwayat Muslim (1162), daripada Abu Qatadah r.a.', status: 'sahih' },
      { teks: '“Tidak ada hari yang Allah lebih banyak membebaskan hamba daripada neraka berbanding hari Arafah.”', sumber: 'Riwayat Muslim (1348), daripada ‘Aisyah r.a.', status: 'sahih' }
    ],
    pautan: [{ to: '/ilmu/qurban-haji?t=zulhijjah', label: 'Doa hari Arafah' }]
  },
  {
    id: 'aidiladha',
    nama: 'Hari Raya Aidiladha',
    e: '🐑',
    c: ['#d6b26e', '#7c2d12'],
    bulan: 12,
    hari: 10,
    malam: 'Malam raya (takbir)',
    cuti: true,
    rukyah: true,
    ringkas: 'Hari raya korban, memperingati ketaatan Nabi Ibrahim a.s. dan Nabi Ismail a.s. Ibadah korban boleh dilakukan selepas solat raya hingga sebelum terbenam matahari 13 Zulhijjah. Haram berpuasa pada hari raya dan hari-hari Tasyriq (11–13 Zulhijjah).',
    amalan: ['Solat sunat Aidiladha', 'Ibadah korban', 'Takbir selepas solat fardu hingga Asar 13 Zulhijjah'],
    dalil: [
      { teks: '“Maka dirikanlah solat kerana Tuhanmu dan sembelihlah korban.”', sumber: 'Al-Kauthar: 2', status: 'quran' },
      { teks: '“Hari-hari Tasyriq ialah hari makan dan minum.”', sumber: 'Riwayat Muslim (1141), daripada Nubaisyah al-Hudhali r.a.', status: 'sahih' }
    ],
    pautan: [
      { to: '/ilmu/qurban-haji?t=qurban', label: 'Panduan ibadah korban' },
      { to: '/ilmu/solat-sunat/hari-raya', label: 'Solat sunat hari raya' }
    ]
  }
];

// Istiwa A'zam — matahari tegak di atas Kaabah; bayang objek tegak menunjuk arah bertentangan kiblat.
// Masa ikut pengumuman JAKIM 2026 (28 Mei 5.18 ptg, 16 Julai 5.27 ptg) dan kitab falak (27 Mei / 15 Julai pada tahun lompat).
export interface IstiwaAzam {
  id: string;
  nama: string;
  bulan: number; // Masihi
  hari: number;
  hariLompat: number;
  masa: string; // HH:MM waktu Malaysia (anggaran)
  masaTeks: string;
}

export const ISTIWA_AZAM: IstiwaAzam[] = [
  { id: 'istiwa-mei', nama: 'Istiwa A‘zam (Mei)', bulan: 5, hari: 28, hariLompat: 27, masa: '17:16', masaTeks: 'sekitar 5.16–5.18 petang' },
  { id: 'istiwa-julai', nama: 'Istiwa A‘zam (Julai)', bulan: 7, hari: 16, hariLompat: 15, masa: '17:27', masaTeks: 'sekitar 5.27–5.28 petang' }
];

export const NOTA_TARIKH = [
  'Tarikh dikira daripada takwim Hijrah rasmi JAKIM (zon Kuala Lumpur & Putrajaya) dan dikemas kini setiap minggu.',
  'Awal Ramadan, Hari Raya Aidilfitri dan bulan Zulhijjah tertakluk kepada pengisytiharan rasmi Penyimpan Mohor Besar Raja-Raja selepas cerapan anak bulan.',
  'Hari dalam kalendar Islam bermula selepas Maghrib. “Malam” sesuatu peristiwa ialah malam sebelum tarikh Masihinya.',
  'Status cuti umum merujuk Wilayah Persekutuan Kuala Lumpur; semak jadual rasmi di kabinet.gov.my untuk negeri lain.'
];
