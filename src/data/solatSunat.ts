// ═══════════════ SOLAT SUNAT PILIHAN — TATACARA ═══════════════
// Rujukan utama: Panduan Qiamullail (JAKIM, cetakan ke-11, 2009) — tahajjud, hajat, taubat, tasbih, witir;
// Panduan Solat Sunat Tarawih (JAKIM); Pejabat Mufti Wilayah Persekutuan: al-Kafi #656 (hajat), #723 & #1808 (tasbih),
// #829 (istikharah), #1641 (dhuha), #1857 (waktu larangan), Irsyad Hukum #103 & #688 (tahiyyatul masjid), #547 (hari raya),
// #815 (lafaz niat), Bayan Linnas #52 & pengumuman gerhana (kusuf/khusuf).
// Teks doa hadis: Hisnul Muslim (hisn-doa.json); doa hajat & istikharah: teks Pejabat Mufti WP.
// Lafaz niat: lazim mazhab Syafie di Malaysia. MENUNGGU SEMAKAN USTAZ (docs/SEMAKAN-AGAMA.md).
import H from './hisn-doa.json';
import type { StatusDalil } from './doaPilihan';

export interface Niat {
  label?: string;
  ar: string;
  rumi: string;
  ms: string;
}
export interface BacaanArab {
  tajuk: string;
  ar: string;
  rumi?: string;
  ms: string;
  bilangan?: string;
  sumber: string;
  status?: StatusDalil;
}
export interface SolatSunat {
  id: string;
  nama: string;
  ar: string;
  emoji: string;
  c: [string, string];
  ringkas: string;
  hukum: string;
  waktu: string;
  rakaat: string;
  niat: Niat[];
  langkah: string[];
  jadual?: { tajuk: string; baris: [string, string][] };
  bacaan?: string;
  zikirDoa?: BacaanArab[];
  dalil: { ar?: string; teks: string; sumber: string; status?: StatusDalil }[];
  catatan?: string[];
  rujukan: { label: string; url?: string }[];
}

const MWP = 'https://www.muftiwp.gov.my/ms/artikel/';
const JAKIM_QL = { label: 'Panduan Qiamullail, JAKIM (2009)', url: 'https://www.islam.gov.my/images/ePenerbitan/Panduan_Qiamullail_JAKIM.pdf' };

