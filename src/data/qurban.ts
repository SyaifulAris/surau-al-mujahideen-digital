// ═══════════════ ZULHIJJAH, QURBAN, HAJI & UMRAH ═══════════════
// Sumber:
//  • Ayat al-Quran: Rasm Uthmani & terjemahan Basmeih (Quran.com API v4) → qurban-ayat.json
//  • Doa hadis (talbiyah, doa Arafah, doa sembelih): Hisnul Muslim → qurban-doa.json
//  • Hukum korban & Zulhijjah: Pejabat Mufti Wilayah Persekutuan (Irsyad Hukum Edisi Haji & Korban, Irsyad al-Hadith,
//    Bayan li al-Haj, al-Kafi), al-Fiqh al-Manhaji
//  • Rukun & wajib haji: Lembaga Tabung Haji — Nota Kursus Asas Haji (KAH) 1446H
//  • Platform qurban: laman rasmi penyedia & laporan media (disemak 26 Disember 2026). Harga, pakej dan tarikh
//    tutup berubah setiap tahun; surau tidak mempunyai kaitan dengan mana-mana penyedia.
import type { Ayat } from './tahlil';
import type { Dalil, DoaPuasa, Item } from './puasa';
import AY from './qurban-ayat.json';
import D from './qurban-doa.json';

export const TAB_QURBAN = [
  { id: 'zulhijjah', t: 'Zulhijjah', e: '🌙' },
  { id: 'qurban', t: 'Ibadah Qurban', e: '🐄' },
  { id: 'haji', t: 'Haji & Umrah', e: '🕋' },
  { id: 'platform', t: 'Platform Qurban', e: '📱' }
] as const;
export type TabQurban = (typeof TAB_QURBAN)[number]['id'];

export type KunciAyatQurban = keyof typeof AY;
export const ayatQurban = (k: KunciAyatQurban): Ayat[] => AY[k] as Ayat[];
export interface BlokAyat {
  kunci: KunciAyatQurban;
  tajuk: string;
  rujukan: string;
  surah: number;
  ayat: number;
  tazkirah: string;
}

// ───────────── 1. ZULHIJJAH ─────────────
export const PENGENALAN_ZULHIJJAH =
  'Zulhijjah ialah bulan ke-12 dalam kalendar Hijrah dan bulan ibadah haji. Ia salah satu daripada empat bulan haram (Zulkaedah, Zulhijjah, Muharram dan Rejab) yang dimuliakan Allah, dan sepuluh hari pertamanya ialah hari-hari terbaik di dunia.';

export const AYAT_ZULHIJJAH: BlokAyat[] = [
  { kunci: 'taubah36', tajuk: 'Empat bulan haram', rujukan: 'At-Taubah: 36', surah: 9, ayat: 36, tazkirah: 'Allah menetapkan dua belas bulan, empat daripadanya bulan haram — Zulhijjah salah satunya. Dosa dan pahala pada bulan-bulan ini lebih besar, maka “janganlah kamu menganiaya diri kamu” padanya.' },
  { kunci: 'fajr1_2', tajuk: 'Allah bersumpah dengan sepuluh malam', rujukan: 'Al-Fajr: 1–2', surah: 89, ayat: 1, tazkirah: 'Menurut Ibn ‘Abbas r.a. dan ramai ahli tafsir, “malam yang sepuluh” ialah sepuluh hari pertama Zulhijjah. Allah tidak bersumpah dengan sesuatu melainkan kerana kemuliaannya.' },
  { kunci: 'baqarah203', tajuk: 'Berzikir pada hari-hari yang tertentu', rujukan: 'Al-Baqarah: 203', surah: 2, ayat: 203, tazkirah: '“Hari-hari yang tertentu bilangannya” ialah hari-hari Tasyriq (11–13 Zulhijjah) — hari bertakbir dan berzikir selepas solat.' }
];

