// ═══════════════ PUASA & RAMADAN ═══════════════
// Sumber:
//  • Ayat al-Quran: Rasm Uthmani & terjemahan Abdullah Muhammad Basmeih (Quran.com API v4) → puasa-ayat.json
//  • Doa hadis: Hisnul Muslim (hisnmuslim.com) → puasa-doa.json
//  • Hukum & niat: Pejabat Mufti Wilayah Persekutuan (Irsyad Hukum Edisi Khas Ramadan; Risalah Ahlan wa Sahlan ya Ramadan),
//    Jabatan Mufti Pulau Pinang, Fiqh al-Manhaji
//  • Bacaan bilal, doa selepas tarawih (Doa Kamilin) & tahlil selepas witir: Panduan Solat Sunat Tarawih, JAKIM
//    (cetakan ke-17, 2009) — disalin daripada teks bergambar dalam buku tersebut. PERLU SEMAKAN IMAM sebelum diguna.
import type { StatusDalil } from './doaPilihan';
import type { Ayat } from './tahlil';
import type { Niat } from './solatSunat';
import AY from './puasa-ayat.json';
import D from './puasa-doa.json';

export interface Dalil {
  teks: string;
  sumber: string;
  status: StatusDalil;
}
export interface Item {
  e: string;
  t: string;
  d: string;
  dalil?: Dalil[];
}
export interface DoaPuasa {
  id: string;
  tajuk: string;
  ar: string;
  rumi: string;
  ms: string;
  sumber: string;
  status: StatusDalil;
  bilangan?: string;
  nota?: string;
}

export const TAB_PUASA = [
  { id: 'sejarah', t: 'Sejarah', e: '📜' },
  { id: 'ayat', t: 'Ayat al-Quran', e: '📖' },
  { id: 'tatacara', t: 'Tatacara & Niat', e: '🧭' },
  { id: 'sunat', t: 'Sunat & Adab', e: '🌙' },
  { id: 'kelebihan', t: 'Kelebihan', e: '⭐' },
  { id: 'amalan', t: 'Amalan Ramadan', e: '💎' },
  { id: 'tarawih', t: 'Tarawih & Doa', e: '🏮' }
] as const;
export type TabPuasa = (typeof TAB_PUASA)[number]['id'];

// ───────────── 1. SEJARAH ─────────────
export const MAKNA_PUASA = {
  bahasa: 'Dari segi bahasa, puasa (al-ṣaum / al-ṣiyām) bermaksud menahan diri — termasuk menahan diri daripada bercakap, sebagaimana kisah Maryam yang bernazar untuk “berpuasa” daripada berkata-kata (Maryam: 26).',
  syarak: 'Dari segi syarak, puasa ialah menahan diri daripada segala perkara yang membatalkannya, bermula dari terbit fajar hingga terbenam matahari, disertai niat.',
  sumber: 'Pejabat Mufti Wilayah Persekutuan, Risalah Ahlan wa Sahlan ya Ramadan',
  nama: 'Nama “Ramadan” berasal daripada kata al-ramaḍ — panas yang terik. Sebahagian ulama mengaitkannya dengan dosa-dosa yang “dibakar” oleh puasa dan amal soleh pada bulan ini.'
};

export const SEJARAH_PUASA: { e: string; t: string; masa: string; d: string; sumber: string }[] = [
  {
    e: '🏺',
    t: 'Puasa umat terdahulu',
    masa: 'Sebelum Islam',
    d: 'Puasa bukan ibadah baharu. Allah menyatakan puasa turut diwajibkan ke atas umat-umat sebelum kita. Nabi Daud a.s. berpuasa selang sehari — puasa yang paling disukai Allah — dan kaum Yahudi di Madinah berpuasa pada hari ‘Asyura sebagai tanda syukur Allah menyelamatkan Nabi Musa a.s.',
    sumber: 'Al-Baqarah: 183; riwayat al-Bukhari (1131, 2004) dan Muslim (1159)'
  },
  {
    e: '🗓️',
    t: 'Puasa ‘Asyura',
    masa: 'Awal hijrah',
    d: 'Sebelum Ramadan difardukan, Nabi SAW berpuasa pada hari ‘Asyura (10 Muharram) dan menyuruh para sahabat berpuasa. Apabila puasa Ramadan difardukan, puasa ‘Asyura menjadi pilihan (sunat).',
    sumber: 'Riwayat al-Bukhari (2002) dan Muslim (1125), daripada ‘Aisyah r.a.'
  },
  {
    e: '📜',
    t: 'Puasa Ramadan difardukan',
    masa: 'Syaaban, tahun ke-2 Hijrah',
    d: 'Ayat 183–185 surah al-Baqarah diturunkan mewajibkan puasa Ramadan. Pada peringkat awal, orang yang mampu diberi pilihan sama ada berpuasa atau membayar fidyah; kemudian pilihan itu dimansuhkan oleh ayat “Sesiapa yang menyaksikan bulan itu, hendaklah dia berpuasa”.',
    sumber: 'Jabatan Mufti Pulau Pinang; riwayat al-Bukhari (4507) dan Muslim (1145), daripada Salamah bin al-Akwa‘ r.a.'
  },
  {
    e: '🌃',
    t: 'Keringanan pada waktu malam',
    masa: 'Awal pensyariatan',
    d: 'Pada mulanya, sesiapa yang tertidur sebelum berbuka tidak lagi boleh makan dan minum hingga malam berikutnya. Allah kemudian meringankannya dengan ayat 187 al-Baqarah: halal makan, minum dan bersama isteri pada malam hari sehingga jelas terbit fajar.',
    sumber: 'Riwayat al-Bukhari (1915), daripada al-Bara’ bin ‘Azib r.a.; al-Baqarah: 187'
  },
  {
    e: '🕌',
    t: 'Sembilan kali Ramadan',
    masa: 'Tahun 2–10 Hijrah',
    d: 'Rasulullah SAW sempat berpuasa Ramadan sebanyak sembilan kali sepanjang hayat baginda.',
    sumber: 'Al-Nawawi, al-Majmu‘ Syarh al-Muhazzab'
  }
];

export const PERISTIWA_RAMADAN: { e: string; t: string; d: string; sumber: string }[] = [
  { e: '📖', t: 'Nuzul al-Quran', d: 'Al-Quran diturunkan pada bulan Ramadan, pada malam Lailatul Qadar. Wahyu pertama — lima ayat awal surah al-‘Alaq — diterima Nabi SAW di Gua Hira’.', sumber: 'Al-Baqarah: 185; al-Qadr: 1' },
  { e: '⚔️', t: 'Perang Badar al-Kubra', d: 'Berlaku pada 17 Ramadan tahun ke-2 Hijrah — kemenangan besar pertama umat Islam walaupun bilangan mereka jauh lebih kecil.', sumber: 'Ahli sirah (Ibn Ishaq); Ali ‘Imran: 123' },
  { e: '🌾', t: 'Zakat fitrah difardukan', d: 'Zakat fitrah difardukan pada tahun yang sama dengan puasa Ramadan, sebagai penyuci bagi orang yang berpuasa dan makanan bagi golongan miskin.', sumber: 'Riwayat al-Bukhari (1503); riwayat Abu Dawud (1609)' },
  { e: '🕋', t: 'Pembukaan Kota Makkah', d: 'Nabi SAW keluar dari Madinah bersama kira-kira 10,000 tentera pada bulan Ramadan tahun ke-8 Hijrah, lalu Makkah dibuka hampir tanpa pertumpahan darah.', sumber: 'Riwayat al-Bukhari, Kitab al-Maghazi (bab Ghazwah al-Fath fi Ramadan)' },
  { e: '✨', t: 'Lailatul Qadar', d: 'Malam yang lebih baik daripada seribu bulan, dicari pada malam-malam ganjil sepuluh terakhir Ramadan.', sumber: 'Al-Qadr: 1–5; riwayat al-Bukhari (2017)' }
];

export const MALAYSIA_RAMADAN =
  'Di Malaysia, tarikh mula berpuasa dan Hari Raya ditentukan melalui rukyah (melihat anak bulan) dan hisab, kemudian diisytiharkan oleh Penyimpan Mohor Besar Raja-Raja. Sambutan Nuzul al-Quran disambut pada 17 Ramadan.';

// ───────────── 2. AYAT AL-QURAN ─────────────
export type KunciAyatPuasa = keyof typeof AY;
export const ayatPuasa = (k: KunciAyatPuasa): Ayat[] => AY[k] as Ayat[];