export const SOLAT_SUNAT: SolatSunat[] = [
  {
    id: 'tahiyyatul-masjid',
    nama: 'Tahiyyatul Masjid',
    ar: 'تَحِيَّةُ الْمَسْجِدِ',
    emoji: '🕌',
    c: ['#6ee7b7', '#145a46'],
    ringkas: 'Dua rakaat menghormati masjid sebaik masuk, sebelum duduk.',
    hukum: 'Sunat',
    waktu: 'Sebaik masuk masjid, sebelum duduk — termasuk ketika khatib sedang berkhutbah Jumaat (diringkaskan).',
    rakaat: '2 rakaat',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnata taḥiyyatil-masjidi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat tahiyyatul masjid dua rakaat kerana Allah Taala.' }],
    langkah: [
      'Masuk dengan kaki kanan dan baca doa masuk masjid.',
      'Sebelum duduk, berniat dan bertakbiratul ihram.',
      'Solat dua rakaat seperti solat sunat biasa — al-Fatihah dan surah pada setiap rakaat.',
      'Tahiyat akhir dan salam.'
    ],
    dalil: [{ teks: '“Apabila salah seorang daripada kamu masuk ke masjid, maka solatlah dua rakaat sebelum dia duduk.”', sumber: 'Riwayat al-Bukhari (no. 444) dan Muslim (no. 714), daripada Abu Qatadah r.a.', status: 'sahih' }],
    catatan: [
      'Pahala tahiyyatul masjid turut diperoleh jika seseorang terus menunaikan solat fardu atau sunat rawatib selepas masuk.',
      'Tahiyyatul masjid disyariatkan bagi masjid. Pejabat Mufti WP menyatakan ia boleh ditunaikan di surau yang mendirikan solat Jumaat (Irsyad Hukum Siri 103). Di surau lain, tunaikanlah solat sunat mutlak dua rakaat.'
    ],
    rujukan: [
      { label: 'Mufti WP — Irsyad Hukum Siri 688 (tahiyyatul masjid ketika khutbah)', url: 'https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/5277-irsyad-fatwa-siri-ke-688-hukum-solat-sunat-tahiyat-al-masjid-ketika-khutbah-jumaat' },
      { label: 'Mufti WP — Irsyad Hukum Siri 103 (tahiyyatul masjid di surau)', url: MWP + 'irsyad-hukum/umum/2539-irsyad-al-fatwa-siri-ke-103-hukum-menunaikan-solat-sunat-tahiyyatul-masjid-di-surau-diri-jumaat' }
    ]
  },
  {
    id: 'rawatib',
    nama: 'Sunat Rawatib',
    ar: 'السُّنَنُ الرَّوَاتِبُ',
    emoji: '⏱️',
    c: ['#93c5fd', '#1d4ed8'],
    ringkas: 'Solat sunat yang mengiringi solat fardu — qabliyah (sebelum) dan ba‘diyah (selepas).',
    hukum: 'Sunat muakkad (10 rakaat) dan sunat ghairu muakkad (selebihnya)',
    waktu: 'Qabliyah: selepas masuk waktu, sebelum fardu. Ba‘diyah: selepas fardu hingga habis waktu solat itu.',
    rakaat: '2 rakaat setiap kali',
    niat: [
      { label: 'Qabliyah Subuh', ar: 'أُصَلِّي سُنَّةَ الصُّبْحِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnataṣ-ṣubḥi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Subuh dua rakaat kerana Allah Taala.' },
      { label: 'Qabliyah Zohor', ar: 'أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnataẓ-ẓuhri rak‘ataini qabliyyatan lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat qabliyah Zohor dua rakaat kerana Allah Taala.' },
      { label: 'Ba‘diyah Zohor', ar: 'أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnataẓ-ẓuhri rak‘ataini ba‘diyyatan lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat ba‘diyah Zohor dua rakaat kerana Allah Taala.' },
      { label: 'Ba‘diyah Maghrib', ar: 'أُصَلِّي سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-maghribi rak‘ataini ba‘diyyatan lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat ba‘diyah Maghrib dua rakaat kerana Allah Taala.' },
      { label: 'Ba‘diyah Isyak', ar: 'أُصَلِّي سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-‘isyā’i rak‘ataini ba‘diyyatan lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat ba‘diyah Isyak dua rakaat kerana Allah Taala.' }
    ],
    jadual: {
      tajuk: 'Rawatib muakkad (10 rakaat)',
      baris: [
        ['Subuh', '2 rakaat sebelum'],
        ['Zohor', '2 sebelum & 2 selepas (4 sebelum menurut riwayat Ummu Habibah)'],
        ['Asar', '— (sunat ghairu muakkad 2/4 sebelum)'],
        ['Maghrib', '2 rakaat selepas'],
        ['Isyak', '2 rakaat selepas']
      ]
    },
    langkah: [
      'Berniat mengikut solat yang diiringi (qabliyah atau ba‘diyah).',
      'Solat dua rakaat seperti biasa dan salam.',
      'Bagi qabliyah Subuh, sunat diringankan bacaan — rakaat pertama al-Kafirun, rakaat kedua al-Ikhlas.'
    ],
    dalil: [
      { teks: '“Sesiapa yang solat dua belas rakaat (sunat) sehari semalam, dibina untuknya sebuah rumah di syurga.”', sumber: 'Riwayat Muslim (no. 728), daripada Ummu Habibah r.a.', status: 'sahih' },
      { teks: 'Ibn ‘Umar r.a. menghafal daripada Nabi SAW sepuluh rakaat: dua sebelum dan dua selepas Zohor, dua selepas Maghrib, dua selepas Isyak dan dua sebelum Subuh.', sumber: 'Riwayat al-Bukhari (no. 1180)', status: 'sahih' },
      { teks: '“Dua rakaat (sunat) fajar lebih baik daripada dunia dan segala isinya.”', sumber: 'Riwayat Muslim (no. 725), daripada ‘A’isyah r.a.', status: 'sahih' },
      { teks: 'Nabi SAW membaca al-Kafirun dan al-Ikhlas dalam dua rakaat sunat Subuh.', sumber: 'Riwayat Muslim (no. 726), daripada Abu Hurairah r.a.', status: 'sahih' }
    ],
    rujukan: [{ label: 'Mufti WP — al-Kafi #1544 (sunat sebelum Subuh)', url: MWP + 'al-kafi-li-al-fatawi/4027-al-kafi-1544-hukum-memulakan-solat-' }]
  },
  {
    id: 'dhuha',
    nama: 'Solat Dhuha',
    ar: 'صَلَاةُ الضُّحَىٰ',
    emoji: '🌤️',
    c: ['#fde68a', '#b45309'],
    ringkas: 'Solat pagi sebagai sedekah bagi setiap sendi tubuh.',
    hukum: 'Sunat',
    waktu: 'Selepas matahari naik segalah (±15–20 minit selepas syuruk) hingga sebelum tergelincir matahari (masuk Zohor). Waktu afdal: apabila matahari agak tinggi dan panas.',
    rakaat: 'Sekurang-kurangnya 2 rakaat; afdal 8 rakaat (setiap 2 rakaat satu salam)',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ الضُّحَىٰ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnataḍ-ḍuḥā rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Dhuha dua rakaat kerana Allah Taala.' }],
    langkah: ['Berniat dan bertakbiratul ihram.', 'Baca al-Fatihah dan mana-mana surah pada setiap rakaat.', 'Salam selepas dua rakaat; ulang mengikut kemampuan (2, 4, 6 atau 8 rakaat).', 'Berdoalah dengan apa-apa doa kebaikan selepasnya.'],
    bacaan: 'Mana-mana surah. Ramai yang mengamalkan asy-Syams dan ad-Duha — ini amalan, bukan ketetapan hadis.',
    dalil: [
      { teks: 'Abu Hurairah r.a.: “Kekasihku (Nabi SAW) mewasiatkan kepadaku tiga perkara: berpuasa tiga hari setiap bulan, dua rakaat Dhuha, dan berwitir sebelum tidur.”', sumber: 'Riwayat al-Bukhari (no. 1981) dan Muslim (no. 721)', status: 'sahih' },
      { teks: 'Setiap sendi manusia wajib bersedekah setiap pagi; dua rakaat Dhuha sudah memadai bagi semua itu.', sumber: 'Riwayat Muslim (no. 720), daripada Abu Dzar r.a.', status: 'sahih' },
      { teks: '“Solat al-awwabin (orang yang kembali kepada Allah) ialah ketika anak unta merasa panas (terik pagi).”', sumber: 'Riwayat Muslim (no. 748), daripada Zaid bin Arqam r.a.', status: 'sahih' }
    ],
    catatan: ['Imam al-Nawawi: para ashab Syafie dan jumhur ulama menggalakkan Dhuha lapan rakaat (Syarah Muslim 5/233; dinukil Mufti WP al-Kafi #1641).'],
    rujukan: [{ label: 'Mufti WP — al-Kafi #1641 (Dhuha 8 rakaat)', url: MWP + 'al-kafi-li-al-fatawi/4278-al-kafi-1641-isu-solat-dhuha-8-rakaat-secara-terpisah' }]
  },
  {
    id: 'tahajjud',
    nama: 'Solat Tahajjud',
    ar: 'صَلَاةُ التَّهَجُّدِ',
    emoji: '🌙',
    c: ['#a5b4fc', '#4338ca'],
    ringkas: 'Solat malam selepas bangun daripada tidur — solat paling afdal selepas fardu.',
    hukum: 'Sunat muakkad',
    waktu: 'Selepas Isyak hingga terbit fajar, setelah tidur walaupun sebentar. Afdal pada sepertiga malam terakhir.',
    rakaat: 'Sekurang-kurangnya 2 rakaat; tiada had maksimum (setiap 2 rakaat satu salam)',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-tahajjudi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Tahajjud dua rakaat kerana Allah Taala.' }],
    langkah: ['Bangun daripada tidur, berwuduk.', 'Berniat dan bertakbiratul ihram.', 'Rakaat pertama: al-Fatihah + al-Kafirun. Rakaat kedua: al-Fatihah + al-Ikhlas (atau mana-mana surah, dipanjangkan jika mampu).', 'Salam; ulang dua rakaat demi dua rakaat mengikut kemampuan.', 'Baca doa qiyamullail, perbanyakkan istighfar dan doa, kemudian tutup dengan solat Witir.'],
    zikirDoa: [{ tajuk: 'Doa qiyamullail (dibaca Nabi SAW ketika bangun malam)', ar: H.tahajjud, ms: 'Ya Allah, bagi-Mu segala puji, Engkaulah cahaya langit dan bumi serta sesiapa yang ada padanya; bagi-Mu segala puji, Engkaulah yang mentadbir langit dan bumi serta sesiapa yang ada padanya; bagi-Mu segala puji, Engkau Tuhan dan Raja langit dan bumi. Engkaulah yang benar, janji-Mu benar, firman-Mu benar, pertemuan dengan-Mu benar, syurga benar, neraka benar, para nabi benar, Muhammad SAW benar dan kiamat benar. Ya Allah, kepada-Mu aku berserah, kepada-Mu aku bertawakal, kepada-Mu aku beriman, kepada-Mu aku kembali, kerana-Mu aku berbantah dan kepada-Mu aku berhukum. Maka ampunilah dosaku yang terdahulu dan terkemudian, yang tersembunyi dan yang nyata, serta yang Engkau lebih mengetahuinya daripadaku. Engkaulah yang mendahulukan dan mengakhirkan; tiada tuhan melainkan Engkau. Tiada daya dan kekuatan melainkan dengan Allah.', sumber: 'Riwayat al-Bukhari (no. 1120) dan Muslim (no. 769), daripada Ibn ‘Abbas r.a.', status: 'sahih' }],
    dalil: [
      { teks: '“Dan pada sebahagian malam, bertahajjudlah sebagai ibadah tambahan bagimu; semoga Tuhanmu membangkitkanmu di tempat yang terpuji.”', sumber: 'Al-Quran, al-Isra’ 17:79', status: 'quran' },
      { teks: '“Solat yang paling afdal selepas solat fardu ialah solat malam.”', sumber: 'Riwayat Muslim (no. 1163), daripada Abu Hurairah r.a.', status: 'sahih' },
      { teks: 'Allah turun ke langit dunia pada sepertiga malam terakhir dan berfirman: “Siapa yang berdoa kepada-Ku, Aku perkenankan; siapa yang meminta, Aku beri; siapa yang memohon ampun, Aku ampunkan.”', sumber: 'Riwayat al-Bukhari (no. 1145) dan Muslim (no. 758)', status: 'sahih' }
    ],
    rujukan: [JAKIM_QL]
  },
  {
    id: 'witir',
    nama: 'Solat Witir',
    ar: 'صَلَاةُ الْوِتْرِ',
    emoji: '✨',
    c: ['#c4b5fd', '#6d28d9'],
    ringkas: 'Solat ganjil penutup solat malam.',
    hukum: 'Sunat muakkad',
    waktu: 'Selepas solat Isyak hingga terbit fajar. Afdal dijadikan solat terakhir pada waktu malam.',
    rakaat: 'Sekurang-kurangnya 1 rakaat, paling banyak 11; lazimnya 3 (2 rakaat + 1 rakaat)',
    niat: [
      { label: '2 rakaat', ar: 'أُصَلِّي سُنَّةً مِنَ الْوِتْرِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatan minal-witri rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sebahagian daripada Witir dua rakaat kerana Allah Taala.' },
      { label: '1 rakaat', ar: 'أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-witri rak‘atan lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Witir satu rakaat kerana Allah Taala.' }
    ],
    langkah: [
      'Solat dua rakaat dan salam: rakaat pertama al-Fatihah + al-A‘la; rakaat kedua al-Fatihah + al-Kafirun.',
      'Bangun dan solat satu rakaat: al-Fatihah + al-Ikhlas, al-Falaq dan an-Nas.',
      'Mulai malam 16 Ramadan, sunat membaca qunut pada iktidal rakaat terakhir Witir (mazhab Syafie).',
      'Selepas salam, baca “Subḥānal-malikil-quddūs” tiga kali.'
    ],
    zikirDoa: [
      { tajuk: 'Doa qunut', ar: H.qunut, rumi: 'Allāhummahdinī fīman hadait, wa ‘āfinī fīman ‘āfait, wa tawallanī fīman tawallait, wa bārik lī fīmā a‘ṭait, wa qinī syarra mā qaḍait…', ms: 'Ya Allah, berilah aku petunjuk bersama orang yang Engkau beri petunjuk, kesejahteraan bersama orang yang Engkau sejahterakan, dan pimpinlah aku bersama orang yang Engkau pimpin. Berkatilah bagiku apa yang Engkau kurniakan dan peliharalah aku daripada keburukan apa yang Engkau takdirkan. Sesungguhnya Engkau yang menentukan dan tiada siapa yang menentukan ke atas-Mu. Tidak hina orang yang Engkau lindungi dan tidak mulia orang yang Engkau musuhi. Maha Berkat Engkau wahai Tuhan kami lagi Maha Tinggi.', sumber: 'Riwayat Abu Dawud (no. 1425), al-Tirmizi (no. 464) dan al-Nasa’i (no. 1745), daripada al-Hasan bin ‘Ali r.a.', status: 'sahih' },
      { tajuk: 'Zikir selepas Witir', ar: 'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ', rumi: 'Subḥānal-malikil-quddūs', ms: 'Maha Suci Raja Yang Maha Suci.', bilangan: '3 kali; kali ketiga dipanjangkan dan dikuatkan suara, ditambah “rabbil-malā’ikati war-rūḥ”', sumber: 'Riwayat Abu Dawud (no. 1430) dan al-Nasa’i (no. 1732)', status: 'sahih' }
    ],
    dalil: [
      { teks: '“Sesungguhnya Allah itu witir (Esa) dan menyukai yang witir, maka berwitirlah wahai ahli al-Quran.”', sumber: 'Riwayat Abu Dawud (no. 1416) dan al-Tirmizi (no. 453), daripada ‘Ali r.a.', status: 'sahih' },
      { teks: '“Jadikanlah akhir solat kamu pada waktu malam itu Witir.”', sumber: 'Riwayat al-Bukhari (no. 998) dan Muslim (no. 751), daripada Ibn ‘Umar r.a.', status: 'sahih' },
      { teks: '“Tidak ada dua witir dalam satu malam.”', sumber: 'Riwayat Abu Dawud (no. 1439) dan al-Tirmizi (no. 470), daripada Talq bin ‘Ali r.a.', status: 'hasan' }
    ],
    catatan: ['Sesiapa yang telah berwitir pada awal malam kemudian bangun bertahajjud, dia boleh solat sunat tanpa mengulangi Witir.'],
    rujukan: [JAKIM_QL, { label: 'Panduan Solat Sunat Tarawih, JAKIM', url: 'https://www.islam.gov.my/images/ePenerbitan/Panduan_Sembahyang_Sunat_Tarawih.pdf' }]
  },
  {
    id: 'taubat',
    nama: 'Solat Taubat',
    ar: 'صَلَاةُ التَّوْبَةِ',
    emoji: '🤲',
    c: ['#86efac', '#15803d'],
    ringkas: 'Dua rakaat memohon keampunan selepas melakukan dosa.',
    hukum: 'Sunat',
    waktu: 'Bila-bila masa selepas melakukan dosa, kecuali waktu yang dilarang solat.',
    rakaat: '2 rakaat',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-taubati rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Taubat dua rakaat kerana Allah Taala.' }],
    langkah: [
      'Berwuduk dengan sempurna.',
      'Solat dua rakaat: rakaat pertama al-Fatihah + al-Kafirun, rakaat kedua al-Fatihah + al-Ikhlas.',
      'Selepas salam, perbanyakkan istighfar dan baca Sayyidul Istighfar.',
      'Penuhi syarat taubat: menyesal, berhenti daripada dosa, berazam tidak mengulanginya; jika melibatkan hak manusia, pulangkan hak atau mohon kemaafan.'
    ],
    zikirDoa: [{ tajuk: 'Istighfar', ar: H.istighfar_hq, rumi: 'Astaghfirullāhal-‘aẓīmal-ladhī lā ilāha illā huwal-ḥayyul-qayyūmu wa atūbu ilaih', ms: 'Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada tuhan melainkan Dia, Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.', bilangan: 'Sebanyak mungkin', sumber: 'Riwayat Abu Dawud (no. 1517) dan al-Tirmizi (no. 3577), daripada Zaid r.a.', status: 'sahih' }],
    dalil: [
      { ar: H.taubat_hadis, teks: '“Tidaklah seorang hamba melakukan dosa, lalu dia bersuci dengan sempurna, kemudian bangun solat dua rakaat, lalu memohon ampun kepada Allah, melainkan Allah mengampunkannya.”', sumber: 'Riwayat Abu Dawud (no. 1521) dan al-Tirmizi (no. 406), daripada Abu Bakar r.a. Kemudian baginda membaca Ali ‘Imran 3:135.', status: 'hasan' }
    ],
    rujukan: [JAKIM_QL]
  },
  {
    id: 'hajat',
    nama: 'Solat Hajat',
    ar: 'صَلَاةُ الْحَاجَةِ',
    emoji: '🙏',
    c: ['#fdba74', '#c2410c'],
    ringkas: 'Solat memohon hajat tertentu kepada Allah.',
    hukum: 'Sunat menurut ulama yang menerima hadisnya dalam fadha’il al-a‘mal (status hadis diperselisihkan)',
    waktu: 'Bila-bila masa kecuali waktu yang dilarang solat.',
    rakaat: '2 rakaat (JAKIM: lazimnya 2 hingga 12 rakaat)',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-ḥājati rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Hajat dua rakaat kerana Allah Taala.' }],
    langkah: [
      'Berwuduk dengan sempurna.',
      'Solat dua rakaat; boleh membaca mana-mana surah (JAKIM: rakaat pertama al-Kafirun, rakaat kedua al-Ikhlas).',
      'Baca doa hajat — Pejabat Mufti WP cenderung agar ia dibaca ketika sujud kerana itulah keadaan paling hampir hamba dengan Tuhannya; boleh juga selepas salam.',
      'Mohon hajat dunia dan akhirat, kemudian tutup dengan selawat.',
      'Boleh dilakukan berjemaah jika hajatnya sama.'
    ],
    zikirDoa: [{ tajuk: 'Doa hajat', ar: H.hajat, ms: 'Tiada tuhan melainkan Allah Yang Maha Penyantun lagi Maha Mulia. Maha Suci Allah, Tuhan Arasy yang agung. Segala puji bagi Allah, Tuhan sekalian alam. Ya Allah, aku memohon kepada-Mu perkara-perkara yang mendatangkan rahmat-Mu dan keampunan-Mu, keuntungan daripada setiap kebaikan dan keselamatan daripada setiap dosa. Aku memohon agar Engkau tidak membiarkan satu dosa pun bagiku melainkan Engkau ampunkan, tiada kerunsingan melainkan Engkau lapangkan, dan tiada hajat yang Engkau redai melainkan Engkau tunaikan untukku.', sumber: 'Riwayat Ibn Majah (no. 1384) dan al-Tirmizi (no. 479), daripada ‘Abdullah bin Abi Aufa r.a. — teks Pejabat Mufti WP', status: 'dhaif' }],
    dalil: [{ teks: '“Sesiapa yang mempunyai hajat kepada Allah atau kepada seseorang makhluk-Nya, hendaklah dia berwuduk, solat dua rakaat, kemudian membaca (doa hajat)… lalu memohon kepada Allah urusan dunia dan akhirat yang dikehendakinya.”', sumber: 'Riwayat Ibn Majah (no. 1384)', status: 'dhaif' }],
    catatan: ['Sebahagian ulama menilai hadis ini dhaif; sebahagian lagi menguatkannya dengan syawahid dan mengamalkannya di bawah fadha’il al-a‘mal kerana ia berada di bawah asal yang thabit (Mufti WP, al-Kafi #656).'],
    rujukan: [{ label: 'Mufti WP — al-Kafi #656 (solat hajat berjemaah)', url: MWP + 'al-kafi-li-al-fatawi/681-al-kafi-656-solat-hajat-secara-berjamaah' }, JAKIM_QL]
  },
  {
    id: 'istikharah',
    nama: 'Solat Istikharah',
    ar: 'صَلَاةُ الِاسْتِخَارَةِ',
    emoji: '🧭',
    c: ['#5eead4', '#0f766e'],
    ringkas: 'Memohon pilihan terbaik daripada Allah sebelum membuat keputusan.',
    hukum: 'Sunat',
    waktu: 'Bila-bila masa ketika berhajat membuat keputusan, kecuali waktu yang dilarang solat.',
    rakaat: '2 rakaat (selain solat fardu)',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ الِاسْتِخَارَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-istikhārati rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Istikharah dua rakaat kerana Allah Taala.' }],
    langkah: [
      'Solat dua rakaat: rakaat pertama al-Fatihah + al-Kafirun, rakaat kedua al-Fatihah + al-Ikhlas (kaifiat Imam al-Nawawi).',
      'Selepas salam, baca doa istikharah. Pada perkataan “hādhal-amr” (urusan ini), sebutkan hajat dalam hati atau dengan lisan.',
      'Teruskan dengan perkara yang dipermudahkan Allah; petunjuk tidak semestinya melalui mimpi.',
      'Boleh diulang jika masih belum jelas, dan digabungkan dengan bermesyuarat (istisyarah).'
    ],
    zikirDoa: [{ tajuk: 'Doa istikharah', ar: H.istikharah, ms: 'Ya Allah, aku memohon pilihan-Mu dengan ilmu-Mu, aku memohon ketentuan-Mu dengan kekuasaan-Mu, dan aku memohon kurnia-Mu yang agung. Sesungguhnya Engkau berkuasa sedangkan aku tidak berkuasa, Engkau mengetahui sedangkan aku tidak mengetahui, dan Engkaulah Yang Maha Mengetahui perkara ghaib. Ya Allah, jika Engkau mengetahui bahawa urusan ini (sebut hajat) baik bagiku pada agamaku, kehidupanku dan kesudahan urusanku, maka takdirkanlah dan permudahkanlah ia bagiku, kemudian berkatilah aku padanya. Dan jika Engkau mengetahui bahawa urusan ini buruk bagiku pada agamaku, kehidupanku dan kesudahan urusanku, maka jauhkanlah ia daripadaku dan jauhkanlah aku daripadanya, takdirkanlah kebaikan untukku di mana sahaja ia berada, kemudian jadikanlah aku reda dengannya.', sumber: 'Riwayat al-Bukhari (no. 1162), daripada Jabir bin ‘Abdillah r.a. — teks Pejabat Mufti WP', status: 'sahih' }],
    dalil: [{ teks: 'Jabir r.a.: “Rasulullah SAW mengajar kami istikharah dalam semua urusan sebagaimana baginda mengajar kami surah al-Quran.”', sumber: 'Riwayat al-Bukhari (no. 1162)', status: 'sahih' }],
    rujukan: [{ label: 'Mufti WP — al-Kafi #829 (apa itu istikharah)', url: MWP + 'al-kafi-li-al-fatawi/2638-al-kafi-829-apa-itu-istikharah' }]
  },
  {
    id: 'tasbih',
    nama: 'Solat Tasbih',
    ar: 'صَلَاةُ التَّسْبِيحِ',
    emoji: '📿',
    c: ['#f9a8d4', '#be185d'],
    ringkas: 'Empat rakaat dengan 300 kali tasbih — digalakkan walau sekali seumur hidup.',
    hukum: 'Sunat menurut jumhur ulama Syafi‘iyyah (status hadis diperselisihkan)',
    waktu: 'Bila-bila masa kecuali waktu yang dilarang (termasuk selepas Maghrib). Ia tergolong solat sunat mutlak.',
    rakaat: '4 rakaat — siang: satu salam; malam: dua salam (2 + 2)',
    niat: [
      { label: 'Siang (4 rakaat)', ar: 'أُصَلِّي سُنَّةَ التَّسْبِيحِ أَرْبَعَ رَكَعَاتٍ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-tasbīḥi arba‘a raka‘ātin lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Tasbih empat rakaat kerana Allah Taala.' },
      { label: 'Malam (2 rakaat)', ar: 'أُصَلِّي سُنَّةَ التَّسْبِيحِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-tasbīḥi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Tasbih dua rakaat kerana Allah Taala.' }
    ],
    jadual: {
      tajuk: '75 tasbih setiap rakaat',
      baris: [
        ['Selepas al-Fatihah & surah (berdiri)', '15'],
        ['Rukuk (selepas tasbih rukuk)', '10'],
        ['Iktidal', '10'],
        ['Sujud pertama', '10'],
        ['Duduk antara dua sujud', '10'],
        ['Sujud kedua', '10'],
        ['Duduk istirahah / sebelum salam (selepas tahiyat)', '10'],
        ['Jumlah: 75 × 4 rakaat', '300']
      ]
    },
    langkah: [
      'Berniat, takbiratul ihram dan baca doa iftitah.',
      'Baca al-Fatihah dan surah, kemudian tasbih 15 kali sebelum rukuk.',
      'Baca tasbih 10 kali pada setiap rukun mengikut jadual, selepas bacaan asal rukun tersebut.',
      'Pada rakaat kedua dan keempat, baca tahiyat dahulu kemudian tasbih 10 kali sebelum salam.',
      'Jika terlupa di satu tempat, gantikan pada tempat berikutnya supaya cukup 300.'
    ],
    zikirDoa: [{ tajuk: 'Lafaz tasbih', ar: H.tasbih_zikir, rumi: 'Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar', ms: 'Maha Suci Allah, segala puji bagi Allah, tiada tuhan melainkan Allah, dan Allah Maha Besar.', bilangan: '75 kali setiap rakaat', sumber: 'Hadis solat tasbih daripada Ibn ‘Abbas r.a.' }],
    dalil: [{ teks: 'Nabi SAW mengajar bapa saudaranya al-‘Abbas solat empat rakaat dengan 75 tasbih setiap rakaat, lalu bersabda: lakukanlah setiap hari; jika tidak mampu setiap Jumaat; jika tidak setiap bulan; jika tidak setiap tahun; jika tidak, sekali seumur hidup.', sumber: 'Riwayat Abu Dawud, Ibn Majah dan al-Tirmizi, daripada Ibn ‘Abbas r.a.', status: 'dhaif' }],
    catatan: [
      'Status hadis diperselisihkan: dilemahkan oleh Imam Ahmad, al-Tirmizi dan al-‘Uqaili; dihasankan atau disahihkan oleh Ibn al-Salah, al-‘Ala’i, al-Suyuti dan al-Albani (hasan). Imam al-Nawawi mensahihkannya dalam al-Azkar.',
      'JAKIM: walaupun hadisnya tidak kuat untuk dijadikan hujah, ulama membolehkan beramal dengannya dalam fadha’il al-a‘mal.'
    ],
    rujukan: [{ label: 'Mufti WP — al-Kafi #723 (hukum solat tasbih)', url: MWP + 'al-kafi-li-al-fatawi/2356-al-kafi-723-hukum-solat-tasbih' }, { label: 'Mufti WP — al-Kafi #1808 (solat tasbih selepas Maghrib)', url: MWP + 'al-kafi-li-al-fatawi/4841-al-kafi-1808-adakah-boleh-menunaikan-solat-tasbih-selepas-maghrib' }, JAKIM_QL]
  },
  {
    id: 'gerhana',
    nama: 'Solat Gerhana',
    ar: 'صَلَاةُ الْكُسُوفِ وَالْخُسُوفِ',
    emoji: '🌘',
    c: ['#cbd5e1', '#334155'],
    ringkas: 'Kusuf (matahari) dan khusuf (bulan) — dua rakaat, setiap rakaat dua kali berdiri dan dua kali rukuk.',
    hukum: 'Sunat muakkad; afdal berjemaah, diikuti khutbah',
    waktu: 'Dari permulaan gerhana hingga ia berakhir — termasuk pada waktu yang biasanya dilarang solat.',
    rakaat: '2 rakaat — setiap rakaat 2 kali qiyam, 2 bacaan, 2 rukuk, 2 sujud',
    niat: [
      { label: 'Gerhana bulan', ar: 'أُصَلِّي سُنَّةَ الْخُسُوفِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-khusūfi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat gerhana bulan dua rakaat kerana Allah Taala.' },
      { label: 'Gerhana matahari', ar: 'أُصَلِّي سُنَّةَ الْكُسُوفِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-kusūfi rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat gerhana matahari dua rakaat kerana Allah Taala.' }
    ],
    langkah: [
      'Rakaat pertama: takbiratul ihram, doa iftitah, al-Fatihah, surah al-Baqarah (atau mana-mana surah panjang).',
      'Rukuk lama (tasbih kira-kira 100 ayat), iktidal, kemudian baca al-Fatihah semula dan surah Ali ‘Imran (atau mana-mana surah).',
      'Rukuk kedua (kira-kira 90 ayat), iktidal, sujud, duduk antara dua sujud, sujud — kemudian bangun ke rakaat kedua.',
      'Rakaat kedua: al-Fatihah + an-Nisa’ (atau mana-mana surah), rukuk (kira-kira 70 ayat), iktidal, al-Fatihah + al-Ma’idah (atau mana-mana surah), rukuk (kira-kira 50 ayat), iktidal, dua sujud, tahiyat akhir dan salam.',
      'Selepas solat, imam menyampaikan khutbah; jemaah memperbanyakkan doa, takbir, istighfar dan sedekah.'
    ],
    bacaan: 'Gerhana bulan (malam): bacaan dikuatkan. Gerhana matahari (siang): bacaan diperlahankan.',
    dalil: [
      { teks: '“Sesungguhnya matahari dan bulan adalah dua tanda kebesaran Allah; kedua-duanya tidak gerhana kerana kematian atau kelahiran seseorang. Apabila kamu melihatnya, berdoalah kepada Allah, bertakbir, solat dan bersedekah.”', sumber: 'Riwayat al-Bukhari (no. 1044) dan Muslim (no. 901), daripada ‘A’isyah r.a.', status: 'sahih' },
      { teks: 'Nabi SAW solat gerhana dua rakaat dengan empat rukuk dan empat sujud.', sumber: 'Riwayat al-Bukhari (no. 1046) dan Muslim (no. 901)', status: 'sahih' }
    ],
    catatan: [
      'Boleh juga dilakukan dengan dua kali berdiri dan dua kali rukuk tanpa memanjangkan bacaan, atau dua rakaat biasa; namun cara ini meninggalkan fadilat kerana berlainan daripada perbuatan Nabi SAW (Mufti WP).',
      'Makmum yang hanya sempat rukuk kedua tidak mendapat rakaat itu dan perlu menambah satu rakaat (Mufti WP).'
    ],
    rujukan: [
      { label: 'Mufti WP — Kaifiat solat sunat gerhana bulan', url: 'https://muftiwp.gov.my/ms/pengumuman-2017/2106-fenomena-gerhana-bulan-separa-8-ogos-2017' },
      { label: 'Mufti WP — Bayan Linnas Siri 52 (gerhana matahari)', url: MWP + 'bayan-linnas/1833-bayan-linnas-siri-ke-52-fenomena-gerhana-matahari' },
      { label: 'Mufti WP — Masbuk dan qada solat gerhana', url: MWP + 'al-kafi-li-al-fatawi/1748-masbuk-dan-qada-solat-gerhana' }
    ]
  },
  {
    id: 'tarawih',
    nama: 'Solat Tarawih',
    ar: 'صَلَاةُ التَّرَاوِيحِ',
    emoji: '🏮',
    c: ['#fcd34d', '#a16207'],
    ringkas: 'Qiyam Ramadan selepas Isyak — 8 atau 20 rakaat, setiap 2 rakaat satu salam.',
    hukum: 'Sunat muakkad; afdal berjemaah',
    waktu: 'Setiap malam bulan Ramadan, selepas solat Isyak hingga sebelum fajar.',
    rakaat: '8 atau 20 rakaat (setiap 2 rakaat satu salam), diikuti Witir',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ التَّرَاوِيحِ رَكْعَتَيْنِ مَأْمُومًا لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatat-tarāwīḥi rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Tarawih dua rakaat sebagai makmum kerana Allah Taala.' }],
    langkah: [
      'Selepas Isyak dan sunat ba‘diyahnya, imam memulakan tarawih.',
      'Solat dua rakaat demi dua rakaat; bilal dan jemaah lazimnya berselawat atau berzikir di antara setiap dua rakaat.',
      'Selesaikan 8 atau 20 rakaat mengikut amalan surau.',
      'Tutup dengan solat Witir (biasanya 3 rakaat); qunut Witir bermula malam 16 Ramadan.'
    ],
    dalil: [
      { teks: '“Sesiapa yang menghidupkan (malam) Ramadan dengan iman dan mengharap pahala, diampunkan dosa-dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (no. 37) dan Muslim (no. 759), daripada Abu Hurairah r.a.', status: 'sahih' },
      { teks: '“Sesiapa yang solat bersama imam sehingga imam selesai, dituliskan baginya pahala qiyam semalaman.”', sumber: 'Riwayat al-Tirmizi (no. 806), daripada Abu Dzar r.a.; kata al-Tirmizi: hasan sahih', status: 'sahih' }
    ],
    catatan: ['Selepas berwitir bersama imam, seseorang masih boleh menunaikan solat sunat lain (contohnya tahajjud) tanpa mengulangi Witir (Mufti WP, Irsyad Khas Ramadan #86).'],
    rujukan: [
      { label: 'Panduan Solat Sunat Tarawih, JAKIM', url: 'https://www.islam.gov.my/images/ePenerbitan/Panduan_Sembahyang_Sunat_Tarawih.pdf' },
      { label: 'Mufti WP — Irsyad Khas Ramadan #86', url: MWP + 'irsyad-hukum/edisi-ramadhan/824-irsyad-al-fatwa-khas-ramadhan-86-dibolehkan-untuk-melakukan-solat-sunat-lain-selepas-solat-witir' }
    ]
  },
  {
    id: 'hari-raya',
    nama: 'Solat Hari Raya',
    ar: 'صَلَاةُ الْعِيدَيْنِ',
    emoji: '🎉',
    c: ['#6ee7b7', '#047857'],
    ringkas: 'Aidilfitri & Aidiladha — dua rakaat dengan takbir tambahan, diikuti khutbah.',
    hukum: 'Sunat muakkad',
    waktu: 'Pagi 1 Syawal / 10 Zulhijjah: dari matahari naik segalah hingga tergelincir matahari.',
    rakaat: '2 rakaat — 7 takbir tambahan pada rakaat pertama, 5 pada rakaat kedua',
    niat: [
      { label: 'Aidilfitri', ar: 'أُصَلِّي سُنَّةَ عِيدِ الْفِطْرِ رَكْعَتَيْنِ مَأْمُومًا لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnata ‘īdil-fiṭri rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Hari Raya Aidilfitri dua rakaat sebagai makmum kerana Allah Taala.' },
      { label: 'Aidiladha', ar: 'أُصَلِّي سُنَّةَ عِيدِ الْأَضْحَىٰ رَكْعَتَيْنِ مَأْمُومًا لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnata ‘īdil-aḍḥā rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Hari Raya Aidiladha dua rakaat sebagai makmum kerana Allah Taala.' }
    ],
    langkah: [
      'Takbiratul ihram, kemudian baca doa iftitah.',
      'Bertakbir 7 kali (selain takbiratul ihram), mengangkat tangan setiap kali; di antara takbir baca tasbih.',
      'Ta‘awwuz, al-Fatihah dan surah (Qaf atau al-A‘la), kemudian rukuk dan sujud seperti biasa.',
      'Rakaat kedua: bertakbir 5 kali (selain takbir bangkit), kemudian al-Fatihah dan surah (al-Qamar atau al-Ghasyiyah).',
      'Selesai salam, dengar dua khutbah hari raya.'
    ],
    zikirDoa: [{ tajuk: 'Bacaan di antara takbir', ar: H.tasbih_zikir, rumi: 'Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar', ms: 'Maha Suci Allah, segala puji bagi Allah, tiada tuhan melainkan Allah, dan Allah Maha Besar.', sumber: 'Amalan mazhab Syafie (al-Majmu‘, al-Nawawi)' }],
    dalil: [
      { teks: 'Nabi SAW bertakbir dalam solat dua hari raya: tujuh kali pada rakaat pertama dan lima kali pada rakaat kedua, sebelum bacaan.', sumber: 'Riwayat al-Tirmizi dan Ahmad, daripada ‘Amru bin Syu‘aib (rujuk Mufti WP, Irsyad Hukum Siri 547)', status: 'hasan' },
      { teks: 'Nabi SAW membaca al-A‘la dan al-Ghasyiyah dalam solat dua hari raya dan solat Jumaat.', sumber: 'Riwayat Muslim (no. 878), daripada al-Nu‘man bin Basyir r.a.', status: 'sahih' },
      { teks: 'Nabi SAW membaca Qaf dan al-Qamar dalam solat Aidiladha dan Aidilfitri.', sumber: 'Riwayat Muslim (no. 891), daripada Abu Waqid al-Laithi r.a.', status: 'sahih' }
    ],
    catatan: ['Takbir tambahan adalah sunat hai’ah — jika tertinggal atau tertambah, solat tetap sah dan tidak perlu sujud sahwi (Mufti WP, Irsyad Hukum Siri 547).'],
    rujukan: [{ label: 'Mufti WP — Irsyad Hukum Siri 547 (takbir solat hari raya)', url: 'https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/4663-irsyad-al-fatwa-siri-ke-547-hukum-tertambah-takbir-dalam-solat-sunat-hari-raya' }]
  },
  {
    id: 'istisqa',
    nama: 'Solat Istisqa’',
    ar: 'صَلَاةُ الِاسْتِسْقَاءِ',
    emoji: '🌧️',
    c: ['#7dd3fc', '#0369a1'],
    ringkas: 'Solat memohon hujan ketika kemarau — dua rakaat seperti solat hari raya, diikuti khutbah dan istighfar.',
    hukum: 'Sunat muakkad; berjemaah di kawasan lapang',
    waktu: 'Ketika kemarau atau kekurangan air; afdal pada waktu solat hari raya.',
    rakaat: '2 rakaat (dengan takbir tambahan seperti solat hari raya menurut mazhab Syafie)',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ الِاسْتِسْقَاءِ رَكْعَتَيْنِ مَأْمُومًا لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-istisqā’i rak‘ataini ma’mūman lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat Istisqa’ dua rakaat sebagai makmum kerana Allah Taala.' }],
    langkah: [
      'Didahului dengan taubat, sedekah, puasa dan meninggalkan kezaliman (sebagaimana disarankan ulama).',
      'Keluar ke kawasan lapang dengan pakaian sederhana dan penuh rendah diri.',
      'Solat dua rakaat seperti solat hari raya (7 dan 5 takbir tambahan), bacaan dikuatkan.',
      'Imam berkhutbah dengan memperbanyakkan istighfar dan doa memohon hujan, lalu membalikkan selendangnya sambil menghadap kiblat.'
    ],
    dalil: [
      { teks: 'Nabi SAW keluar untuk istisqa’, berdoa sambil menghadap kiblat, membalikkan selendangnya dan solat dua rakaat dengan bacaan yang dikuatkan.', sumber: 'Riwayat al-Bukhari (no. 1012 & 1024), daripada ‘Abdullah bin Zaid r.a.', status: 'sahih' },
      { teks: 'Ibn ‘Abbas r.a.: Nabi SAW solat (istisqa’) dua rakaat sebagaimana baginda solat hari raya.', sumber: 'Riwayat al-Tirmizi (no. 558) dan Abu Dawud (no. 1165); kata al-Tirmizi: hasan sahih', status: 'hasan' }
    ],
    rujukan: [{ label: 'Mufti WP — al-Kafi #624 (solat sunat berjemaah)', url: 'http://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/832-al-kafi-624-hukum-menunaikan-solat-sunat-secara-berjamaah' }]
  },
  {
    id: 'wuduk',
    nama: 'Sunat Wuduk',
    ar: 'سُنَّةُ الْوُضُوءِ',
    emoji: '💧',
    c: ['#a5f3fc', '#0e7490'],
    ringkas: 'Dua rakaat selepas berwuduk dengan sempurna.',
    hukum: 'Sunat',
    waktu: 'Sejurus selepas berwuduk — boleh juga pada waktu yang dilarang kerana ia mempunyai sebab.',
    rakaat: '2 rakaat',
    niat: [{ ar: 'أُصَلِّي سُنَّةَ الْوُضُوءِ رَكْعَتَيْنِ لِلَّهِ تَعَالَىٰ', rumi: 'Uṣallī sunnatal-wuḍū’i rak‘ataini lillāhi ta‘ālā', ms: 'Sahaja aku solat sunat wuduk dua rakaat kerana Allah Taala.' }],
    langkah: ['Berwuduk dengan sempurna dan baca doa selepas wuduk.', 'Solat dua rakaat dengan khusyuk, tanpa melayan bisikan hati.', 'Salam.'],
    dalil: [
      { teks: '“Sesiapa yang berwuduk seperti wudukku ini, kemudian solat dua rakaat tanpa berbicara dengan dirinya (melayan fikiran), diampunkan dosanya yang telah lalu.”', sumber: 'Riwayat al-Bukhari (no. 159) dan Muslim (no. 226), daripada ‘Uthman r.a.', status: 'sahih' },
      { teks: 'Nabi SAW mendengar bunyi terompah Bilal di syurga; Bilal menjelaskan bahawa dia tidak bersuci melainkan dia solat selepasnya.', sumber: 'Riwayat al-Bukhari (no. 1149) dan Muslim (no. 2458), daripada Abu Hurairah r.a.', status: 'sahih' }
    ],
    rujukan: [{ label: 'Mufti WP — al-Kafi #1857 (solat bersebab pada waktu larangan)', url: 'https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/5122-al-kafi-1857-apakah-solat-sunat-yang-dibolehkan-pada-waktu-yang-diharamkan-untuk-solat' }]
  }
];