export const KELEBIHAN_ZULHIJJAH: Item[] = [
  { e: '🛡️', t: 'Salah satu bulan haram', d: 'Zulhijjah termasuk empat bulan yang dimuliakan; amal soleh dilipatgandakan dan maksiat lebih berat dosanya.', dalil: [{ teks: '“Setahun itu dua belas bulan, empat daripadanya bulan haram: tiga berturut-turut — Zulkaedah, Zulhijjah dan Muharram — serta Rejab.”', sumber: 'Riwayat al-Bukhari (3197) dan Muslim (1679), daripada Abu Bakrah r.a.', status: 'sahih' }] },
  { e: '🌟', t: 'Sepuluh hari terbaik', d: 'Amal soleh pada 1–10 Zulhijjah lebih dicintai Allah daripada amalan pada hari-hari lain, hingga mengatasi jihad kecuali orang yang syahid dengan jiwa dan hartanya.', dalil: [{ teks: '“Tidak ada hari yang amal soleh padanya lebih dicintai Allah daripada hari-hari ini (sepuluh hari awal Zulhijjah).” Para sahabat bertanya: “Tidak juga jihad di jalan Allah?” Baginda bersabda: “Tidak juga jihad, kecuali seseorang yang keluar dengan jiwa dan hartanya lalu tidak kembali dengan sesuatu pun.”', sumber: 'Riwayat al-Bukhari (969) dan Abu Dawud (2438); Pejabat Mufti WP, Bayan li al-Haj #32', status: 'sahih' }, { teks: '“Tidak ada hari-hari yang lebih afdal di sisi Allah daripada sepuluh hari Zulhijjah.”', sumber: 'Riwayat Ibn Hibban (3853), daripada Jabir r.a.; Pejabat Mufti WP, Irsyad al-Hadith #113', status: 'sahih' }] },
  { e: '⛰️', t: 'Hari Arafah (9 Zulhijjah)', d: 'Hari paling ramai hamba dibebaskan daripada neraka. Puasa sunat Arafah menghapuskan dosa dua tahun, dan doa pada hari ini ialah sebaik-baik doa.', dalil: [{ teks: 'Puasa hari Arafah: “Aku mengharapkan daripada Allah agar ia menghapuskan dosa setahun sebelumnya dan setahun selepasnya.”', sumber: 'Riwayat Muslim (1162), daripada Abu Qatadah r.a.', status: 'sahih' }, { teks: '“Tidak ada hari yang Allah lebih banyak membebaskan hamba daripada neraka berbanding hari Arafah.”', sumber: 'Riwayat Muslim (1348), daripada ‘Aisyah r.a.', status: 'sahih' }] },
  { e: '🐑', t: 'Hari al-Nahr (10 Zulhijjah)', d: 'Hari Raya Aidiladha — hari solat sunat raya dan permulaan ibadah korban; hari yang paling agung di sisi Allah.', dalil: [{ teks: '“Sesungguhnya hari yang paling agung di sisi Allah ialah hari al-Nahr, kemudian hari al-Qarr (11 Zulhijjah).”', sumber: 'Riwayat Abu Dawud (1765), daripada ‘Abdullah bin Qurt r.a.', status: 'sahih' }] },
  { e: '🍖', t: 'Hari-hari Tasyriq (11–13 Zulhijjah)', d: 'Hari makan, minum dan berzikir — haram berpuasa padanya. Korban masih boleh disembelih sehingga terbenam matahari 13 Zulhijjah.', dalil: [{ teks: '“Hari-hari Tasyriq ialah hari makan, minum dan zikir kepada Allah.”', sumber: 'Riwayat Muslim (1141), daripada Nubaisyah al-Hudhali r.a.', status: 'sahih' }] }
];

export const AMALAN_ZULHIJJAH: Item[] = [
  { e: '📿', t: 'Memperbanyak takbir, tahlil & tahmid', d: 'Hidupkan sepuluh hari pertama dengan zikir — Allāhu akbar, lā ilāha illallāh, al-ḥamdu lillāh — di rumah, di pasar dan di mana-mana.', dalil: [{ teks: '“Perbanyakkanlah padanya (sepuluh hari Zulhijjah) tahlil, takbir dan tahmid.”', sumber: 'Riwayat Ahmad (5446), daripada Ibn ‘Umar r.a.', status: 'hasan' }, { teks: 'Ibn ‘Umar dan Abu Hurairah r.a. keluar ke pasar pada sepuluh hari itu sambil bertakbir, dan orang ramai bertakbir mengikut takbir mereka.', sumber: 'Riwayat al-Bukhari secara ta‘liq, Kitab al-‘Idain', status: 'sahih' }] },
  { e: '🌤️', t: 'Puasa sunat 1–9 Zulhijjah', d: 'Disunatkan berpuasa pada hari-hari awal Zulhijjah, terutamanya hari Arafah. Puasa hari Arafah tidak disyaratkan berpuasa pada hari-hari sebelumnya. Berpuasa pada hari Tarwiyah (8 Zulhijjah) juga digalakkan sebagai langkah berhati-hati.', dalil: [{ teks: 'Sebahagian isteri Nabi SAW menyebut bahawa baginda berpuasa pada sembilan hari Zulhijjah.', sumber: 'Riwayat Abu Dawud (2437) dan al-Nasa’i; Pejabat Mufti WP, Bayan li al-Haj #32 & Irsyad Hukum Haji dan Korban #59', status: 'hasan' }] },
  { e: '⛰️', t: 'Puasa hari Arafah', d: 'Bagi yang tidak mengerjakan haji. Di Malaysia, puasa Arafah dibuat pada 9 Zulhijjah mengikut tarikh rasmi Malaysia (penyaksian anak bulan), bukan mengikut tarikh wukuf di Arab Saudi.', dalil: [{ teks: 'Penentuan hari Arafah adalah mengikut tarikh 9 Zulhijjah tempatan walaupun berbeza dengan tarikh wukuf di Arab Saudi.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #61; Bayan al-Falak #2', status: 'ulama' }] },
  { e: '🐄', t: 'Melaksanakan ibadah korban', d: 'Sunat muakkad bagi yang berkemampuan — disembelih dari selepas solat Aidiladha hingga terbenam matahari 13 Zulhijjah.' },
  { e: '✂️', t: 'Tidak memotong kuku & rambut', d: 'Bagi yang berniat korban: makruh memotong kuku dan rambut bermula 1 Zulhijjah (tarikh Malaysia) sehingga haiwan korbannya disembelih — termasuk yang berkorban di luar negara.', dalil: [{ teks: '“Apabila masuk sepuluh (hari Zulhijjah) dan salah seorang daripada kamu ingin berkorban, maka janganlah dia menyentuh (memotong) sedikit pun daripada rambut dan kulitnya.”', sumber: 'Riwayat Muslim (1977), daripada Ummu Salamah r.a.; Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #66', status: 'sahih' }] },
  { e: '🤲', t: 'Amal soleh lain', d: 'Bertaubat, bersedekah, membaca al-Quran, solat sunat, berbuat baik kepada ibu bapa dan jiran — semuanya lebih besar ganjarannya pada sepuluh hari ini.' }
];

