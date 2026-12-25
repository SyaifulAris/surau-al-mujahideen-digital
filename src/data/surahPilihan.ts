// ═══════════════ SURAH PILIHAN ═══════════════
// Surah & ayat yang lazim diamalkan, dengan kelebihan yang bersandar hadis dan status hadisnya dinyatakan.
// Bacaan penuh + terjemahan Basmeih + audio: halaman al-Quran sedia ada (/ilmu/quran/:no).
// MENUNGGU SEMAKAN USTAZ (docs/SEMAKAN-AGAMA.md).
import type { StatusDalil } from './doaPilihan';

export interface SurahPilihan {
  id: string;
  no: number;
  /** Ayat permulaan jika hanya sebahagian surah */
  ayat?: number;
  tajuk?: string;
  julukan?: string;
  amalan: string[];
  kelebihan: { teks: string; sumber: string; status: StatusDalil }[];
  nota?: string;
}

export const SURAH_PILIHAN: SurahPilihan[] = [
  {
    id: 'fatihah',
    no: 1,
    julukan: 'Ummul Kitab — induk al-Quran',
    amalan: ['Rukun dalam setiap rakaat solat', 'Pembuka majlis & doa'],
    kelebihan: [
      { teks: 'Surah yang paling agung dalam al-Quran — as-sab‘ al-mathani (tujuh ayat yang diulang-ulang).', sumber: 'Riwayat al-Bukhari (no. 4474), daripada Abu Sa‘id bin al-Mu‘alla r.a.', status: 'sahih' },
      { teks: 'Tidak sah solat bagi sesiapa yang tidak membaca al-Fatihah.', sumber: 'Riwayat al-Bukhari (no. 756) dan Muslim (no. 394), daripada ‘Ubadah bin al-Samit r.a.', status: 'sahih' }
    ]
  },
  {
    id: 'baqarah',
    no: 2,
    julukan: 'Penghalau syaitan dari rumah',
    amalan: ['Dibaca di rumah', 'Dikhatam secara berperingkat'],
    kelebihan: [
      { teks: '“Jangan jadikan rumah kamu seperti kubur. Sesungguhnya syaitan lari daripada rumah yang dibacakan padanya surah al-Baqarah.”', sumber: 'Riwayat Muslim (no. 780), daripada Abu Hurairah r.a.', status: 'sahih' },
      { teks: 'Al-Baqarah dan Ali ‘Imran (az-zahrawan) akan datang pada hari kiamat seperti dua awan menaungi dan membela pembacanya.', sumber: 'Riwayat Muslim (no. 804), daripada Abu Umamah r.a.', status: 'sahih' }
    ]
  },
  {
    id: 'baqarah-akhir',
    no: 2,
    ayat: 285,
    tajuk: 'Dua ayat terakhir al-Baqarah (285–286)',
    julukan: 'Pencukup pada waktu malam',
    amalan: ['Dibaca setiap malam sebelum tidur'],
    kelebihan: [{ teks: '“Sesiapa yang membaca dua ayat terakhir surah al-Baqarah pada waktu malam, kedua-duanya mencukupinya.”', sumber: 'Riwayat al-Bukhari (no. 5009) dan Muslim (no. 807), daripada Abu Mas‘ud al-Ansari r.a.', status: 'sahih' }]
  },
  {
    id: 'ali-imran-akhir',
    no: 3,
    ayat: 190,
    tajuk: 'Sepuluh ayat terakhir Ali ‘Imran (190–200)',
    julukan: 'Tafakur ulul albab',
    amalan: ['Dibaca ketika bangun malam untuk qiyamullail'],
    kelebihan: [{ teks: 'Nabi SAW bangun pada waktu malam, menyapu wajah, lalu membaca sepuluh ayat terakhir surah Ali ‘Imran sebelum berwuduk dan solat.', sumber: 'Riwayat al-Bukhari (no. 183) dan Muslim (no. 763), daripada Ibn ‘Abbas r.a.', status: 'sahih' }]
  },
  {
    id: 'kahfi',
    no: 18,
    julukan: 'Cahaya antara dua Jumaat',
    amalan: ['Dibaca pada malam atau hari Jumaat', 'Menghafal 10 ayat awal'],
    kelebihan: [
      { teks: '“Sesiapa yang membaca surah al-Kahfi pada hari Jumaat, akan disinari cahaya baginya antara dua Jumaat.”', sumber: 'Riwayat al-Hakim dan al-Baihaqi, daripada Abu Sa‘id al-Khudri r.a.; disahihkan al-Albani (Sahih al-Jami‘ no. 6470)', status: 'sahih' },
      { teks: '“Sesiapa yang menghafal sepuluh ayat awal surah al-Kahfi, dia terpelihara daripada (fitnah) Dajjal.”', sumber: 'Riwayat Muslim (no. 809), daripada Abu al-Darda’ r.a.', status: 'sahih' }
    ]
  },
  {
    id: 'yasin',
    no: 36,
    julukan: 'Lazim dibaca masyarakat — malam Jumaat & majlis tahlil',
    amalan: ['Malam Jumaat (amalan masyarakat)', 'Dibacakan kepada orang yang nazak', 'Majlis tahlil & doa arwah'],
    kelebihan: [
      { teks: '“Bacakanlah Yasin kepada orang yang hampir meninggal dunia dalam kalangan kamu.”', sumber: 'Riwayat Abu Dawud (no. 3121) dan Ibn Majah (no. 1448), daripada Ma‘qil bin Yasar r.a.; disahihkan Ibn Hibban, didhaifkan oleh ulama hadis lain', status: 'dhaif' },
      { teks: '“Setiap sesuatu ada hatinya, dan hati al-Quran ialah Yasin.”', sumber: 'Riwayat al-Tirmizi (no. 2887), daripada Anas r.a.; dinilai dhaif', status: 'dhaif' }
    ],
    nota: 'Hadis kelebihan khusus surah Yasin dinilai dhaif oleh kebanyakan ulama hadis, namun membaca al-Quran secara umum amat dituntut. JAKIM menggalakkan bacaan ayat al-Quran kepada orang yang nazak sebagai doa, sama ada surah ar-Ra‘d, Yasin atau mana-mana surah. Amalan membaca Yasin pada malam Jumaat termasuk perkara khilafiah yang tidak wajar dipertikaikan (e-SMAF JAKIM).'
  },
  {
    id: 'sajdah',
    no: 32,
    julukan: 'Bacaan Nabi sebelum tidur & Subuh Jumaat',
    amalan: ['Dibaca sebelum tidur bersama al-Mulk', 'Rakaat pertama solat Subuh hari Jumaat'],
    kelebihan: [
      { teks: 'Nabi SAW tidak tidur sehingga baginda membaca Alif Lam Mim Tanzil (as-Sajdah) dan Tabarak (al-Mulk).', sumber: 'Riwayat al-Tirmizi (no. 2892) dan Ahmad, daripada Jabir r.a.; disahihkan al-Albani', status: 'sahih' },
      { teks: 'Nabi SAW membaca as-Sajdah dan al-Insan dalam solat Subuh hari Jumaat.', sumber: 'Riwayat al-Bukhari (no. 891) dan Muslim (no. 880), daripada Abu Hurairah r.a.', status: 'sahih' }
    ]
  },
  {
    id: 'rahman',
    no: 55,
    julukan: '“Maka nikmat Tuhan kamu yang manakah yang kamu dustakan?”',
    amalan: ['Dihayati dengan menjawab ayat “fa bi’ayyi ālā’i rabbikumā tukadhdhibān”'],
    kelebihan: [{ teks: 'Nabi SAW membacakan ar-Rahman kepada para sahabat dan bersabda bahawa jin lebih baik sambutannya: setiap kali sampai ayat “fa bi’ayyi ālā’i…”, mereka menjawab: “Lā bisyai’in min ni‘amika rabbanā nukadhdhibu, falakal-ḥamd” (Tiada satu pun nikmat-Mu yang kami dustakan wahai Tuhan kami, bagi-Mu segala puji).', sumber: 'Riwayat al-Tirmizi (no. 3291), daripada Jabir r.a.; dinilai hasan', status: 'hasan' }]
  },
  {
    id: 'waqiah',
    no: 56,
    julukan: 'Peringatan tentang hari kiamat',
    amalan: ['Ramai mengamalkannya pada waktu malam'],
    kelebihan: [{ teks: '“Sesiapa yang membaca surah al-Waqi‘ah setiap malam, dia tidak akan ditimpa kefakiran.”', sumber: 'Riwayat al-Baihaqi dalam Syu‘ab al-Iman, daripada Ibn Mas‘ud r.a.; dinilai dhaif oleh ulama hadis', status: 'dhaif' }],
    nota: 'Hadis kelebihan khusus ini dhaif, namun isi surah ini — tentang tiga golongan manusia di akhirat — amat baik untuk dihayati.'
  },
  {
    id: 'mulk',
    no: 67,
    julukan: 'Al-Mani‘ah — pelindung daripada azab kubur',
    amalan: ['Dibaca setiap malam sebelum tidur'],
    kelebihan: [
      { teks: '“Ada satu surah daripada al-Quran sebanyak tiga puluh ayat yang memberi syafaat kepada pembacanya sehingga dia diampunkan, iaitu Tabārakal-ladhī biyadihil-mulk.”', sumber: 'Riwayat Abu Dawud (no. 1400), al-Tirmizi (no. 2891) dan Ibn Majah (no. 3786), daripada Abu Hurairah r.a.; kata al-Tirmizi: hasan', status: 'hasan' },
      { teks: 'Surah al-Mulk ialah penghalang dan penyelamat yang menyelamatkan pembacanya daripada azab kubur.', sumber: 'Riwayat al-Tirmizi (no. 2890), daripada Ibn ‘Abbas r.a.', status: 'hasan' }
    ]
  },
  {
    id: 'insan',
    no: 76,
    julukan: 'Bacaan Subuh Jumaat',
    amalan: ['Rakaat kedua solat Subuh hari Jumaat'],
    kelebihan: [{ teks: 'Nabi SAW membaca as-Sajdah dan al-Insan (Hal atā ‘alal-insān) dalam solat Subuh hari Jumaat.', sumber: 'Riwayat al-Bukhari (no. 891) dan Muslim (no. 880), daripada Abu Hurairah r.a.', status: 'sahih' }]
  },
  {
    id: 'ala',
    no: 87,
    julukan: 'Bacaan solat Jumaat, hari raya & Witir',
    amalan: ['Rakaat pertama solat Jumaat & hari raya (bersama al-Ghasyiyah)', 'Rakaat pertama Witir'],
    kelebihan: [{ teks: 'Nabi SAW membaca al-A‘la dan al-Ghasyiyah dalam solat dua hari raya dan solat Jumaat.', sumber: 'Riwayat Muslim (no. 878), daripada al-Nu‘man bin Basyir r.a.', status: 'sahih' }]
  },
  {
    id: 'kafirun',
    no: 109,
    julukan: 'Berlepas diri daripada syirik',
    amalan: ['Dibaca sebelum tidur', 'Rakaat pertama sunat Subuh, Maghrib & Witir'],
    kelebihan: [
      { teks: 'Nabi SAW berpesan agar membacanya sebelum tidur kerana ia pelepasan diri daripada syirik.', sumber: 'Riwayat Abu Dawud (no. 5055) dan al-Tirmizi (no. 3403), daripada Naufal al-Asyja‘i r.a.', status: 'hasan' },
      { teks: 'Nabi SAW membaca al-Kafirun dan al-Ikhlas dalam dua rakaat sunat Subuh.', sumber: 'Riwayat Muslim (no. 726), daripada Abu Hurairah r.a.', status: 'sahih' }
    ]
  },
  {
    id: 'ikhlas',
    no: 112,
    julukan: 'Menyamai sepertiga al-Quran',
    amalan: ['Selepas solat fardu', 'Zikir pagi & petang (3 kali)', 'Sebelum tidur'],
    kelebihan: [{ teks: '“Demi Tuhan yang jiwaku di tangan-Nya, sesungguhnya ia (al-Ikhlas) menyamai sepertiga al-Quran.”', sumber: 'Riwayat al-Bukhari (no. 5013), daripada Abu Sa‘id al-Khudri r.a.; juga Muslim (no. 811)', status: 'sahih' }]
  },
  {
    id: 'muawwidzatain',
    no: 113,
    tajuk: 'Al-Falaq & an-Nas (al-Mu‘awwidzatain)',
    julukan: 'Dua surah perlindungan',
    amalan: ['Selepas solat fardu', 'Zikir pagi & petang (3 kali)', 'Sebelum tidur bersama al-Ikhlas — ditiup pada tapak tangan dan disapu ke badan'],
    kelebihan: [
      { teks: '“Tidakkah engkau lihat ayat-ayat yang diturunkan malam ini, tidak pernah dilihat seumpamanya: Qul a‘ūdhu birabbil-falaq dan Qul a‘ūdhu birabbin-nās.”', sumber: 'Riwayat Muslim (no. 814), daripada ‘Uqbah bin ‘Amir r.a.', status: 'sahih' },
      { teks: 'Setiap malam sebelum tidur, Nabi SAW menghimpunkan kedua tapak tangan, meniupnya sambil membaca al-Ikhlas, al-Falaq dan an-Nas, lalu menyapu ke seluruh badan yang terjangkau — tiga kali.', sumber: 'Riwayat al-Bukhari (no. 5017), daripada ‘A’isyah r.a.', status: 'sahih' }
    ],
    nota: 'Surah an-Nas (114) boleh dibuka dari halaman al-Quran.'
  }
];

export const NOTA_SURAH =
  'Kelebihan yang disenaraikan bersandar hadis dengan status dinyatakan. Hadis dhaif tidak dijadikan hujah dalam akidah dan hukum, tetapi jumhur ulama mengharuskan beramal dengannya dalam fadha’il al-a‘mal dengan syarat-syaratnya. Bacaan penuh setiap surah boleh dibuka bersama terjemahan dan audio.';