export const AYAT_PUASA: { kunci: KunciAyatPuasa; tajuk: string; rujukan: string; surah: number; ayat: number; tazkirah: string }[] = [
  {
    kunci: 'baqarah183_184',
    tajuk: 'Kewajipan puasa & keringanan',
    rujukan: 'Al-Baqarah: 183–184',
    surah: 2,
    ayat: 183,
    tazkirah: 'Matlamat puasa dinyatakan dengan jelas: “supaya kamu bertakwa”. Puasa hanya “beberapa hari yang tertentu”, dan Allah memberi kelonggaran kepada orang sakit dan musafir untuk menggantikannya pada hari lain.'
  },
  {
    kunci: 'baqarah185',
    tajuk: 'Ramadan — bulan al-Quran',
    rujukan: 'Al-Baqarah: 185',
    surah: 2,
    ayat: 185,
    tazkirah: 'Ramadan dimuliakan kerana al-Quran diturunkan padanya. “Allah menghendaki kemudahan bagi kamu dan tidak menghendaki kesukaran” — prinsip penting dalam ibadah puasa. Ayat ini juga menjadi asas bertakbir pada malam raya.'
  },
  {
    kunci: 'baqarah186',
    tajuk: 'Allah dekat & mengabulkan doa',
    rujukan: 'Al-Baqarah: 186',
    surah: 2,
    ayat: 186,
    tazkirah: 'Ayat tentang doa diletakkan di tengah-tengah ayat puasa — isyarat bahawa bulan puasa ialah musim berdoa. Doa orang yang berpuasa ketika berbuka tidak ditolak.'
  },
  {
    kunci: 'baqarah187',
    tajuk: 'Waktu puasa, sahur & iktikaf',
    rujukan: 'Al-Baqarah: 187',
    surah: 2,
    ayat: 187,
    tazkirah: 'Makan dan minum dibenarkan sehingga jelas “benang putih daripada benang hitam” iaitu terbit fajar, kemudian puasa disempurnakan hingga malam. Ayat ini juga menyebut adab iktikaf di masjid.'
  },
  {
    kunci: 'qadr',
    tajuk: 'Surah al-Qadr — Malam Lailatul Qadar',
    rujukan: 'Al-Qadr: 1–5',
    surah: 97,
    ayat: 1,
    tazkirah: 'Satu malam yang lebih baik daripada seribu bulan (lebih kurang 83 tahun). Malaikat dan Jibril turun membawa keberkatan dan kesejahteraan hingga terbit fajar.'
  },
  {
    kunci: 'alaq1_5',
    tajuk: 'Wahyu pertama — Iqra’',
    rujukan: 'Al-‘Alaq: 1–5',
    surah: 96,
    ayat: 1,
    tazkirah: 'Wahyu pertama yang diterima Nabi SAW di Gua Hira’ pada bulan Ramadan — perintah membaca dengan nama Allah. Ramadan ialah masa terbaik untuk kembali mendampingi al-Quran.'
  }
];

// ───────────── 3. TATACARA & NIAT ─────────────
export const SYARAT_WAJIB = ['Islam', 'Baligh', 'Berakal', 'Mampu berpuasa (sihat tubuh badan)', 'Bermukim (tidak bermusafir)'];
export const SYARAT_SAH = ['Islam', 'Berakal / mumayyiz', 'Suci daripada haid dan nifas sepanjang hari', 'Pada hari yang dibenarkan berpuasa (bukan dua Hari Raya dan hari-hari Tasyriq)'];
export const RUKUN_PUASA: Item[] = [
  { e: '💭', t: 'Niat', d: 'Niat di dalam hati untuk setiap hari puasa. Bagi puasa Ramadan (dan puasa wajib lain), niat mesti dibuat pada waktu malam — dari Maghrib hingga sebelum terbit fajar — dan menyebut bahawa ia puasa Ramadan.' },
  { e: '✋', t: 'Menahan diri', d: 'Menahan diri daripada semua perkara yang membatalkan puasa, bermula dari terbit fajar sadiq hingga terbenam matahari.' }
];

export const NIAT_PUASA: Niat[] = [
  {
    label: 'Niat harian',
    ar: 'نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هٰذِهِ السَّنَةِ لِلّٰهِ تَعَالَىٰ',
    rumi: 'Nawaitu ṣauma ghadin ‘an adā’i farḍi syahri Ramaḍāna hādhihis-sanati lillāhi ta‘ālā',
    ms: 'Sahaja aku berpuasa esok hari bagi menunaikan fardu bulan Ramadan tahun ini kerana Allah Taala.'
  },
  {
    label: 'Niat sebulan (berjaga-jaga)',
    ar: 'نَوَيْتُ صَوْمَ جَمِيْعِ شَهْرِ رَمَضَانَ هٰذِهِ السَّنَةِ لِلّٰهِ تَعَالَىٰ',
    rumi: 'Nawaitu ṣauma jamī‘i syahri Ramaḍāna hādhihis-sanati lillāhi ta‘ālā',
    ms: 'Sahaja aku berpuasa sepanjang bulan Ramadan tahun ini kerana Allah Taala.'
  }
];
export const NOTA_NIAT: Dalil[] = [
  { teks: 'Niat tempatnya di dalam hati; melafazkannya dengan lisan adalah sunat untuk membantu hati menetapkan niat.', sumber: 'Pejabat Mufti WP, al-Kafi #1798', status: 'ulama' },
  { teks: '“Sesiapa yang tidak menetapkan niat puasa sebelum fajar, maka tiada puasa baginya.”', sumber: 'Riwayat al-Nasa’i (2331); Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #116', status: 'sahih' },
  { teks: 'Niat puasa sebulan (mengikut pandangan mazhab Maliki) boleh dibuat pada malam pertama Ramadan sebagai langkah berjaga-jaga jika terlupa. Namun dalam mazhab Syafie, niat tetap wajib diperbaharui setiap malam; jika terlupa niat harian, puasanya masih dikira sah dengan niat sebulan itu.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #74; Risalah Ahlan wa Sahlan ya Ramadan', status: 'ulama' },
  { teks: 'Orang yang bangun bersahur dengan tujuan untuk berpuasa sudah dikira berniat, kerana terdetik di hatinya untuk berpuasa bersama perbuatan yang mendorong ke arahnya.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #124', status: 'ulama' }
];

export const PEMBATAL_PUASA: string[] = [
  'Makan atau minum dengan sengaja (jika terlupa, puasa tidak batal dan hendaklah diteruskan).',
  'Memasukkan sesuatu ke dalam rongga badan melalui saluran yang terbuka — mulut, hidung, telinga, qubul atau dubur — dengan sengaja.',
  'Muntah dengan sengaja (muntah yang tidak disengajakan tidak membatalkan puasa).',
  'Bersetubuh pada siang hari Ramadan (wajib qada dan kaffarah).',
  'Mengeluarkan mani dengan sengaja.',
  'Kedatangan haid atau nifas.',
  'Gila (hilang akal).',
  'Murtad.'
];
export const SUMBER_PEMBATAL = 'Pejabat Mufti WP — Irsyad Hukum Khas Ramadan #111, #115 & #192; Fiqh al-Manhaji';

export const TIDAK_BATAL: string[] = [
  'Makan atau minum kerana terlupa.',
  'Suntikan atau vaksin yang tidak melalui rongga terbuka.',
  'Muntah atau rasa loya yang tidak disengajakan.',
  'Berkumur dan memasukkan air ke hidung ketika wuduk tanpa berlebih-lebihan.',
  'Bangun pagi dalam keadaan berjunub, kemudian mandi selepas Subuh.'
];
export const SUMBER_TIDAK_BATAL = 'Pejabat Mufti WP — Irsyad Hukum Khas Ramadan #164, #176 & #192; riwayat al-Bukhari (1926) dan Muslim (1109)';

export const RUKHSAH: Item[] = [
  { e: '🧳', t: 'Musafir', d: 'Harus berbuka jika perjalanan mencapai jarak qasar (dua marhalah) dan bermula sebelum fajar; wajib qada. Jika mampu berpuasa tanpa kesukaran, berpuasa lebih utama.' },
  { e: '🤒', t: 'Sakit', d: 'Harus berbuka jika berpuasa memudaratkan atau melambatkan kesembuhan; wajib qada apabila sihat.' },
  { e: '🧓', t: 'Tua & sakit berpanjangan', d: 'Orang tua yang tidak lagi mampu, atau pesakit yang tiada harapan sembuh, tidak wajib berpuasa tetapi wajib membayar fidyah (secupak makanan asasi) bagi setiap hari.' },
  { e: '🤰', t: 'Hamil & menyusukan', d: 'Harus berbuka jika bimbang akan diri sendiri atau anak. Wajib qada; jika berbuka kerana bimbang akan anak sahaja, wajib qada dan fidyah.' },
  { e: '🩸', t: 'Haid & nifas', d: 'Haram berpuasa ketika haid dan nifas; wajib qada pada hari lain.' }
];
export const KAFFARAH: Dalil = {
  teks: 'Kaffarah bagi suami yang bersetubuh dengan sengaja pada siang Ramadan: memerdekakan seorang hamba; jika tidak mampu, berpuasa dua bulan berturut-turut; jika tidak mampu, memberi makan 60 orang miskin — di samping mengqada puasa hari tersebut.',
  sumber: 'Riwayat al-Bukhari (1936) dan Muslim (1111); Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #161',
  status: 'sahih'
};
export const NOTA_IMSAK = 'Waktu imsak (lazimnya kira-kira 10 minit sebelum Subuh) ialah peringatan untuk berhati-hati. Makan dan minum masih harus sehingga masuk waktu Subuh (terbit fajar sadiq).';