export const HARI_RAYA_AIDILADHA: Item[] = [
  { e: '📢', t: 'Takbir raya', d: 'Takbir mursal (bebas) bermula dari terbenam matahari malam raya. Takbir muqayyad (selepas solat) bagi yang tidak mengerjakan haji bermula selepas Subuh hari Arafah hingga selepas Asar hari Tasyriq terakhir (13 Zulhijjah).' },
  { e: '🕌', t: 'Solat sunat Aidiladha', d: 'Dua rakaat dengan 7 takbir tambahan pada rakaat pertama dan 5 pada rakaat kedua, diikuti dua khutbah. Sunat dilewatkan makan sehingga selepas solat.', dalil: [{ teks: 'Nabi SAW tidak keluar pada Hari Raya Aidilfitri sehingga baginda makan, dan tidak makan pada Hari Raya Aidiladha sehingga baginda solat (lalu makan daripada korbannya).', sumber: 'Riwayat al-Tirmizi (542), daripada Buraidah r.a.', status: 'hasan' }] },
  { e: '🐄', t: 'Sembelihan korban', d: 'Waktu terbaik menyembelih ialah selepas selesai solat sunat Aidiladha.' },
  { e: '🚫', t: 'Haram berpuasa', d: 'Haram berpuasa pada Hari Raya Aidiladha dan tiga hari Tasyriq (11, 12 dan 13 Zulhijjah).' }
];

export const TAKBIR_RAYA: DoaPuasa = {
  id: 'takbir-raya',
  tajuk: 'Lafaz takbir hari raya',
  ar: 'اللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ.\nاللّٰهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلّٰهِ كَثِيرًا، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا، لَا إِلٰهَ إِلَّا اللّٰهُ وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ، صَدَقَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَأَعَزَّ جُنْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ، لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
  rumi: 'Allāhu akbar, Allāhu akbar, Allāhu akbar, lā ilāha illallāhu wallāhu akbar, Allāhu akbar wa lillāhil-ḥamd. Allāhu akbar kabīrā, wal-ḥamdu lillāhi kathīrā, wa subḥānallāhi bukratan wa aṣīlā, lā ilāha illallāhu wa lā na‘budu illā iyyāh, mukhliṣīna lahud-dīna wa lau karihal-kāfirūn, lā ilāha illallāhu waḥdah, ṣadaqa wa‘dah, wa naṣara ‘abdah, wa a‘azza jundah, wa hazamal-aḥzāba waḥdah, lā ilāha illallāhu wallāhu akbar, Allāhu akbar wa lillāhil-ḥamd',
  ms: 'Allah Maha Besar (3 kali), tiada tuhan melainkan Allah dan Allah Maha Besar, Allah Maha Besar dan bagi Allah segala puji. Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah sebanyak-banyaknya, Maha Suci Allah pagi dan petang. Tiada tuhan melainkan Allah, dan kami tidak menyembah melainkan-Nya dengan mengikhlaskan agama kepada-Nya walaupun dibenci oleh orang-orang kafir. Tiada tuhan melainkan Allah Yang Esa; Dia menepati janji-Nya, menolong hamba-Nya, memuliakan tentera-Nya dan mengalahkan tentera bersekutu dengan sendiri-Nya. Tiada tuhan melainkan Allah dan Allah Maha Besar, Allah Maha Besar dan bagi Allah segala puji.',
  sumber: 'Lafaz takbir mazhab Syafie (asasnya dalam al-Umm, Imam al-Syafi‘i) yang diamalkan di masjid dan surau di Malaysia; perintah bertakbir: al-Baqarah 185 & 203, al-Hajj 37',
  status: 'ulama'
};

export const DOA_ARAFAH: DoaPuasa = {
  id: 'doa-arafah',
  tajuk: 'Sebaik-baik doa pada hari Arafah',
  ar: D.arafah,
  rumi: 'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr',
  ms: 'Tiada tuhan melainkan Allah Yang Esa, tiada sekutu bagi-Nya; bagi-Nya kerajaan dan bagi-Nya segala puji, dan Dia Maha Berkuasa atas segala sesuatu.',
  sumber: 'Riwayat al-Tirmizi (3585): “Sebaik-baik doa ialah doa pada hari Arafah, dan sebaik-baik ucapan yang aku dan para nabi sebelumku ucapkan…”; Hisnul Muslim (no. 237)',
  status: 'hasan',
  bilangan: 'Sebanyak mungkin'
};

export const NOTA_HADIS_PALSU =
  'Hadis-hadis yang menyebut ganjaran khusus bagi puasa setiap hari daripada 1 hingga 10 Zulhijjah (contohnya “puasa hari pertama diampunkan seperti Nabi Adam”) adalah palsu. Cukuplah beramal dengan dalil umum kelebihan sepuluh hari dan puasa hari Arafah. (Pejabat Mufti WP, Irsyad al-Hadith #401)';

// ───────────── 2. IBADAH QURBAN ─────────────
export const AYAT_QURBAN: BlokAyat[] = [
  { kunci: 'saffat102_107', tajuk: 'Kisah pengorbanan Nabi Ibrahim & Ismail', rujukan: 'Aṣ-Ṣaffat: 102–107', surah: 37, ayat: 102, tazkirah: 'Nabi Ibrahim a.s. diperintah dalam mimpi untuk menyembelih anaknya. Ismail a.s. menjawab: “Lakukanlah apa yang diperintahkan; insya-Allah ayah akan dapati aku daripada orang yang sabar.” Allah menggantikannya dengan seekor sembelihan yang besar — asal-usul ibadah korban.' },
  { kunci: 'kauthar', tajuk: 'Solatlah & berkorbanlah', rujukan: 'Al-Kauthar: 1–3', surah: 108, ayat: 1, tazkirah: 'Sebagai tanda syukur atas nikmat yang banyak, Allah memerintahkan: “Maka dirikanlah solat kerana Tuhanmu dan sembelihlah korban.”' },
  { kunci: 'hajj36_37', tajuk: 'Yang sampai kepada Allah ialah takwa', rujukan: 'Al-Hajj: 36–37', surah: 22, ayat: 36, tazkirah: 'Daging dan darah korban tidak sampai kepada Allah, tetapi yang sampai ialah takwa kamu. Daging korban dimakan dan diberikan kepada yang meminta dan yang tidak meminta.' }
];

