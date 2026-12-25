// ═══════════════ BACAAN TAHLIL ═══════════════
// Susunan mengikut amalan lazim tahlil di Nusantara (rujukan: susunan Kitab Majmu‘ Syarif & tahlil ringkas, NU Online).
// Ayat al-Quran: Rasm Uthmani Quran.com + terjemahan Basmeih (ilmu-ayat.json).
// Zikir & doa bukan al-Quran: lafaz lazim; ejaan Arab dibetulkan. Susunan boleh berbeza mengikut imam/tempat.
// Pandangan Pejabat Mufti WP (al-Kafi #1288): tahlil gabungan bacaan al-Quran, zikir, selawat & doa — semuanya disyariatkan;
// perkara khilafiah yang tidak wajar dipertikaikan secara meluas. MENUNGGU SEMAKAN IMAM SURAU.
import AY from './ilmu-ayat.json';

export type KunciAyat = keyof typeof AY;
export type Ayat = { n: number; ar: string; ms: string; sebahagian?: boolean };

export interface LangkahTahlil {
  id: string;
  tajuk: string;
  /** Bacaan al-Quran (diambil terus daripada ilmu-ayat.json) */
  ayat?: { kunci: KunciAyat; rujukan: string; basmalah?: boolean }[];
  /** Zikir / doa bukan al-Quran */
  teks?: { ar: string; rumi?: string; ms: string }[];
  /** Arahan tanpa teks Arab */
  arahan?: string;
  ulang?: number;
  ulangNota?: string;
  nota?: string;
  sumber: string;
}

export const ayatDari = (k: KunciAyat): Ayat[] => AY[k] as Ayat[];

const TAHLIL_TAKBIR = {
  ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
  rumi: 'Lā ilāha illallāhu wallāhu akbar',
  ms: 'Tiada tuhan melainkan Allah, dan Allah Maha Besar.'
};