// ───────────── 4. SUNAT & ADAB ─────────────
export const SUNAT_PUASA: Item[] = [
  { e: '🍽️', t: 'Bersahur', d: 'Bersahur walaupun dengan seteguk air, kerana padanya ada keberkatan.', dalil: [{ teks: '“Bersahurlah kamu, kerana pada sahur itu ada keberkatan.”', sumber: 'Riwayat al-Bukhari (1923) dan Muslim (1095)', status: 'sahih' }] },
  { e: '⏰', t: 'Melewatkan sahur', d: 'Bersahur hampir dengan waktu fajar.', dalil: [{ teks: 'Zaid bin Thabit r.a.: jarak antara sahur Nabi SAW dan solat Subuh lebih kurang kadar membaca 50 ayat.', sumber: 'Riwayat al-Bukhari (1921) dan Muslim (1097)', status: 'sahih' }] },
  { e: '🌇', t: 'Menyegerakan berbuka', d: 'Berbuka sebaik sahaja pasti matahari terbenam.', dalil: [{ teks: '“Manusia sentiasa dalam kebaikan selama mana mereka menyegerakan berbuka.”', sumber: 'Riwayat al-Bukhari (1957) dan Muslim (1098)', status: 'sahih' }] },
  { e: '🌴', t: 'Berbuka dengan kurma atau air', d: 'Berbuka dengan rutab (kurma basah); jika tiada, dengan tamar; jika tiada, dengan beberapa teguk air — sebelum solat Maghrib.', dalil: [{ teks: 'Anas r.a.: Nabi SAW berbuka dengan beberapa biji rutab sebelum solat; jika tiada, dengan tamar; jika tiada, dengan beberapa teguk air.', sumber: 'Riwayat Abu Dawud (2356) dan al-Tirmizi (696)', status: 'hasan' }] },
  { e: '🤲', t: 'Berdoa ketika berbuka', d: 'Doa orang yang berpuasa ketika berbuka tidak ditolak. Doa berbuka dibaca sejurus selepas berbuka.', dalil: [{ teks: '“Sesungguhnya bagi orang yang berpuasa ketika berbuka ada doa yang tidak ditolak.”', sumber: 'Riwayat Ibn Majah (1753); sanadnya hasan menurut Syeikh Syu‘aib al-Arna’ut (Pejabat Mufti WP, Irsyad al-Hadith #196)', status: 'hasan' }] },
  { e: '🤐', t: 'Menjaga lidah & anggota', d: 'Menjauhi dusta, mengumpat, mencela dan perbuatan sia-sia. Jika dicela, katakan “Aku sedang berpuasa”.', dalil: [{ teks: '“Sesiapa yang tidak meninggalkan kata-kata dusta dan beramal dengannya, maka Allah tidak berhajat kepada dia meninggalkan makan dan minumnya.”', sumber: 'Riwayat al-Bukhari (1903)', status: 'sahih' }, { teks: '“Jika seseorang mencelanya atau mengajaknya bergaduh, hendaklah dia berkata: Sesungguhnya aku sedang berpuasa.”', sumber: 'Riwayat al-Bukhari (1894) dan Muslim (1151)', status: 'sahih' }] },
  { e: '📿', t: 'Memperbanyak tilawah, zikir & sedekah', d: 'Mengisi masa dengan al-Quran, zikir, doa dan bersedekah seperti amalan Nabi SAW pada bulan Ramadan.' },
  { e: '🚿', t: 'Mandi junub sebelum fajar', d: 'Sunat mandi wajib sebelum terbit fajar bagi yang berjunub, walaupun puasa tetap sah jika mandi selepas Subuh.' },
  { e: '🍲', t: 'Memberi makan orang berbuka', d: 'Menjamu orang yang berpuasa, walaupun sedikit — pahalanya seperti pahala orang yang berpuasa itu.' }
];
export const MAKRUH_PUASA: string[] = [
  'Bersugi (memberus gigi) selepas tergelincir matahari, menurut mazhab Syafie.',
  'Berkumur atau memasukkan air ke hidung secara berlebihan.',
  'Merasa makanan tanpa keperluan.',
  'Bercakap perkara sia-sia, bertengkar dan banyak tidur sehingga meninggalkan ibadah.'
];

// ───────────── 5. KELEBIHAN ─────────────
export const KELEBIHAN_PUASA: Item[] = [
  { e: '🕊️', t: 'Diampunkan dosa yang lalu', d: 'Puasa Ramadan kerana iman dan mengharap pahala menghapuskan dosa-dosa yang telah lalu.', dalil: [{ teks: '“Sesiapa yang berpuasa Ramadan dengan penuh keimanan dan mengharap pahala, diampunkan baginya dosa-dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (38) dan Muslim (760)', status: 'sahih' }] },
  { e: '🎁', t: 'Allah sendiri yang membalasnya', d: 'Puasa ialah ibadah rahsia antara hamba dan Allah, maka ganjarannya tidak terhad.', dalil: [{ teks: 'Firman Allah dalam hadis qudsi: “Setiap amalan anak Adam adalah untuknya kecuali puasa; sesungguhnya ia untuk-Ku dan Akulah yang akan membalasnya.”', sumber: 'Riwayat al-Bukhari (1904) dan Muslim (1151)', status: 'sahih' }] },
  { e: '🛡️', t: 'Puasa adalah perisai', d: 'Puasa melindungi daripada maksiat di dunia dan api neraka di akhirat.', dalil: [{ teks: '“Puasa itu perisai. Maka apabila salah seorang daripada kamu berpuasa, janganlah dia bercakap kotor dan jangan berbuat bising.”', sumber: 'Riwayat al-Bukhari (1904) dan Muslim (1151)', status: 'sahih' }] },
  { e: '😊', t: 'Dua kegembiraan', d: 'Gembira ketika berbuka dan gembira ketika bertemu Tuhannya.', dalil: [{ teks: '“Bagi orang yang berpuasa ada dua kegembiraan: ketika dia berbuka dia bergembira, dan ketika dia bertemu Tuhannya dia bergembira dengan puasanya.”', sumber: 'Riwayat al-Bukhari (1904) dan Muslim (1151)', status: 'sahih' }] },
  { e: '🌸', t: 'Bau mulut lebih harum di sisi Allah', d: 'Perubahan bau mulut orang berpuasa lebih harum di sisi Allah daripada bau kasturi.', dalil: [{ teks: '“Demi Tuhan yang jiwa Muhammad di tangan-Nya, bau mulut orang yang berpuasa lebih harum di sisi Allah daripada bau kasturi.”', sumber: 'Riwayat al-Bukhari (1904) dan Muslim (1151)', status: 'sahih' }] },
  { e: '🚪', t: 'Pintu al-Rayyan', d: 'Satu pintu syurga yang dikhususkan untuk orang-orang yang berpuasa.', dalil: [{ teks: '“Sesungguhnya di syurga ada satu pintu yang dinamakan al-Rayyan; orang-orang yang berpuasa masuk melaluinya pada hari kiamat, dan tiada orang lain yang masuk melaluinya.”', sumber: 'Riwayat al-Bukhari (1896) dan Muslim (1152)', status: 'sahih' }] },
  { e: '🔓', t: 'Pintu syurga dibuka, syaitan dibelenggu', d: 'Suasana Ramadan memudahkan manusia melakukan kebaikan.', dalil: [{ teks: '“Apabila masuk bulan Ramadan, dibuka pintu-pintu syurga, ditutup pintu-pintu neraka dan syaitan-syaitan dibelenggu.”', sumber: 'Riwayat al-Bukhari (1899) dan Muslim (1079)', status: 'sahih' }] },
  { e: '💬', t: 'Doa yang mustajab', d: 'Doa orang yang berpuasa termasuk doa yang tidak ditolak.', dalil: [{ teks: '“Tiga golongan yang doa mereka tidak ditolak: orang yang berpuasa sehingga dia berbuka, pemimpin yang adil, dan doa orang yang dizalimi.”', sumber: 'Riwayat al-Tirmizi (3598); Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #99', status: 'hasan' }] }
];