export const HUKUM_QURBAN: Dalil[] = [
  { teks: 'Hukum korban dalam mazhab Syafie ialah sunat muakkad dan sunat kifayah — jika seorang ahli keluarga telah berkorban, terangkat tuntutan daripada ahli keluarga yang lain. Makruh meninggalkannya bagi yang berkemampuan. Korban menjadi wajib jika dinazarkan.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #23 & #39', status: 'ulama' },
  { teks: 'Berkemampuan bermaksud mempunyai lebihan daripada keperluan diri dan tanggungan pada Hari Raya Aidiladha dan hari-hari Tasyriq (10–13 Zulhijjah). Tidak dituntut menjual keperluan hidup seperti rumah atau kenderaan untuk berkorban.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #49', status: 'ulama' },
  { teks: 'Nabi SAW berkorban dengan dua ekor kibas putih bertanduk; baginda menyembelihnya dengan tangan sendiri, membaca basmalah dan bertakbir.', sumber: 'Riwayat al-Bukhari (5565) dan Muslim (1966), daripada Anas r.a.', status: 'sahih' },
  { teks: '“Tidak ada amalan anak Adam pada hari al-Nahr yang lebih dicintai Allah daripada menumpahkan darah (korban)… darahnya sampai kepada Allah sebelum jatuh ke bumi, maka berkorbanlah dengan hati yang senang.”', sumber: 'Riwayat al-Tirmizi (1493) — dinilai hasan gharib oleh al-Tirmizi, daif oleh sebahagian ulama; Pejabat Mufti WP, Irsyad al-Hadith #211', status: 'dhaif' }
];

export const HAIWAN_QURBAN: { e: string; nama: string; umur: string; bahagian: string; nota?: string }[] = [
  { e: '🐪', nama: 'Unta', umur: 'Genap 5 tahun (masuk tahun ke-6)', bahagian: '7 bahagian' },
  { e: '🐄', nama: 'Lembu / kerbau', umur: 'Genap 2 tahun (masuk tahun ke-3)', bahagian: '7 bahagian', nota: 'Kerbau termasuk dalam kategori lembu.' },
  { e: '🐐', nama: 'Kambing', umur: 'Genap 2 tahun (masuk tahun ke-3)', bahagian: '1 bahagian (seorang)' },
  { e: '🐑', nama: 'Biri-biri / kibas', umur: 'Genap 1 tahun (masuk tahun ke-2), atau telah tanggal gigi hadapan walaupun belum setahun', bahagian: '1 bahagian (seorang)' }
];
export const SUMBER_HAIWAN = 'Pejabat Mufti WP — al-Kafi #1357, #1346 & #109; al-Fiqh al-Manhaji (1/563); al-Mu‘tamad (2/494). Bahagian: riwayat Muslim (1318), daripada Jabir r.a. — “kami berkorban bersama Rasulullah SAW pada tahun Hudaibiyah, seekor unta untuk tujuh orang dan seekor lembu untuk tujuh orang.”';
export const NOTA_HAIWAN: string[] = [
  'Hanya binatang ternakan (al-an‘am) — unta, lembu/kerbau, kambing dan biri-biri — sah dijadikan korban; rusa atau binatang liar tidak sah.',
  'Jantan, betina atau yang telah dikasi — semuanya sah.',
  'Haiwan seekor kambing/kibas tidak boleh dikongsi; satu bahagian lembu atau unta menyamai seekor kambing.'
];

export const CACAT_TIDAK_SAH: string[] = [
  'Buta sebelah mata yang jelas.',
  'Sakit yang jelas.',
  'Tempang yang jelas.',
  'Terlalu kurus (tiada sumsum).',
  'Telinga atau ekor terputus, atau kecacatan yang lebih teruk daripada itu.'
];
export const SUMBER_CACAT = '“Empat perkara yang tidak sah pada haiwan korban: buta sebelah mata yang jelas butanya, sakit yang jelas sakitnya, tempang yang jelas tempangnya, dan kurus yang tiada sumsum.” — riwayat Abu Dawud (2802) dan al-Tirmizi (1497), daripada al-Bara’ bin ‘Azib r.a. Rujuk Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #44, #67 & #87.';
export const CACAT_SAH: string[] = [
  'Kecacatan kecil yang tidak ketara dan tidak mengurangkan daging.',
  'Telinga yang ditebuk untuk tanda nombor (tag).',
  'Kecacatan pada testis.'
];

export const WAKTU_QURBAN: Dalil[] = [
  { teks: 'Waktu sembelihan bermula selepas terbit matahari pada Hari Raya Aidiladha (kira-kira tempoh dua rakaat dan dua khutbah) dan berterusan hingga terbenam matahari pada 13 Zulhijjah — empat hari (10, 11, 12 & 13 Zulhijjah). Waktu afdal ialah selepas solat sunat hari raya.', sumber: 'Al-Fiqh al-Manhaji; Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #15 & #91', status: 'ulama' },
  { teks: '“Perkara pertama yang kami lakukan pada hari ini ialah solat, kemudian kami pulang lalu menyembelih korban… Sesiapa yang menyembelih sebelum itu, maka ia hanyalah daging untuk ahli keluarganya, bukan ibadah korban.”', sumber: 'Riwayat al-Bukhari (965) dan Muslim (1961), daripada al-Bara’ bin ‘Azib r.a.', status: 'sahih' }
];