export const PANDUAN_UMUM: { tajuk: string; isi: string; sumber: string }[] = [
  {
    tajuk: 'Niat',
    isi: 'Niat tempatnya di dalam hati, disertakan ketika takbiratul ihram. Melafazkan niat sebelum takbir adalah sunat menurut mazhab Syafie bagi membantu hati. Tambah “ma’mūman” jika menjadi makmum dan “imāman” jika menjadi imam.',
    sumber: 'Mufti WP — Irsyad Hukum Siri 815; al-Kafi #945'
  },
  {
    tajuk: 'Waktu dilarang solat sunat mutlak',
    isi: 'Selepas solat Subuh hingga matahari naik segalah; ketika matahari tegak di atas kepala; dan selepas solat Asar hingga terbenam matahari. Solat yang mempunyai sebab terdahulu — seperti tahiyyatul masjid, sunat wuduk, solat gerhana dan qada — tidak dilarang.',
    sumber: 'Riwayat al-Bukhari (no. 581) dan Muslim (no. 831); Mufti WP — al-Kafi #1857, Irsyad Hukum Siri 164'
  },
  {
    tajuk: 'Solat sunat secara berjemaah',
    isi: 'Solat tarawih, witir dalam Ramadan, gerhana, istisqa’ dan hari raya disunatkan berjemaah. Solat sunat lain asalnya bersendirian, namun harus sesekali dilakukan berjemaah.',
    sumber: 'Mufti WP — al-Kafi #624 & #1327'
  }
];