// ───────────── 6. AMALAN BERGANJARAN BESAR ─────────────
export const AMALAN_RAMADAN: Item[] = [
  { e: '🏮', t: 'Qiyam Ramadan (tarawih)', d: 'Menghidupkan malam Ramadan dengan solat tarawih dan witir. Solat bersama imam hingga selesai dikira seperti qiyam sepanjang malam.', dalil: [{ teks: '“Sesiapa yang menghidupkan (malam) Ramadan dengan penuh keimanan dan mengharap pahala, diampunkan dosa-dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (37) dan Muslim (759)', status: 'sahih' }, { teks: '“Sesiapa yang solat bersama imam sehingga imam selesai, dituliskan baginya pahala qiyam semalaman.”', sumber: 'Riwayat al-Tirmizi (806); kata al-Tirmizi: hasan sahih', status: 'sahih' }] },
  { e: '✨', t: 'Mencari Lailatul Qadar', d: 'Bersungguh-sungguh beribadah pada sepuluh malam terakhir, terutamanya malam-malam ganjil.', dalil: [{ teks: '“Sesiapa yang menghidupkan malam al-Qadar dengan penuh keimanan dan mengharap pahala, diampunkan dosa-dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (1901) dan Muslim (760)', status: 'sahih' }, { teks: '“Carilah Lailatul Qadar pada malam-malam ganjil daripada sepuluh malam terakhir Ramadan.”', sumber: 'Riwayat al-Bukhari (2017), daripada ‘Aisyah r.a.', status: 'sahih' }] },
  { e: '🔥', t: 'Bersungguh-sungguh pada 10 malam terakhir', d: 'Nabi SAW mengetatkan kainnya (bersungguh-sungguh beribadah), menghidupkan malam dan mengejutkan ahli keluarganya.', dalil: [{ teks: '‘Aisyah r.a.: Apabila masuk sepuluh (malam terakhir), Nabi SAW mengetatkan kainnya, menghidupkan malamnya dan mengejutkan ahli keluarganya.', sumber: 'Riwayat al-Bukhari (2024) dan Muslim (1174)', status: 'sahih' }] },
  { e: '🕌', t: 'Iktikaf di masjid', d: 'Berdiam diri di masjid dengan niat iktikaf untuk beribadah, terutamanya pada sepuluh hari terakhir.', dalil: [{ teks: '‘Aisyah r.a.: Nabi SAW beriktikaf pada sepuluh hari terakhir Ramadan sehingga baginda wafat.', sumber: 'Riwayat al-Bukhari (2026) dan Muslim (1172)', status: 'sahih' }] },
  { e: '📖', t: 'Tadarus & mengkhatam al-Quran', d: 'Ramadan bulan al-Quran. Jibril a.s. bertadarus al-Quran bersama Nabi SAW setiap malam Ramadan.', dalil: [{ teks: 'Ibn ‘Abbas r.a.: Jibril menemui Nabi SAW setiap malam Ramadan lalu bertadarus al-Quran bersama baginda.', sumber: 'Riwayat al-Bukhari (6) dan Muslim (2308)', status: 'sahih' }] },
  { e: '💝', t: 'Bersedekah & bermurah hati', d: 'Nabi SAW manusia paling pemurah, dan baginda lebih pemurah lagi pada bulan Ramadan — lebih laju daripada angin yang bertiup.', dalil: [{ teks: 'Rasulullah SAW adalah manusia yang paling pemurah, dan baginda paling pemurah pada bulan Ramadan ketika Jibril menemuinya.', sumber: 'Riwayat al-Bukhari (6) dan Muslim (2308)', status: 'sahih' }] },
  { e: '🍲', t: 'Memberi makan orang berbuka', d: 'Mendapat pahala seperti orang yang berpuasa itu tanpa mengurangkan pahalanya sedikit pun.', dalil: [{ teks: '“Sesiapa yang memberi makan orang yang berpuasa untuk berbuka, baginya pahala seperti pahala orang itu tanpa dikurangkan sedikit pun daripada pahala orang yang berpuasa.”', sumber: 'Riwayat al-Tirmizi (807); kata al-Tirmizi: hasan sahih', status: 'sahih' }] },
  { e: '🕋', t: 'Umrah pada bulan Ramadan', d: 'Pahala umrah pada bulan Ramadan menyamai pahala haji.', dalil: [{ teks: '“Umrah pada bulan Ramadan menyamai (pahala) haji.”', sumber: 'Riwayat al-Bukhari (1782) dan Muslim (1256)', status: 'sahih' }] },
  { e: '🌾', t: 'Menunaikan zakat fitrah', d: 'Wajib ke atas setiap Muslim yang berkemampuan, ditunaikan sebelum solat Hari Raya — penyuci bagi orang yang berpuasa.', dalil: [{ teks: 'Ibn ‘Abbas r.a.: Rasulullah SAW mewajibkan zakat fitrah sebagai penyuci bagi orang yang berpuasa daripada perkara sia-sia dan kata-kata kotor, serta makanan bagi orang miskin.', sumber: 'Riwayat Abu Dawud (1609)', status: 'hasan' }] },
  { e: '6️⃣', t: 'Puasa enam hari Syawal', d: 'Disusuli selepas Ramadan — pahalanya seperti berpuasa sepanjang tahun.', dalil: [{ teks: '“Sesiapa yang berpuasa Ramadan kemudian diikuti dengan enam hari pada bulan Syawal, maka ia seperti berpuasa sepanjang tahun.”', sumber: 'Riwayat Muslim (1164)', status: 'sahih' }] }
];

// ───────────── DOA-DOA PUASA & RAMADAN ─────────────
export const DOA_PUASA: DoaPuasa[] = [
  {
    id: 'sambut-ramadan',
    tajuk: 'Doa menyambut Ramadan',
    ar: 'اللّٰهُمَّ سَلِّمْنِي إِلَىٰ رَمَضَانَ، وَسَلِّمْ لِي رَمَضَانَ، وَتَسَلَّمْهُ مِنِّي مُتَقَبَّلًا',
    rumi: 'Allāhumma sallimnī ilā Ramaḍān, wa sallim lī Ramaḍān, wa tasallamhu minnī mutaqabbalā',
    ms: 'Ya Allah, sejahterakanlah aku sehingga datangnya Ramadan, sejahterakanlah Ramadan bagiku, dan terimalah (ibadah)ku pada bulan itu.',
    sumber: 'Doa para salaf, dinukil Ibn Rajab dalam Lata’if al-Ma‘arif; Pejabat Mufti WP, Risalah Ahlan wa Sahlan ya Ramadan',
    status: 'ulama'
  },
  {
    id: 'hilal',
    tajuk: 'Doa melihat anak bulan',
    ar: D.hilal,
    rumi: 'Allāhu akbar, Allāhumma ahillahu ‘alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu rabbanā wa tarḍā, rabbunā wa rabbukallāh',
    ms: 'Allah Maha Besar. Ya Allah, terbitkanlah anak bulan ini kepada kami dengan keamanan dan keimanan, keselamatan dan Islam, serta taufik kepada apa yang Engkau cintai dan redai, wahai Tuhan kami. Tuhan kami dan Tuhanmu (wahai anak bulan) ialah Allah.',
    sumber: 'Riwayat al-Tirmizi (3451) dan al-Darimi; Hisnul Muslim (no. 175)',
    status: 'hasan'
  },
  {
    id: 'berbuka-laka-sumtu',
    tajuk: 'Doa berbuka puasa (lazim di Malaysia)',
    ar: 'اللّٰهُمَّ لَكَ صُمْتُ، وَبِكَ آمَنْتُ، وَعَلَىٰ رِزْقِكَ أَفْطَرْتُ',
    rumi: 'Allāhumma laka ṣumtu, wa bika āmantu, wa ‘alā rizqika afṭartu',
    ms: 'Ya Allah, untuk-Mu aku berpuasa, kepada-Mu aku beriman, dan dengan rezeki-Mu aku berbuka.',
    sumber: 'Riwayat Abu Dawud (2358) secara mursal daripada Mu‘az bin Zuhrah; Pejabat Mufti WP, Irsyad Hukum Edisi Khas Ramadan #289',
    status: 'dhaif',
    nota: 'Hadis mursal (daif), namun boleh diamalkan kerana ulama sepakat hadis daif boleh diamalkan dalam bab fada’il al-a‘mal. Tambahan “wa bika āmantu” tidak menjadi kesalahan kerana maknanya benar. Afdal dibaca sejurus selepas berbuka.'
  },
  {
    id: 'berbuka-zama',
    tajuk: 'Doa selepas berbuka (dibaca Nabi SAW)',
    ar: D.berbuka_zama,
    rumi: 'Dhahabaẓ-ẓama’u wabtallatil-‘urūqu, wa thabatal-ajru in syā’ Allāh',
    ms: 'Telah hilang dahaga, telah basah urat-urat, dan telah tetap pahala, insya-Allah.',
    sumber: 'Riwayat Abu Dawud (2357), daripada Ibn ‘Umar r.a.; Hisnul Muslim (no. 176)',
    status: 'hasan'
  },
  {
    id: 'berbuka-rahmah',
    tajuk: 'Doa ‘Abdullah bin ‘Amru ketika berbuka',
    ar: D.berbuka_rahmah,
    rumi: 'Allāhumma innī as’aluka biraḥmatikal-latī wasi‘at kulla syai’in an taghfira lī',
    ms: 'Ya Allah, aku memohon kepada-Mu dengan rahmat-Mu yang meliputi segala sesuatu, agar Engkau mengampuniku.',
    sumber: 'Riwayat Ibn Majah (1753); Hisnul Muslim (no. 177); Pejabat Mufti WP, Irsyad Hukum Khas Ramadan #99',
    status: 'hasan'
  },
  {
    id: 'afthara',
    tajuk: 'Doa apabila berbuka di rumah orang',
    ar: D.afthara,
    rumi: 'Afṭara ‘indakumuṣ-ṣā’imūn, wa akala ṭa‘āmakumul-abrār, wa ṣallat ‘alaikumul-malā’ikah',
    ms: 'Semoga orang-orang yang berpuasa berbuka di sisi kamu, orang-orang yang baik memakan makanan kamu, dan para malaikat mendoakan kamu.',
    sumber: 'Riwayat Abu Dawud (3854); Hisnul Muslim (no. 184)',
    status: 'sahih'
  },
  {
    id: 'inni-saim',
    tajuk: 'Apabila dicela ketika berpuasa',
    ar: D.inni_saim,
    rumi: 'Innī ṣā’im, innī ṣā’im',
    ms: 'Sesungguhnya aku sedang berpuasa, sesungguhnya aku sedang berpuasa.',
    sumber: 'Riwayat al-Bukhari (1894) dan Muslim (1151); Hisnul Muslim (no. 186)',
    status: 'sahih'
  },
  {
    id: 'lailatul-qadar',
    tajuk: 'Doa Lailatul Qadar',
    ar: 'اللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    rumi: 'Allāhumma innaka ‘afuwwun tuḥibbul-‘afwa fa‘fu ‘annī',
    ms: 'Ya Allah, sesungguhnya Engkau Maha Pemaaf, Engkau suka memaafkan, maka maafkanlah aku.',
    sumber: 'Riwayat al-Tirmizi (3513) dan Ibn Majah (3850), daripada ‘Aisyah r.a.; kata al-Tirmizi: hasan sahih',
    status: 'sahih',
    bilangan: 'Sebanyak mungkin'
  }
];