export const NIAT_WAKALAH: Item[] = [
  { e: '💭', t: 'Niat korban', d: 'Niat di dalam hati ketika menyembelih, atau ketika menentukan haiwan sebagai korban — contohnya: “Sahaja aku melakukan korban sunat ini (satu bahagian lembu) kerana Allah Taala.” Jika korban untuk orang lain (yang masih hidup), mestilah dengan izinnya.' },
  { e: '🤝', t: 'Mewakilkan (wakalah)', d: 'Ulama sepakat harus mewakilkan orang lain menyembelih korban, dan afdal wakil itu seorang Muslim yang mahir. Inilah asas korban melalui surau, bank atau platform dalam talian — pastikan ada akad wakalah yang jelas, contohnya: “Saya mewakilkan kepada [penganjur] untuk membeli, menyembelih dan mengagihkan korban saya bagi tahun ini.”', dalil: [{ teks: 'Ulama bersepakat dibolehkan seseorang mewakilkan orang lain untuk melakukan korban bagi dirinya, dengan syarat yang diwakilkan itu seorang Muslim.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #14 (al-Majmu‘, al-Nawawi; Muzakarah Fatwa Kebangsaan)', status: 'ulama' }] },
  { e: '🌍', t: 'Korban di luar negara', d: 'Harus melalui wakalah. Larangan memotong kuku dan rambut tetap bermula 1 Zulhijjah mengikut tarikh Malaysia dan berakhir apabila haiwan korbannya disembelih — walaupun tarikh hari raya di negara itu berbeza.' }
];

export const CARA_SEMBELIH: string[] = [
  'Tajamkan pisau dan jangan mengasahnya di hadapan haiwan; elakkan menyembelih di hadapan haiwan lain.',
  'Baringkan haiwan pada rusuk kirinya dengan lembut, menghadap kiblat.',
  'Baca “Bismillāh wallāhu akbar” dan doa sembelihan (lihat di bawah).',
  'Putuskan halkum (saluran pernafasan) dan mari’ (saluran makanan) — wajib; sunat juga memutuskan dua urat leher (wadajain).',
  'Tunggu sehingga haiwan benar-benar mati sebelum melapah.',
  'Haiwan mestilah masih hidup (ḥayāh mustaqirrah) ketika disembelih — korban tidak sah jika haiwan telah mati sebelum disembelih.'
];
export const SUMBER_SEMBELIH = '“Sesungguhnya Allah mewajibkan ihsan dalam setiap perkara… apabila kamu menyembelih, sembelihlah dengan baik; tajamkan pisau dan senangkan haiwan sembelihan.” — riwayat Muslim (1955), daripada Syaddad bin Aus r.a. Rujuk juga al-Fiqh al-Manhaji dan Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #95.';

export const DOA_SEMBELIH: DoaPuasa = {
  id: 'doa-sembelih',
  tajuk: 'Bacaan ketika menyembelih korban',
  ar: 'بِسْمِ اللّٰهِ وَاللّٰهُ أَكْبَرُ، اللّٰهُمَّ مِنْكَ وَلَكَ، اللّٰهُمَّ تَقَبَّلْ مِنِّي',
  rumi: 'Bismillāhi wallāhu akbar, Allāhumma minka wa lak, Allāhumma taqabbal minnī',
  ms: 'Dengan nama Allah, dan Allah Maha Besar. Ya Allah, (korban ini) daripada-Mu dan untuk-Mu. Ya Allah, terimalah daripadaku.',
  sumber: 'Riwayat Muslim (1966, 1967) dan Abu Dawud (2795); Hisnul Muslim (no. 246)',
  status: 'sahih',
  nota: 'Jika menyembelih bagi pihak orang lain, sebut “taqabbal min [nama]”. Sunat juga berselawat dan bertakbir sebelum menyembelih.'
};

export const AGIHAN_DAGING: Item[] = [
  { e: '🍽️', t: 'Korban sunat', d: 'Sunat orang yang berkorban memakan sedikit daripada dagingnya (untuk keberkatan), dan afdal menyedekahkan sebahagian besarnya. Harus dibahagikan sepertiga untuk dimakan, sepertiga dihadiahkan dan sepertiga disedekahkan kepada fakir miskin — atau disedekahkan kesemuanya.', dalil: [{ teks: 'Harus bagi orang yang berkorban mengagihkan kesemua daging korban kepada orang lain; sunat memakan sebahagiannya.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #23', status: 'ulama' }] },
  { e: '📜', t: 'Korban nazar (wajib)', d: 'Wajib disedekahkan kesemuanya kepada fakir miskin; orang yang bernazar dan tanggungannya tidak boleh memakannya.', dalil: [{ teks: 'Korban yang dilaksanakan kerana menunaikan nazar tidak boleh dimakan oleh orang yang berkorban; ia wajib disedekahkan kesemuanya.', sumber: 'Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #27', status: 'ulama' }] },
  { e: '🚫', t: 'Tidak boleh dijual / dijadikan upah', d: 'Haram menjual daging, kulit atau mana-mana bahagian korban, dan tidak boleh memberi bahagian korban sebagai upah kepada penyembelih (upah dibayar berasingan).', dalil: [{ teks: '‘Ali r.a.: Rasulullah SAW menyuruhku menguruskan unta-unta korban baginda, menyedekahkan daging, kulit dan pelananya, dan tidak memberikan apa-apa daripadanya kepada penyembelih (sebagai upah).', sumber: 'Riwayat al-Bukhari (1717) dan Muslim (1317)', status: 'sahih' }] }
];
export const NOTA_BUKAN_ISLAM = 'Memberi daging korban kepada bukan Islam: dalam mazhab Syafie terdapat larangan; namun Imam al-Nawawi menukilkan keharusan memberi daripada korban sunat. Rujuk pihak berkuasa agama negeri anda. (Pejabat Mufti WP, Irsyad Hukum Haji dan Korban #105)';