export const TAHLIL: LangkahTahlil[] = [
  {
    id: 'mukadimah',
    tajuk: 'Mukadimah: hadiah al-Fatihah',
    arahan:
      'Imam memulakan majlis dengan meniatkan pahala bacaan sebagai hadiah — kepada Rasulullah SAW, keluarga dan sahabat baginda, para nabi, ulama dan orang soleh, seluruh kaum Muslimin yang telah meninggal dunia, dan khususnya arwah yang dihajatkan (sebut nama) — lalu menjemput jemaah membaca al-Fatihah.',
    sumber: 'Amalan lazim majlis tahlil'
  },
  { id: 'fatihah-1', tajuk: 'Surah al-Fatihah', ayat: [{ kunci: 'fatihah', rujukan: 'al-Fatihah 1:1–7' }], sumber: 'Al-Quran' },
  {
    id: 'ikhlas',
    tajuk: 'Surah al-Ikhlas',
    ayat: [{ kunci: 'ikhlas', rujukan: 'al-Ikhlas 112:1–4', basmalah: true }],
    ulang: 3,
    nota: 'Membaca al-Ikhlas menyamai sepertiga al-Quran — riwayat al-Bukhari (no. 5013).',
    sumber: 'Al-Quran'
  },
  { id: 'tt-1', tajuk: 'Tahlil & takbir', teks: [TAHLIL_TAKBIR], sumber: 'Zikir lazim tahlil' },
  { id: 'falaq', tajuk: 'Surah al-Falaq', ayat: [{ kunci: 'falaq', rujukan: 'al-Falaq 113:1–5', basmalah: true }], sumber: 'Al-Quran' },
  { id: 'tt-2', tajuk: 'Tahlil & takbir', teks: [TAHLIL_TAKBIR], sumber: 'Zikir lazim tahlil' },
  { id: 'nas', tajuk: 'Surah an-Nas', ayat: [{ kunci: 'nas', rujukan: 'an-Nas 114:1–6', basmalah: true }], sumber: 'Al-Quran' },
  { id: 'tt-3', tajuk: 'Tahlil & takbir', teks: [TAHLIL_TAKBIR], sumber: 'Zikir lazim tahlil' },
  { id: 'fatihah-2', tajuk: 'Surah al-Fatihah', ayat: [{ kunci: 'fatihah', rujukan: 'al-Fatihah 1:1–7' }], sumber: 'Al-Quran' },
  {
    id: 'baqarah-1-5',
    tajuk: 'Permulaan surah al-Baqarah',
    ayat: [{ kunci: 'baqarah1_5', rujukan: 'al-Baqarah 2:1–5', basmalah: true }],
    sumber: 'Al-Quran'
  },
  { id: 'baqarah-163', tajuk: 'Al-Baqarah ayat 163', ayat: [{ kunci: 'baqarah163', rujukan: 'al-Baqarah 2:163' }], sumber: 'Al-Quran' },
  {
    id: 'kursi',
    tajuk: 'Ayat al-Kursi',
    ayat: [{ kunci: 'kursi', rujukan: 'al-Baqarah 2:255' }],
    nota: 'Ayat yang paling agung dalam al-Quran — riwayat Muslim (no. 810).',
    sumber: 'Al-Quran'
  },
  {
    id: 'baqarah-284-286',
    tajuk: 'Penutup surah al-Baqarah',
    ayat: [{ kunci: 'baqarah284_286', rujukan: 'al-Baqarah 2:284–286' }],
    nota: 'Dua ayat terakhir al-Baqarah mencukupi bagi sesiapa yang membacanya pada waktu malam — riwayat al-Bukhari (no. 5009) dan Muslim (no. 807).',
    sumber: 'Al-Quran'
  },
  {
    id: 'irhamna',
    tajuk: 'Memohon rahmat',
    teks: [{ ar: 'ارْحَمْنَا يَا أَرْحَمَ الرَّاحِمِينَ', rumi: 'Irḥamnā yā arḥamar-rāḥimīn', ms: 'Kasihanilah kami, wahai Tuhan Yang Paling Penyayang di antara para penyayang.' }],
    ulang: 7,
    ulangNota: '3 atau 7 kali mengikut amalan setempat',
    sumber: 'Zikir lazim tahlil'
  },
  { id: 'hud-73', tajuk: 'Surah Hud ayat 73 (sebahagian)', ayat: [{ kunci: 'hud73', rujukan: 'Hud 11:73' }], sumber: 'Al-Quran' },
  { id: 'ahzab-33', tajuk: 'Surah al-Ahzab ayat 33 (sebahagian)', ayat: [{ kunci: 'ahzab33', rujukan: 'al-Ahzab 33:33' }], sumber: 'Al-Quran' },
  { id: 'ahzab-56', tajuk: 'Surah al-Ahzab ayat 56', ayat: [{ kunci: 'ahzab56', rujukan: 'al-Ahzab 33:56' }], sumber: 'Al-Quran' },
  {
    id: 'selawat',
    tajuk: 'Selawat',
    teks: [
      {
        ar: 'اللَّهُمَّ صَلِّ أَفْضَلَ صَلَاةٍ عَلَىٰ أَسْعَدِ مَخْلُوقَاتِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ، عَدَدَ مَعْلُومَاتِكَ وَمِدَادَ كَلِمَاتِكَ، كُلَّمَا ذَكَرَكَ الذَّاكِرُونَ، وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُونَ',
        rumi: 'Allāhumma ṣalli afḍala ṣalātin ‘alā as‘adi makhlūqātika sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī wa sallim, ‘adada ma‘lūmātika wa midāda kalimātik, kullamā dhakarakadh-dhākirūn, wa ghafala ‘an dhikrikal-ghāfilūn',
        ms: 'Ya Allah, limpahkanlah selawat yang paling utama ke atas makhluk-Mu yang paling bahagia, penghulu kami Nabi Muhammad, serta keluarga dan sahabat baginda, dan kurniakanlah kesejahteraan — sebanyak bilangan yang Engkau ketahui dan sebanyak tinta kalimah-kalimah-Mu, setiap kali orang yang ingat menyebut-Mu dan setiap kali orang yang lalai lupa mengingati-Mu.'
      }
    ],
    ulang: 3,
    sumber: 'Selawat lazim tahlil (Kitab Majmu‘ Syarif); perintah berselawat: al-Ahzab 33:56'
  },
  {
    id: 'hasbunallah',
    tajuk: 'Hasbunallāh & ni‘mal-maulā',
    ayat: [
      { kunci: 'hasbunallah', rujukan: 'Ali ‘Imran 3:173' },
      { kunci: 'nimal_maula', rujukan: 'al-Anfal 8:40' }
    ],
    sumber: 'Al-Quran'
  },
  {
    id: 'hauqalah',
    tajuk: 'Hauqalah',
    teks: [{ ar: 'وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ', rumi: 'Wa lā ḥaula wa lā quwwata illā billāhil-‘aliyyil-‘aẓīm', ms: 'Tiada daya dan tiada kekuatan melainkan dengan (pertolongan) Allah Yang Maha Tinggi lagi Maha Agung.' }],
    nota: 'Hauqalah ialah salah satu perbendaharaan syurga — riwayat al-Bukhari (no. 4205) dan Muslim (no. 2704).',
    sumber: 'Zikir daripada hadis sahih'
  },
  {
    id: 'istighfar',
    tajuk: 'Istighfar',
    teks: [{ ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ', rumi: 'Astaghfirullāhal-‘aẓīm', ms: 'Aku memohon ampun kepada Allah Yang Maha Agung.' }],
    ulang: 3,
    sumber: 'Zikir lazim tahlil'
  },
  {
    id: 'afdhal-zikir',
    tajuk: 'Kalimah tauhid (tahlil)',
    teks: [
      { ar: 'أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ', rumi: 'Afḍaludh-dhikri fa‘lam annahū', ms: 'Sebaik-baik zikir — maka ketahuilah — ialah:' },
      { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', rumi: 'Lā ilāha illallāh', ms: 'Tiada tuhan melainkan Allah.' }
    ],
    ulang: 100,
    ulangNota: 'Lazimnya 33, 100 atau lebih — ikut imam',
    nota: '“Sebaik-baik zikir ialah lā ilāha illallāh.” — riwayat al-Tirmizi (no. 3383), hasan.',
    sumber: 'Hadis riwayat al-Tirmizi (no. 3383); bilangan mengikut amalan lazim'
  },
  {
    id: 'syahadah',
    tajuk: 'Dua kalimah syahadah',
    teks: [{ ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', rumi: 'Lā ilāha illallāhu Muḥammadur-rasūlullāh ṣallallāhu ‘alaihi wa sallam', ms: 'Tiada tuhan melainkan Allah, Muhammad pesuruh Allah — selawat dan salam ke atas baginda.' }],
    sumber: 'Zikir lazim tahlil'
  },
  {
    id: 'selawat-ringkas',
    tajuk: 'Selawat ringkas',
    teks: [{ ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ، اللَّهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ', rumi: 'Allāhumma ṣalli ‘alā sayyidinā Muḥammad, Allāhumma ṣalli ‘alaihi wa sallim', ms: 'Ya Allah, limpahkanlah selawat ke atas penghulu kami Nabi Muhammad. Ya Allah, limpahkanlah selawat dan salam ke atas baginda.' }],
    ulang: 2,
    sumber: 'Selawat lazim tahlil'
  },
  {
    id: 'tasbih',
    tajuk: 'Tasbih',
    teks: [{ ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', rumi: 'Subḥānallāhi wa biḥamdih, subḥānallāhil-‘aẓīm', ms: 'Maha Suci Allah dan dengan memuji-Nya, Maha Suci Allah Yang Maha Agung.' }],
    ulang: 3,
    ulangNota: 'Bilangan mengikut imam',
    nota: 'Dua kalimah yang ringan di lidah, berat di timbangan dan dikasihi Allah — riwayat al-Bukhari (no. 6406) dan Muslim (no. 2694).',
    sumber: 'Zikir daripada hadis sahih'
  },
  {
    id: 'fatihah-3',
    tajuk: 'Surah al-Fatihah (dihadiahkan)',
    ayat: [{ kunci: 'fatihah', rujukan: 'al-Fatihah 1:1–7' }],
    nota: 'Dibaca sebagai penutup bacaan sebelum doa tahlil.',
    sumber: 'Al-Quran'
  },
  {
    id: 'doa',
    tajuk: 'Doa tahlil',
    teks: [
      {
        ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ، بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، حَمْدَ الشَّاكِرِينَ، حَمْدَ النَّاعِمِينَ، حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ',
        ms: 'Aku berlindung kepada Allah daripada syaitan yang direjam. Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan sekalian alam — pujian orang yang bersyukur dan orang yang dikurniakan nikmat; pujian yang menyamai nikmat-nikmat-Nya dan menampung tambahan kurnia-Nya. Wahai Tuhan kami, bagi-Mu segala puji sebagaimana yang layak bagi keagungan wajah-Mu dan kebesaran kekuasaan-Mu.'
      },
      {
        ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِ سَيِّدِنَا مُحَمَّدٍ',
        ms: 'Ya Allah, limpahkanlah selawat ke atas penghulu kami Nabi Muhammad dan keluarga penghulu kami Nabi Muhammad.'
      },
      {
        ar: 'اللَّهُمَّ اجْعَلْ وَأَوْصِلْ وَتَقَبَّلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيمِ، وَمَا هَلَّلْنَا، وَمَا سَبَّحْنَا، وَمَا اسْتَغْفَرْنَا، وَمَا صَلَّيْنَا عَلَىٰ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، هَدِيَّةً مِنَّا وَاصِلَةً، وَرَحْمَةً نَازِلَةً، وَبَرَكَةً شَامِلَةً، إِلَىٰ حَضْرَةِ حَبِيبِنَا وَشَفِيعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَإِلَىٰ حَضَرَاتِ جَمِيعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ، وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ، وَالصَّحَابَةِ وَالتَّابِعِينَ، وَالْعُلَمَاءِ الْعَامِلِينَ، وَالْمُصَنِّفِينَ الْمُخْلِصِينَ، وَجَمِيعِ الْمُجَاهِدِينَ فِي سَبِيلِ اللَّهِ رَبِّ الْعَالَمِينَ، وَالْمَلَائِكَةِ الْمُقَرَّبِينَ',
        ms: 'Ya Allah, jadikanlah, sampaikanlah dan terimalah pahala bacaan al-Quran al-Azim yang telah kami baca, tahlil, tasbih, istighfar dan selawat kami ke atas penghulu kami Nabi Muhammad SAW sebagai hadiah daripada kami yang sampai, rahmat yang turun dan keberkatan yang meliputi — kepada kekasih kami, pemberi syafaat kami dan penyejuk mata kami, penghulu dan junjungan kami Nabi Muhammad SAW; dan kepada seluruh saudara baginda daripada kalangan para nabi dan rasul, para wali, syuhada dan orang soleh, para sahabat dan tabi‘in, ulama yang beramal, para pengarang yang ikhlas, seluruh mujahid di jalan Allah Tuhan sekalian alam, dan para malaikat yang hampir kepada-Mu.'
      },
      {
        ar: 'وَنَخُصُّ خُصُوصًا إِلَىٰ رُوحِ (…)، وَأَهْلِ هَٰذَا الْبَيْتِ وَأَقْرِبَائِهِمْ',
        ms: 'Dan khususnya kepada roh (sebut nama arwah), ahli keluarga rumah ini dan kaum kerabat mereka.'
      },
      {
        ar: 'اللَّهُمَّ أَنْزِلْ فِي قَبْرِهِ الرَّحْمَةَ وَالضِّيَاءَ وَالنُّورَ، وَالْبَهْجَةَ وَالرَّوْحَ وَالرَّيْحَانَ وَالسُّرُورَ، مِنْ يَوْمِنَا هَٰذَا إِلَىٰ يَوْمِ الْبَعْثِ وَالنُّشُورِ، إِنَّكَ مَلِكٌ رَبٌّ غَفُورٌ',
        ms: 'Ya Allah, turunkanlah ke dalam kuburnya rahmat, sinar dan cahaya, kegembiraan, ketenangan, keharuman dan kebahagiaan, dari hari ini hingga hari kebangkitan. Sesungguhnya Engkau Raja, Tuhan Yang Maha Pengampun.'
      },
      {
        ar: 'اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، اللَّهُمَّ اغْفِرْ لَهُنَّ وَارْحَمْهُنَّ وَعَافِهِنَّ وَاعْفُ عَنْهُنَّ، اللَّهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَىٰ أَهْلِ الْقُبُورِ مِنْ أَهْلِ لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ',
        ms: 'Ya Allah, ampunilah mereka (lelaki), rahmatilah, sejahterakanlah dan maafkanlah mereka. Ya Allah, ampunilah mereka (perempuan), rahmatilah, sejahterakanlah dan maafkanlah mereka. Ya Allah, turunkanlah rahmat dan keampunan ke atas ahli kubur daripada kalangan ahli lā ilāha illallāh Muḥammadur-rasūlullāh.'
      },
      {
        ar: 'اللَّهُمَّ اجْعَلْ قُبُورَهُمْ وَقُبُورَهُنَّ رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قُبُورَهُمْ وَقُبُورَهُنَّ حُفْرَةً مِنْ حُفَرِ النِّيرَانِ',
        ms: 'Ya Allah, jadikanlah kubur mereka (lelaki dan perempuan) taman daripada taman-taman syurga, dan janganlah Engkau jadikan kubur mereka lubang daripada lubang-lubang neraka.'
      },
      {
        ar: 'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَلِوَالِدِينَا وَارْحَمْهُمْ كَمَا رَبَّوْنَا صِغَارًا، وَلِجَمِيعِ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ، مِنْ مَشَارِقِ الْأَرْضِ إِلَىٰ مَغَارِبِهَا، بَرِّهَا وَبَحْرِهَا، خُصُوصًا إِلَىٰ آبَائِنَا وَأُمَّهَاتِنَا، وَأَجْدَادِنَا وَجَدَّاتِنَا، وَأَسَاتِذَتِنَا وَمُعَلِّمِينَا، وَلِمَنْ أَحْسَنَ إِلَيْنَا، وَلِأَصْحَابِ الْحُقُوقِ عَلَيْنَا',
        ms: 'Wahai Tuhan kami, ampunilah dosa-dosa kami dan ibu bapa kami, dan rahmatilah mereka sebagaimana mereka memelihara kami semasa kecil; juga seluruh Muslimin dan Muslimat, Mukminin dan Mukminat, yang masih hidup dan yang telah meninggal dunia, dari timur hingga ke barat, di darat dan di laut — khususnya bapa-bapa dan ibu-ibu kami, datuk dan nenek kami, guru-guru kami, sesiapa yang telah berbuat baik kepada kami, dan mereka yang mempunyai hak ke atas kami.'
      }
    ],
    ayat: [
      { kunci: 'sapu_jagat', rujukan: 'al-Baqarah 2:201' },
      { kunci: 'saffat180_182', rujukan: 'as-Saffat 37:180–182' }
    ],
    nota: 'Imam boleh meringkaskan, menambah atau berdoa dalam bahasa Melayu. Doa ditutup dengan ayat “Rabbanā ātinā…” dan as-Saffat 180–182.',
    sumber: 'Doa arwah lazim majlis tahlil (susunan tahlil ringkas, NU Online) — ejaan Arab dibetulkan; susunan ulama, bukan lafaz hadis'
  }
];

export const NOTA_TAHLIL =
  'Tahlil ialah himpunan bacaan al-Quran, zikir, selawat dan doa yang diamalkan di Malaysia. Susunan dan bilangan ulangan boleh berbeza mengikut imam dan tempat. Untuk jenazah perempuan, dhamir “hu” dalam doa ditukar kepada “hā”.';