// ───────────── 7. TARAWIH (amalan lazim Malaysia — Panduan JAKIM) ─────────────
export type Siapa = 'Bilal' | 'Jemaah' | 'Imam';
export interface Seruan {
  siapa: Siapa;
  ar: string;
  rumi: string;
  ms: string;
}

const SELAWAT_PENDEK: Seruan[] = [
  { siapa: 'Bilal', ar: 'اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', rumi: 'Allāhumma ṣalli ‘alā Muḥammad', ms: 'Ya Allah, limpahkanlah selawat ke atas Muhammad.' },
  { siapa: 'Jemaah', ar: 'صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ', rumi: 'Ṣallallāhu ‘alaihi wa sallam', ms: 'Semoga Allah melimpahkan selawat dan salam ke atas baginda.' }
];
const SELAWAT_SAYYIDINA: Seruan[] = [
  { siapa: 'Bilal', ar: 'اللّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ', rumi: 'Allāhumma ṣalli ‘alā sayyidinā Muḥammad', ms: 'Ya Allah, limpahkanlah selawat ke atas penghulu kami, Muhammad.' },
  { siapa: 'Jemaah', ar: 'صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ', rumi: 'Ṣallallāhu ‘alaihi wa sallam', ms: 'Semoga Allah melimpahkan selawat dan salam ke atas baginda.' }
];
const SELAWAT_PANJANG: Seruan[] = [
  { siapa: 'Bilal', ar: 'اللّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا وَحَبِيبِنَا وَشَفِيعِنَا وَذُخْرِنَا وَمَوْلَانَا مُحَمَّدٍ', rumi: 'Allāhumma ṣalli ‘alā sayyidinā wa ḥabībinā wa syafī‘inā wa dhukhrinā wa maulānā Muḥammad', ms: 'Ya Allah, limpahkanlah selawat ke atas penghulu kami, kekasih kami, pemberi syafaat kami, simpanan kami dan pemimpin kami, Muhammad.' },
  { siapa: 'Jemaah', ar: 'صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ', rumi: 'Ṣallallāhu ‘alaihi wa sallam', ms: 'Semoga Allah melimpahkan selawat dan salam ke atas baginda.' }
];

/** Sebelum memulakan tarawih */
export const TARAWIH_PEMBUKAAN: Seruan[] = [
  { siapa: 'Bilal', ar: 'سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ', rumi: 'Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥaula wa lā quwwata illā billāhil-‘aliyyil-‘aẓīm', ms: 'Maha Suci Allah, segala puji bagi Allah, tiada tuhan melainkan Allah, Allah Maha Besar; tiada daya dan kekuatan melainkan dengan Allah Yang Maha Tinggi lagi Maha Agung.' },
  ...SELAWAT_SAYYIDINA,
  ...SELAWAT_SAYYIDINA,
  ...SELAWAT_PANJANG,
  { siapa: 'Bilal', ar: 'صَلَاةُ التَّرَاوِيحِ مِنْ قِيَامِ شَهْرِ رَمَضَانَ أَثَابَكُمُ اللّٰهُ', rumi: 'Ṣalātut-tarāwīḥi min qiyāmi syahri Ramaḍān, athābakumullāh', ms: 'Solat tarawih daripada qiyam bulan Ramadan — semoga Allah memberi ganjaran kepada kamu.' },
  { siapa: 'Jemaah', ar: 'الصَّلَاةُ لَا إِلٰهَ إِلَّا اللّٰهُ', rumi: 'Aṣ-ṣalātu lā ilāha illallāh', ms: '(Marilah) solat — tiada tuhan melainkan Allah.' }
];

/** Selepas rakaat ke-2, 6, 10, 14, 18 */
export const TARAWIH_SET_GANJIL: Seruan[] = [
  { siapa: 'Bilal', ar: 'فَضْلًا مِنَ اللّٰهِ وَنِعْمَةً', rumi: 'Faḍlan minallāhi wa ni‘mah', ms: '(Ini adalah) kurniaan dan nikmat daripada Allah.' },
  { siapa: 'Jemaah', ar: 'وَمَغْفِرَةً وَرَحْمَةً، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', rumi: 'Wa maghfiratan wa raḥmah, lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa huwa ‘alā kulli syai’in qadīr', ms: 'Dan keampunan serta rahmat. Tiada tuhan melainkan Allah, Yang Esa, tiada sekutu bagi-Nya; bagi-Nya kerajaan dan Dia Maha Berkuasa atas segala sesuatu.' },
  ...SELAWAT_PENDEK,
  { siapa: 'Bilal', ar: 'الْبَدْرُ الْمُنِيرُ مُحَمَّدٌ', rumi: 'Al-badrul-munīru Muḥammad', ms: 'Bulan purnama yang bercahaya — (Nabi) Muhammad.' },
  { siapa: 'Jemaah', ar: 'صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ', rumi: 'Ṣallallāhu ‘alaihi wa sallam', ms: 'Semoga Allah melimpahkan selawat dan salam ke atas baginda.' }
];

/** Selepas rakaat ke-4, 8, 12, 16, 20 (bahagian pertama) */
export const TARAWIH_SET_GENAP: Seruan[] = [
  { siapa: 'Bilal', ar: 'سُبْحَانَ الْمَلِكِ الْمَعْبُودِ', rumi: 'Subḥānal-malikil-ma‘būd', ms: 'Maha Suci Raja yang disembah.' },
  { siapa: 'Jemaah', ar: 'سُبْحَانَ الْمَلِكِ الْمَوْجُودِ، سُبْحَانَ الْمَلِكِ الْحَيِّ الَّذِي لَا يَنَامُ وَلَا يَمُوتُ وَلَا يَفُوتُ أَبَدًا، سُبُّوحٌ قُدُّوسٌ رَبُّنَا وَرَبُّ الْمَلَائِكَةِ وَالرُّوحِ، سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ', rumi: 'Subḥānal-malikil-maujūd, subḥānal-malikil-ḥayyil-ladhī lā yanāmu wa lā yamūtu wa lā yafūtu abadā, subbūḥun quddūsun rabbunā wa rabbul-malā’ikati war-rūḥ, subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥaula wa lā quwwata illā billāhil-‘aliyyil-‘aẓīm', ms: 'Maha Suci Raja yang wujud; Maha Suci Raja Yang Maha Hidup, yang tidak tidur, tidak mati dan tidak lenyap selama-lamanya; Maha Suci lagi Maha Kudus Tuhan kami, Tuhan para malaikat dan Jibril. Maha Suci Allah, segala puji bagi Allah, tiada tuhan melainkan Allah, Allah Maha Besar; tiada daya dan kekuatan melainkan dengan Allah Yang Maha Tinggi lagi Maha Agung.' },
  ...SELAWAT_PENDEK,
  ...SELAWAT_SAYYIDINA,
  ...SELAWAT_PANJANG
];