// ───────────── 3. HAJI & UMRAH ─────────────
export const AYAT_HAJI: BlokAyat[] = [
  { kunci: 'imran97', tajuk: 'Kewajipan haji bagi yang mampu', rujukan: 'Ali ‘Imran: 97', surah: 3, ayat: 97, tazkirah: 'Haji ialah hak Allah ke atas manusia yang mampu sampai ke Baitullah — rukun Islam kelima, wajib sekali seumur hidup.' },
  { kunci: 'hajj27_28', tajuk: 'Seruan haji Nabi Ibrahim', rujukan: 'Al-Hajj: 27–28', surah: 22, ayat: 27, tazkirah: 'Nabi Ibrahim a.s. diperintah menyeru manusia mengerjakan haji; mereka datang berjalan kaki dan berkenderaan dari segenap pelosok, untuk menyaksikan manfaat dan menyebut nama Allah pada hari-hari yang tertentu.' },
  { kunci: 'baqarah197', tajuk: 'Adab dalam bulan-bulan haji', rujukan: 'Al-Baqarah: 197', surah: 2, ayat: 197, tazkirah: 'Tiada rafath (perkara mengghairahkan), fusuq (maksiat) dan jidal (berbantah) dalam haji. “Dan berbekallah, kerana sebaik-baik bekalan ialah takwa.”' }
];

export const SYARAT_WAJIB_HAJI = ['Islam', 'Baligh', 'Berakal', 'Merdeka', 'Berkemampuan (istiṭā‘ah) — bekalan, kenderaan, kesihatan dan keselamatan perjalanan'];

export const RUKUN_HAJI = ['Niat ihram haji', 'Wukuf di Arafah (dari gelincir matahari 9 Zulhijjah hingga sebelum fajar 10 Zulhijjah)', 'Tawaf (Tawaf Ifadah / Rukun)', 'Sa‘i antara Safa dan Marwah', 'Bercukur atau bergunting', 'Tertib pada kebanyakan rukun'];
export const WAJIB_HAJI = ['Berniat ihram di miqat', 'Meninggalkan larangan ihram', 'Bermalam (mabit) di Muzdalifah', 'Melontar Jamrah Kubra (‘Aqabah) pada 10 Zulhijjah', 'Bermalam (mabit) di Mina', 'Melontar ketiga-tiga jamrah pada 11, 12 dan 13 Zulhijjah'];
export const NOTA_RUKUN_WAJIB = 'Meninggalkan rukun menyebabkan haji tidak sah dan tidak boleh diganti dengan dam. Meninggalkan wajib haji tidak membatalkan haji tetapi dikenakan dam (dan berdosa jika sengaja tanpa uzur). Meninggalkan Tawaf Wada‘ tanpa uzur syarie juga dikenakan dam.';
export const SUMBER_RUKUN_HAJI = 'Lembaga Tabung Haji — Nota Kursus Asas Haji (KAH) 1446H, Minggu 3–5';
export const RUKUN_UMRAH = ['Niat ihram umrah', 'Tawaf', 'Sa‘i', 'Bercukur atau bergunting', 'Tertib'];

export const JENIS_HAJI: Item[] = [
  { e: '1️⃣', t: 'Haji Ifrad', d: 'Mengerjakan haji terlebih dahulu, kemudian umrah selepas selesai haji. Tidak dikenakan dam.' },
  { e: '2️⃣', t: 'Haji Tamattu‘', d: 'Mengerjakan umrah dahulu dalam bulan-bulan haji, bertahallul, kemudian berihram haji (lazimnya pada 8 Zulhijjah). Wajib membayar dam.' },
  { e: '3️⃣', t: 'Haji Qiran', d: 'Berniat ihram haji dan umrah serentak dengan satu ihram. Wajib membayar dam.' }
];
export const NOTA_DAM_2026 = 'Mulai musim haji 1447H/2026M, Arab Saudi mensyaratkan bayaran dam lebih awal (melalui ADAHI) sebagai prasyarat visa haji bagi jemaah Tamattu‘ dan Qiran; Lembaga Tabung Haji menguruskannya melalui aplikasi THiJARI atau kaunter TH.';

export const PERJALANAN_HAJI: { hari: string; nama: string; amalan: string }[] = [
  { hari: '8 Zulhijjah', nama: 'Hari Tarwiyah', amalan: 'Jemaah Tamattu‘ berniat ihram haji; bergerak ke Mina (atau terus ke Arafah mengikut susunan muassasah).' },
  { hari: '9 Zulhijjah', nama: 'Hari Arafah', amalan: 'Wukuf di Arafah selepas gelincir matahari — kemuncak haji; berdoa dan berzikir. Selepas Maghrib bergerak ke Muzdalifah dan bermalam di sana; kutip batu untuk melontar.' },
  { hari: '10 Zulhijjah', nama: 'Hari al-Nahr', amalan: 'Melontar Jamrah Kubra (‘Aqabah), menyembelih hadyu/dam, bercukur atau bergunting (tahallul awal), Tawaf Ifadah dan sa‘i.' },
  { hari: '11–13 Zulhijjah', nama: 'Hari-hari Tasyriq', amalan: 'Bermalam di Mina dan melontar tiga jamrah (Sughra, Wusta, Kubra) setiap hari. Boleh nafar awal (keluar Mina pada 12 Zulhijjah) atau nafar thani (13 Zulhijjah).' },
  { hari: 'Sebelum pulang', nama: 'Tawaf Wada‘', amalan: 'Tawaf selamat tinggal sebelum meninggalkan Makkah.' }
];

export const KELEBIHAN_HAJI: Dalil[] = [
  { teks: '“Umrah ke umrah menghapuskan dosa antara keduanya, dan haji yang mabrur tiada balasan baginya melainkan syurga.”', sumber: 'Riwayat al-Bukhari (1773) dan Muslim (1349), daripada Abu Hurairah r.a.', status: 'sahih' },
  { teks: '“Sesiapa yang mengerjakan haji kerana Allah, tidak melakukan rafath dan tidak berbuat fasik, dia kembali (bersih daripada dosa) seperti hari dia dilahirkan oleh ibunya.”', sumber: 'Riwayat al-Bukhari (1521) dan Muslim (1350), daripada Abu Hurairah r.a.', status: 'sahih' },
  { teks: 'Nabi SAW ditanya: amalan apakah yang paling afdal? Baginda menjawab: “Beriman kepada Allah dan Rasul-Nya.” Kemudian? “Berjihad di jalan Allah.” Kemudian? “Haji yang mabrur.”', sumber: 'Riwayat al-Bukhari (1519) dan Muslim (83), daripada Abu Hurairah r.a.', status: 'sahih' },
  { teks: '“Wahai manusia, sesungguhnya Allah telah mewajibkan haji ke atas kamu, maka kerjakanlah haji.”', sumber: 'Riwayat Muslim (1337), daripada Abu Hurairah r.a.', status: 'sahih' }
];

export const DOA_HAJI: DoaPuasa[] = [
  {
    id: 'talbiyah',
    tajuk: 'Talbiyah',
    ar: 'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    rumi: 'Labbaikallāhumma labbaik, labbaika lā syarīka laka labbaik, innal-ḥamda wan-ni‘mata laka wal-mulk, lā syarīka lak',
    ms: 'Aku datang menyahut seruan-Mu ya Allah, aku datang menyahut seruan-Mu; tiada sekutu bagi-Mu, aku datang menyahut seruan-Mu. Sesungguhnya segala puji, nikmat dan kerajaan adalah milik-Mu; tiada sekutu bagi-Mu.',
    sumber: 'Riwayat al-Bukhari (1549) dan Muslim (1184); Hisnul Muslim (no. 233)',
    status: 'sahih',
    nota: 'Disunatkan dibaca dengan kuat (bagi lelaki) sebaik sahaja berniat ihram hingga mula melontar Jamrah ‘Aqabah (haji) atau mula tawaf (umrah).'
  },
  {
    id: 'yamani',
    tajuk: 'Doa antara Rukun Yamani dan Hajar Aswad',
    ar: D.yamani,
    rumi: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adhāban-nār',
    ms: 'Wahai Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami daripada azab neraka.',
    sumber: 'Riwayat Abu Dawud (1892); al-Baqarah: 201; Hisnul Muslim (no. 235)',
    status: 'hasan'
  }
];

export const TABUNG_HAJI: Item[] = [
  { e: '🏦', t: 'Buka akaun & daftar haji', d: 'Akaun Tabung Haji boleh dibuka dan didaftarkan untuk haji secara dalam talian melalui THiJARI — portal dan aplikasi rasmi Lembaga Tabung Haji.' },
  { e: '📋', t: 'Semak giliran & tawaran', d: 'Status giliran haji, surat tawaran dan rayuan disemak melalui THiJARI.' },
  { e: '🐑', t: 'Dam & korban di Tanah Suci', d: 'Bayaran dam (Tamattu‘/Qiran) dan penyertaan korban di Tanah Suci dibuat melalui THiJARI atau kaunter TH; dilaksanakan oleh ADAHI, satu-satunya badan yang diiktiraf kerajaan Arab Saudi. Kadar musim 1447H/2026M: RM810 seekor kibas.' },
  { e: '⚠️', t: 'Berhati-hati dengan tawaran murah', d: 'TH menasihatkan jemaah supaya tidak terpedaya dengan tawaran dam dan korban yang lebih murah daripada pihak tidak bertanggungjawab — gunakan saluran rasmi TH.' }
];

// ───────────── 4. PLATFORM QURBAN ─────────────
export interface Platform {
  id: string;
  nama: string;
  e: string;
  jenis: 'Institusi kewangan' | 'Platform & NGO';
  ringkas: string;
  ciri: string[];
  url: string;
  pautan: string;
}