/** Doa imam selepas setiap 4 rakaat (selepas rakaat 4, 8, 12, 16) */
export const DOA_IMAM_EMPAT: Seruan = {
  siapa: 'Imam',
  ar: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ. اللّٰهُمَّ إِنَّا نَسْأَلُكَ رِضَاكَ وَالْجَنَّةَ، وَنَعُوذُ بِكَ مِنْ سَخَطِكَ وَالنَّارِ. اللّٰهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنَّا وَعَنْ وَالِدِينَا وَعَنْ جَمِيعِ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
  rumi: 'Bismillāhir-raḥmānir-raḥīm. Allāhumma innā nas’aluka riḍāka wal-jannah, wa na‘ūdhu bika min sakhaṭika wan-nār. Allāhumma innaka ‘afuwwun karīmun tuḥibbul-‘afwa fa‘fu ‘annā wa ‘an wālidīnā wa ‘an jamī‘il-muslimīna wal-muslimāt, biraḥmatika yā arḥamar-rāḥimīn, wal-ḥamdu lillāhi rabbil-‘ālamīn',
  ms: 'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang. Ya Allah, kami memohon keredaan-Mu dan syurga, dan kami berlindung dengan-Mu daripada kemurkaan-Mu dan neraka. Ya Allah, sesungguhnya Engkau Maha Pemaaf lagi Maha Mulia, Engkau suka memaafkan, maka maafkanlah kami, kedua ibu bapa kami dan seluruh muslimin dan muslimat, dengan rahmat-Mu wahai Yang Maha Penyayang. Segala puji bagi Allah, Tuhan sekalian alam.'
};

/** Bilal menyebut Khulafa’ al-Rasyidin selepas doa imam (rakaat 4, 8, 12, 16) */
export const KHALIFAH: { selepas: number; bilal: Seruan; jemaah: Seruan }[] = [
  {
    selepas: 4,
    bilal: { siapa: 'Bilal', ar: 'الْخَلِيفَةُ الْأَوَّلُ أَمِيرُ الْمُؤْمِنِينَ سَيِّدُنَا أَبُو بَكْرٍ الصِّدِّيقُ', rumi: 'Al-khalīfatul-awwalu amīrul-mu’minīna sayyidunā Abū Bakrinis-Ṣiddīq', ms: 'Khalifah pertama, Amirul Mukminin, penghulu kami Abu Bakar al-Siddiq.' },
    jemaah: { siapa: 'Jemaah', ar: 'رَضِيَ اللّٰهُ عَنْهُ', rumi: 'Raḍiyallāhu ‘anh', ms: 'Semoga Allah meredainya.' }
  },
  {
    selepas: 8,
    bilal: { siapa: 'Bilal', ar: 'الْخَلِيفَةُ الثَّانِي أَمِيرُ الْمُؤْمِنِينَ سَيِّدُنَا عُمَرُ بْنُ الْخَطَّابِ', rumi: 'Al-khalīfatuth-thānī amīrul-mu’minīna sayyidunā ‘Umarubnul-Khaṭṭāb', ms: 'Khalifah kedua, Amirul Mukminin, penghulu kami ‘Umar bin al-Khattab.' },
    jemaah: { siapa: 'Jemaah', ar: 'رَضِيَ اللّٰهُ عَنْهُ', rumi: 'Raḍiyallāhu ‘anh', ms: 'Semoga Allah meredainya.' }
  },
  {
    selepas: 12,
    bilal: { siapa: 'Bilal', ar: 'الْخَلِيفَةُ الثَّالِثُ أَمِيرُ الْمُؤْمِنِينَ سَيِّدُنَا عُثْمَانُ بْنُ عَفَّانَ', rumi: 'Al-khalīfatuth-thālithu amīrul-mu’minīna sayyidunā ‘Uthmānubnu ‘Affān', ms: 'Khalifah ketiga, Amirul Mukminin, penghulu kami ‘Uthman bin ‘Affan.' },
    jemaah: { siapa: 'Jemaah', ar: 'رَضِيَ اللّٰهُ عَنْهُ', rumi: 'Raḍiyallāhu ‘anh', ms: 'Semoga Allah meredainya.' }
  },
  {
    selepas: 16,
    bilal: { siapa: 'Bilal', ar: 'الْخَلِيفَةُ الرَّابِعُ أَمِيرُ الْمُؤْمِنِينَ سَيِّدُنَا عَلِيُّ بْنُ أَبِي طَالِبٍ', rumi: 'Al-khalīfatur-rābi‘u amīrul-mu’minīna sayyidunā ‘Aliyyubnu Abī Ṭālib', ms: 'Khalifah keempat, Amirul Mukminin, penghulu kami ‘Ali bin Abi Talib.' },
    jemaah: { siapa: 'Jemaah', ar: 'كَرَّمَ اللّٰهُ وَجْهَهُ', rumi: 'Karramallāhu wajhah', ms: 'Semoga Allah memuliakan wajahnya.' }
  }
];

/** Doa selepas selesai 20 (atau 8) rakaat tarawih — “Doa Kamilin” */
export const DOA_KAMILIN: DoaPuasa = {
  id: 'kamilin',
  tajuk: 'Doa selepas tarawih (Doa Kamilin)',
  ar:
    'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ. الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِهِ وَصَحْبِهِ أَجْمَعِينَ.\n' +
    'اللّٰهُمَّ اجْعَلْنَا بِالْإِيمَانِ كَامِلِينَ، وَلِفَرَائِضِكَ مُؤَدِّينَ، وَلِلصَّلَاةِ حَافِظِينَ، وَلِلزَّكَاةِ فَاعِلِينَ، وَلِمَا عِنْدَكَ طَالِبِينَ، وَلِعَفْوِكَ رَاجِينَ، وَبِالْهُدَىٰ مُتَمَسِّكِينَ، وَعَنِ اللَّغْوِ مُعْرِضِينَ، وَفِي الدُّنْيَا زَاهِدِينَ، وَفِي الْآخِرَةِ رَاغِبِينَ، وَبِالْقَضَاءِ رَاضِينَ، وَبِالنَّعْمَاءِ شَاكِرِينَ، وَعَلَى الْبَلَايَا صَابِرِينَ، وَتَحْتَ لِوَاءِ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ يَوْمَ الْقِيَامَةِ سَائِرِينَ، وَإِلَى الْحَوْضِ وَارِدِينَ، وَفِي الْجَنَّةِ دَاخِلِينَ، وَعَلَىٰ سَرِيرَةِ الْكَرَامَةِ قَاعِدِينَ، وَبِحُورٍ عِينٍ مُتَزَوِّجِينَ، وَمِنْ سُنْدُسٍ وَإِسْتَبْرَقٍ وَدِيبَاجٍ مُتَلَبِّسِينَ، وَمِنْ طَعَامِ الْجَنَّةِ آكِلِينَ، وَمِنْ لَبَنٍ وَعَسَلٍ مُصَفَّيْنَ شَارِبِينَ، بِأَكْوَابٍ وَأَبَارِيقَ وَكَأْسٍ مِنْ مَعِينٍ، مَعَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ مِنَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ وَالصَّالِحِينَ.\n' +
    'اللّٰهُمَّ اجْعَلْنَا فِي هٰذَا الشَّهْرِ الشَّرِيفِ الْمُبَارَكِ مِنَ السُّعَدَاءِ الْمَقْبُولِينَ، وَلَا تَجْعَلْنَا اللّٰهُمَّ مِنَ الْأَشْقِيَاءِ الْمَرْدُودِينَ.\n' +
    'إِلٰهَنَا عَافِنَا وَاعْفُ عَنَّا، وَاغْفِرِ اللّٰهُمَّ لَنَا وَلِوَالِدِينَا وَلِأُمَّهَاتِنَا وَلِإِخْوَانِنَا وَلِأَخَوَاتِنَا وَلِأَزْوَاجِنَا وَلِأَهْلِينَا وَلِأَهْلِ بَيْتِنَا وَلِأَجْدَادِنَا وَلِجَدَّاتِنَا وَلِمَشَايِخِنَا وَلِمُعَلِّمِينَا وَلِجَمِيعِ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ.\n' +
    'وَاكْتُبِ اللّٰهُمَّ السَّلَامَةَ وَالْعَافِيَةَ عَلَيْنَا وَعَلَىٰ عَبِيدِكَ الْحُجَّاجِ وَالْغُزَاةِ وَالزُّوَّارِ وَالْمُسَافِرِينَ وَالْمُقِيمِينَ فِي الْبَرِّ وَالْبَحْرِ مِنَ الْمُسْلِمِينَ، وَقِنَا شَرَّ الظَّالِمِينَ، وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ، يَا مُجِيبَ السَّائِلِينَ.\n' +
    'وَاخْتِمْ لَنَا يَا رَبَّنَا مِنْكَ بِخَيْرٍ يَا أَرْحَمَ الرَّاحِمِينَ. وَصَلَّى اللّٰهُ عَلَىٰ خَيْرِ خَلْقِهِ مُحَمَّدٍ وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلَّمَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ.',
  rumi:
    'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn, waṣ-ṣalātu was-salāmu ‘alā sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī ajma‘īn. ' +
    'Allāhummaj‘alnā bil-īmāni kāmilīn, wa lifarā’iḍika mu’addīn, wa liṣ-ṣalāti ḥāfiẓīn, wa liz-zakāti fā‘ilīn, wa limā ‘indaka ṭālibīn, wa li‘afwika rājīn, wa bil-hudā mutamassikīn, wa ‘anil-laghwi mu‘riḍīn, wa fid-dunyā zāhidīn, wa fil-ākhirati rāghibīn, wa bil-qaḍā’i rāḍīn, wa bin-na‘mā’i syākirīn, wa ‘alal-balāyā ṣābirīn, wa taḥta liwā’i sayyidinā Muḥammadin ṣallallāhu ‘alaihi wa sallama yaumal-qiyāmati sā’irīn, wa ilal-ḥauḍi wāridīn, wa fil-jannati dākhilīn, wa ‘alā sarīratil-karāmati qā‘idīn, wa biḥūrin ‘īnin mutazawwijīn, wa min sundusin wa istabraqin wa dībājin mutalabbisīn, wa min ṭa‘āmil-jannati ākilīn, wa min labanin wa ‘asalin muṣaffaina syāribīn, bi-akwābin wa abārīqa wa ka’sin min ma‘īn, ma‘al-ladhīna an‘amta ‘alaihim minan-nabiyyīna waṣ-ṣiddīqīna wasy-syuhadā’i waṣ-ṣāliḥīn. ' +
    'Allāhummaj‘alnā fī hādhasy-syahrisy-syarīfil-mubāraki minas-su‘adā’il-maqbūlīn, wa lā taj‘alnallāhumma minal-asyqiyā’il-mardūdīn. ' +
    'Ilāhanā ‘āfinā wa‘fu ‘annā, waghfirillāhumma lanā wa liwālidīnā wa li-ummahātinā wa li-ikhwāninā wa li-akhawātinā wa li-azwājinā wa li-ahlīnā wa li-ahli baitinā wa li-ajdādinā wa lijaddātinā wa limasyā’ikhinā wa limu‘allimīnā wa lijamī‘il-muslimīna wal-muslimāti wal-mu’minīna wal-mu’mināt, al-aḥyā’i minhum wal-amwāt. ' +
    'Waktubillāhummas-salāmata wal-‘āfiyata ‘alainā wa ‘alā ‘abīdikal-ḥujjāji wal-ghuzāti waz-zuwwāri wal-musāfirīna wal-muqīmīna fil-barri wal-baḥri minal-muslimīn, wa qinā syarraẓ-ẓālimīn, wanṣurnā ‘alal-qaumil-kāfirīn, yā mujības-sā’ilīn. ' +
    'Wakhtim lanā yā rabbanā minka bikhairin yā arḥamar-rāḥimīn. Wa ṣallallāhu ‘alā khairi khalqihī Muḥammadin wa ‘alā ālihī wa ṣaḥbihī wa sallam, wal-ḥamdu lillāhi rabbil-‘ālamīn.',
  ms:
    'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan sekalian alam; selawat dan salam ke atas penghulu kami Muhammad, keluarga dan seluruh sahabat baginda. ' +
    'Ya Allah, jadikanlah kami orang yang sempurna imannya, yang menunaikan segala fardu-Mu, yang memelihara solat, yang menunaikan zakat, yang mencari apa yang ada di sisi-Mu, yang mengharapkan keampunan-Mu, yang berpegang teguh dengan petunjuk, yang berpaling daripada perkara sia-sia, yang zuhud terhadap dunia, yang cinta kepada akhirat, yang reda dengan ketentuan-Mu, yang bersyukur atas nikmat, yang sabar menghadapi ujian; yang berjalan di bawah panji penghulu kami Muhammad SAW pada hari kiamat, yang sampai ke telaga (al-Kauthar), yang masuk ke syurga, yang duduk di atas takhta kemuliaan, yang dikahwinkan dengan bidadari, yang memakai pakaian sutera halus, sutera tebal dan dibaj, yang menikmati makanan syurga, yang meminum susu dan madu yang jernih dengan gelas, cerek dan piala daripada mata air yang mengalir — bersama orang-orang yang Engkau beri nikmat daripada kalangan para nabi, siddiqin, syuhada dan solihin. ' +
    'Ya Allah, jadikanlah kami pada bulan yang mulia lagi diberkati ini daripada golongan yang berbahagia dan diterima (amalannya), dan janganlah Engkau jadikan kami, ya Allah, daripada golongan yang celaka lagi ditolak. ' +
    'Wahai Tuhan kami, sejahterakanlah kami dan maafkanlah kami. Ampunilah, ya Allah, kami, ibu bapa kami, ibu-ibu kami, saudara-saudara lelaki dan perempuan kami, pasangan kami, keluarga dan ahli rumah kami, datuk dan nenek kami, guru-guru dan para pendidik kami, serta seluruh muslimin dan muslimat, mukminin dan mukminat — yang masih hidup dan yang telah meninggal dunia. ' +
    'Tetapkanlah, ya Allah, kesejahteraan dan keafiatan ke atas kami dan ke atas hamba-hamba-Mu yang menunaikan haji, yang berjuang, yang menziarahi, yang bermusafir dan yang bermukim, di darat dan di laut, daripada kalangan umat Islam. Peliharalah kami daripada kejahatan orang-orang yang zalim dan bantulah kami menghadapi kaum yang ingkar, wahai Tuhan yang memperkenankan permohonan. ' +
    'Akhirilah hidup kami, wahai Tuhan kami, dengan kebaikan daripada-Mu, wahai Yang Maha Penyayang. Semoga Allah melimpahkan selawat dan salam ke atas sebaik-baik makhluk-Nya, Muhammad, keluarga dan sahabat baginda. Segala puji bagi Allah, Tuhan sekalian alam.',
  sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 22–24); dikenali sebagai Doa Kamilin',
  status: 'ulama',
  nota: 'Doa ini susunan ulama dan tradisi baik yang diamalkan di Nusantara, bukan lafaz hadis. Dalam cetakan JAKIM tertulis “fī hādhihil-lailah(ti)…”; lafaz di sini mengikut susunan lazim “fī hādhasy-syahrisy-syarīfil-mubārak”. Imam boleh menggunakan doa lain.'
};

/** Witir berjemaah (3 rakaat: 2 + 1) */
export const WITIR_SERUAN: Seruan[] = [
  { siapa: 'Bilal', ar: 'أَوْتِرُوا وَمَجِّدُوا وَعَظِّمُوا شَهْرَكُمْ شَهْرَ الصِّيَامِ رَحِمَكُمُ اللّٰهُ', rumi: 'Autirū wa majjidū wa ‘aẓẓimū syahrakum syahraṣ-ṣiyām, raḥimakumullāh', ms: 'Berwitirlah, muliakan dan agungkanlah bulan kamu, bulan puasa — semoga Allah merahmati kamu.' },
  { siapa: 'Jemaah', ar: 'الصَّلَاةُ لَا إِلٰهَ إِلَّا اللّٰهُ', rumi: 'Aṣ-ṣalātu lā ilāha illallāh', ms: '(Marilah) solat — tiada tuhan melainkan Allah.' },
  ...SELAWAT_PENDEK,
  ...SELAWAT_SAYYIDINA,
  ...SELAWAT_PANJANG,
  { siapa: 'Bilal', ar: 'صَلَاةُ الْوِتْرِ أَثَابَكُمُ اللّٰهُ', rumi: 'Ṣalātul-witri athābakumullāh', ms: 'Solat witir — semoga Allah memberi ganjaran kepada kamu.' },
  { siapa: 'Jemaah', ar: 'الصَّلَاةُ لَا إِلٰهَ إِلَّا اللّٰهُ', rumi: 'Aṣ-ṣalātu lā ilāha illallāh', ms: '(Marilah) solat — tiada tuhan melainkan Allah.' }
];
export const NOTA_WITIR_QUNUT = 'Mulai malam 16 Ramadan hingga akhir, bilal menambah “waqnutū” (وَاقْنُتُوا) selepas “wa ‘aẓẓimū”, dan qunut dibaca pada rakaat terakhir witir (lafaznya sama seperti qunut Subuh). Jika tidak membaca qunut, disunatkan sujud sahwi.';