export const PLATFORM_QURBAN: Platform[] = [
  {
    id: 'tabung-haji',
    nama: 'Lembaga Tabung Haji — THiJARI',
    e: '🕋',
    jenis: 'Institusi kewangan',
    ringkas: 'Korban di Tanah Suci (Makkah) bagi semua pendeposit TH, dilaksanakan oleh ADAHI.',
    ciri: ['Bayar melalui aplikasi THiJARI atau kaunter TH', 'Kadar 1447H/2026M: RM810 seekor kibas', 'Saluran rasmi yang disyorkan TH'],
    url: 'https://tabunghaji.gov.my/en/hajj/faq/faq-1445h-dam-and-qurban-services',
    pautan: 'Soalan lazim dam & korban TH'
  },
  {
    id: 'maybank',
    nama: 'Maybank Islamic — MyQurban',
    e: '🏦',
    jenis: 'Institusi kewangan',
    ringkas: 'Tempahan korban dalam talian melalui Maybank2u, bersama pembekal korban yang bekerjasama dengan bank.',
    ciri: ['Pembekal: YBIM, EZ Qurban, Aqiqah Centre, Aqiqah4u', 'Pilihan korban luar negara', 'Pendaftaran dibuka menjelang Aidiladha — semak status semasa'],
    url: 'https://www.maybank2u.com.my/maybank2u/malaysia/en/personal/wealth/iwm/wealth_purification/ezqurban.page',
    pautan: 'Halaman MyQurban (Maybank2u)'
  },
  {
    id: 'bank-rakyat',
    nama: 'Bank Rakyat — Akaun Simpanan-i Tabung Qurban',
    e: '🐄',
    jenis: 'Institusi kewangan',
    ringkas: 'Akaun simpanan khas untuk korban (sejak 2017) — simpan secara berkala atau sekali gus.',
    ciri: ['Bank dilantik sebagai ejen (wakalah bil ujrah)', 'Korban dalam dan luar negara', 'Buka akaun dalam talian melalui BRICK; akses iRakyat'],
    url: 'https://brick.bankrakyat.com.my',
    pautan: 'Buka akaun (BRICK)'
  },
  {
    id: 'agrobank',
    nama: 'Agrobank — Akaun Simpanan Agro Korban-i',
    e: '🌾',
    jenis: 'Institusi kewangan',
    ringkas: 'Akaun simpanan patuh Syariah untuk merancang korban lebih awal (dilancarkan Mei 2026).',
    ciri: ['Deposit permulaan serendah RM20', 'Daging diagihkan kepada asnaf', 'Buka di cawangan Agrobank'],
    url: 'https://www.agrobank.com.my',
    pautan: 'Laman Agrobank'
  },
  {
    id: 'ezqurban',
    nama: 'EZ Qurban',
    e: '🐐',
    jenis: 'Platform & NGO',
    ringkas: 'Perkhidmatan korban dan akikah dalam talian sejak 2007 — korban lokal atau luar negara.',
    ciri: ['Agihan di Malaysia atau lebih 40 negara', 'Akikah, fidyah & wakaf', 'Pelaksanaan 10–13 Zulhijjah'],
    url: 'https://www.ezqurban.org/korban',
    pautan: 'Daftar korban EZ Qurban'
  },
  {
    id: 'qurbanaid',
    nama: 'QurbanAid Malaysia',
    e: '🌍',
    jenis: 'Platform & NGO',
    ringkas: 'Korban luar negara oleh Qurbanaid Sdn Bhd (berdaftar SSM) — haiwan dibeli dan diagihkan kepada komuniti Muslim setempat.',
    ciri: ['Korban di negara-negara miskin', 'Tempahan dalam talian'],
    url: 'https://qurbanaid.my/',
    pautan: 'Laman QurbanAid'
  },
  {
    id: 'ikhlas',
    nama: 'IKHLAS Qurban (ikhlas.com)',
    e: '📱',
    jenis: 'Platform & NGO',
    ringkas: 'Aplikasi & laman korban — korban tempatan (asnaf atau hantar ke rumah) dan korban antarabangsa.',
    ciri: ['Aplikasi iOS & Android', 'Semakan status & e-sijil pelaksanaan', '35 negara untuk korban antarabangsa'],
    url: 'https://ikhlas.com/qurban',
    pautan: 'IKHLAS Qurban'
  },
  {
    id: 'myqurbani',
    nama: 'MyQurbani — MyCARE',
    e: '🤲',
    jenis: 'Platform & NGO',
    ringkas: 'Program korban kemanusiaan Humanitarian Care Malaysia (MyCARE) — termasuk Palestin, Syria dan negara krisis.',
    ciri: ['Agihan kepada penerima mengikut kriteria asnaf', 'Kerjasama NGO tempatan di negara penerima'],
    url: 'https://mycare.org.my',
    pautan: 'Laman MyCARE'
  }
];

export const TIPS_PLATFORM: string[] = [
  'Pilih penganjur yang berdaftar (bank, badan berkanun, SSM atau ROS) dan mempunyai rekod yang baik.',
  'Minta ketelusan kos sebenar pengurusan korban daripada penganjur.',
  'Pastikan ada akad wakalah yang jelas, nama peserta dicatat, dan bukti pelaksanaan (sijil, gambar atau video).',
  'Bagi dam dan korban di Tanah Suci, gunakan saluran rasmi Lembaga Tabung Haji (THiJARI).',
  'Semak tarikh tutup pendaftaran — kebanyakan program ditutup beberapa hari sebelum Aidiladha.',
  'Harga dan pakej berubah setiap tahun; rujuk laman rasmi penyedia sebelum membuat bayaran.'
];
export const PENAFIAN_PLATFORM =
  'Senarai ini sebagai rujukan sahaja. Surau Al-Mujahideen tidak mempunyai kaitan dengan, dan tidak menerima bayaran daripada, mana-mana penyedia. Untuk program korban surau sendiri, sila hubungi AJK surau.';

export const NOTA_QURBAN =
  'Ayat al-Quran: Rasm Uthmani (Quran.com) dengan terjemahan Abdullah Muhammad Basmeih. Doa hadis: Hisnul Muslim. Hukum korban & Zulhijjah: Pejabat Mufti Wilayah Persekutuan dan al-Fiqh al-Manhaji (mazhab Syafie). Rukun & wajib haji: Lembaga Tabung Haji (KAH 1446H). Maklumat platform disemak pada 26 Disember 2026.';