export const NIAT_TARAWIH_WITIR: Niat[] = [
  { label: 'Tarawih', ar: 'أُصَلِّي سُنَّةَ التَّرَاوِيحِ رَكْعَتَيْنِ مَأْمُومًا لِلّٰهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-tarāwīḥi rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Tarawih dua rakaat sebagai makmum kerana Allah Taala.' },
  { label: 'Witir 2 rakaat', ar: 'أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَتَيْنِ مَأْمُومًا لِلّٰهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-witri rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Witir dua rakaat sebagai makmum kerana Allah Taala.' },
  { label: 'Witir 1 rakaat', ar: 'أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً مَأْمُومًا لِلّٰهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-witri rak‘atan ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Witir satu rakaat sebagai makmum kerana Allah Taala.' },
  { label: 'Witir 3 rakaat sekali salam', ar: 'أُصَلِّي سُنَّةَ الْوِتْرِ ثَلَاثَ رَكَعَاتٍ مَأْمُومًا لِلّٰهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-witri thalātha raka‘ātin ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Witir tiga rakaat sebagai makmum kerana Allah Taala.' }
];
export const TARAWIH_LAPAN =
  'Bagi tarawih 8 rakaat (Panduan JAKIM): bilal menyeru “Ṣalātut-tarāwīḥi … athābakumullāh” sebelum mula; surah selepas al-Fatihah mengikut turutan at-Takathur, al-‘Asr, al-Humazah, al-Fil, Quraisy, al-Ma‘un, al-Kafirun dan an-Nasr; imam membaca doa “Allāhumma innā nas’aluka riḍāka…” selepas rakaat ke-4 dan ke-8; kemudian witir 3 rakaat dengan sekali salam tanpa tasyahud awal, diikuti zikir atau tahlil.';
export const NOTA_NIAT_MAKMUM = 'Lafaz niat di atas untuk makmum. Bagi imam, gantikan “ma’mūman” dengan “imāman”; jika solat bersendirian, gugurkan perkataan itu.';

export const SURAH_TARAWIH = {
  awal: 'Malam 1–15: rakaat pertama dibaca satu surah mengikut turutan at-Takathur, al-‘Asr, al-Humazah, al-Fil, Quraisy, al-Ma‘un, al-Kauthar, al-Kafirun, an-Nasr dan al-Lahab; rakaat kedua dibaca al-Ikhlas.',
  akhir: 'Malam 16 hingga akhir: rakaat pertama dibaca al-Qadr; rakaat kedua dibaca surah mengikut turutan at-Takathur hingga al-Lahab.',
  witir: 'Witir: rakaat pertama al-A‘la, rakaat kedua al-Kafirun, rakaat ketiga al-Ikhlas, al-Falaq dan an-Nas.',
  nota: 'Penentuan surah ini hanyalah untuk memudahkan; imam boleh membaca surah lain.'
};

/** Zikir & doa selepas witir */
export const SELEPAS_WITIR: DoaPuasa[] = [
  {
    id: 'witir-quddus',
    tajuk: 'Zikir sunnah selepas salam witir',
    ar: `${D.witir_quddus}\n${D.witir_quddus} ${D.witir_ruh}`,
    rumi: 'Subḥānal-malikil-quddūs … Subḥānal-malikil-quddūs, rabbil-malā’ikati war-rūḥ',
    ms: 'Maha Suci Raja Yang Maha Kudus … Maha Suci Raja Yang Maha Kudus, Tuhan para malaikat dan Jibril.',
    nota: 'Dibaca tiga kali selepas salam witir; pada kali ketiga suara dipanjangkan dan dikuatkan, dengan tambahan “Rabbil-malā’ikati war-rūḥ”.',
    sumber: 'Riwayat Abu Dawud (1430) dan al-Nasa’i, daripada Ubay bin Ka‘b r.a.; tambahan “Rabbil-malā’ikati war-rūḥ” riwayat al-Daraqutni (Hisnul Muslim no. 119)',
    status: 'sahih',
    bilangan: '3 kali'
  },
  {
    id: 'witir-latif',
    tajuk: 'Tahlil selepas witir — Ya Latif',
    ar: 'يَا لَطِيفُ يَا كَافِي، يَا حَفِيظُ يَا شَافِي',
    rumi: 'Yā Laṭīfu yā Kāfī, yā Ḥafīẓu yā Syāfī',
    ms: 'Wahai Yang Maha Halus (kasih-Nya), wahai Yang Maha Mencukupi, wahai Yang Maha Memelihara, wahai Yang Maha Menyembuhkan.',
    sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 28) — amalan lazim',
    status: 'ulama',
    bilangan: '2 kali'
  },
  {
    id: 'witir-wafi',
    tajuk: 'Tahlil selepas witir — Ya Wafi',
    ar: 'يَا لَطِيفُ يَا وَافِي يَا كَرِيمُ أَنْتَ اللّٰهُ',
    rumi: 'Yā Laṭīfu yā Wāfī yā Karīm, antallāh',
    ms: 'Wahai Yang Maha Halus, wahai Yang Maha Menyempurnakan, wahai Yang Maha Mulia — Engkaulah Allah.',
    sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 28) — amalan lazim',
    status: 'ulama'
  },
  {
    id: 'witir-tahlil',
    tajuk: 'Tahlil',
    ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
    rumi: 'Lā ilāha illallāh',
    ms: 'Tiada tuhan melainkan Allah.',
    sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 28)',
    status: 'ulama',
    bilangan: 'Seberapa banyak'
  },
  {
    id: 'witir-doa-1',
    tajuk: 'Doa imam selepas witir (1)',
    ar: 'آمِينَ، آمِينَ، بِجُودِكَ آمِينَ، بِامْتِنَانِكَ آمِينَ، يَا خَيْرَ الْمَسْئُولِينَ يَا اللّٰهُ، وَيَا رَاحِمَ الضُّعَفَاءِ وَالْفُقَرَاءِ وَالْيَتَامَىٰ وَالْمَسَاكِينِ. اللّٰهُمَّ أَعْتِقْ رِقَابَنَا وَرِقَابَ آبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا مِنَ النَّارِ أَجْمَعِينَ، وَتُبْ وَزَكِّ وَاعْفُ عَمَّنْ يَقُولُ آمِينَ، آمِينَ، آمِينَ. وَصَلَّى اللّٰهُ عَلَيْهِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
    rumi: 'Āmīn, āmīn, bijūdika āmīn, bimtinānika āmīn, yā khairal-mas’ūlīna yā Allāh, wa yā rāḥimaḍ-ḍu‘afā’i wal-fuqarā’i wal-yatāmā wal-masākīn. Allāhumma a‘tiq riqābanā wa riqāba ābā’inā wa ummahātinā wa ajdādinā wa jaddātinā minan-nāri ajma‘īn, wa tub wa zakki wa‘fu ‘amman yaqūlu āmīn, āmīn, āmīn. Wa ṣallallāhu ‘alaih, wal-ḥamdu lillāhi rabbil-‘ālamīn',
    ms: 'Perkenankanlah, perkenankanlah — dengan kemurahan-Mu perkenankanlah, dengan kurniaan-Mu perkenankanlah — wahai sebaik-baik Tuhan yang dipohon, ya Allah, wahai Yang Maha Mengasihani orang yang lemah, fakir, anak yatim dan miskin. Ya Allah, bebaskanlah kami, bapa-bapa, ibu-ibu, datuk dan nenek kami semuanya daripada api neraka. Terimalah taubat, sucikan dan maafkanlah sesiapa yang mengucapkan “amin”. Semoga Allah melimpahkan selawat ke atas baginda, dan segala puji bagi Allah, Tuhan sekalian alam.',
    sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 28)',
    status: 'ulama',
    nota: 'Selepas doa ini, jemaah bersama-sama membaca al-Fatihah.'
  },
  {
    id: 'witir-doa-2',
    tajuk: 'Doa imam selepas witir (2)',
    ar: 'اللّٰهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلَاتَنَا وَصِيَامَنَا وَقِيَامَنَا وَرُكُوعَنَا وَسُجُودَنَا وَتَخَشُّعَنَا وَتَضَرُّعَنَا وَتَعَبُّدَنَا، وَتَمِّمْ تَقْصِيرَنَا يَا اللّٰهُ يَا اللّٰهُ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
    rumi: 'Allāhumma rabbanā taqabbal minnā ṣalātanā wa ṣiyāmanā wa qiyāmanā wa rukū‘anā wa sujūdanā wa takhasysyu‘anā wa taḍarru‘anā wa ta‘abbudanā, wa tammim taqṣīranā yā Allāh yā Allāh, biraḥmatika yā arḥamar-rāḥimīn, wal-ḥamdu lillāhi rabbil-‘ālamīn',
    ms: 'Ya Allah, Tuhan kami, terimalah daripada kami solat kami, puasa kami, qiyam kami, rukuk dan sujud kami, kekhusyukan, rintihan dan pengabdian kami; dan sempurnakanlah kekurangan kami, ya Allah, ya Allah, dengan rahmat-Mu wahai Yang Maha Penyayang. Segala puji bagi Allah, Tuhan sekalian alam.',
    sumber: 'Panduan Solat Sunat Tarawih, JAKIM (hlm. 29)',
    status: 'ulama'
  }
];

export const NOTA_PUASA =
  'Ayat al-Quran: Rasm Uthmani (Quran.com) dengan terjemahan Abdullah Muhammad Basmeih. Doa hadis: Hisnul Muslim. Hukum, niat dan tatacara: Pejabat Mufti Wilayah Persekutuan & Fiqh al-Manhaji (mazhab Syafie). Bacaan bilal, doa selepas tarawih dan tahlil selepas witir: Panduan Solat Sunat Tarawih, JAKIM — amalan lazim di Malaysia, boleh berbeza mengikut masjid dan surau.';
