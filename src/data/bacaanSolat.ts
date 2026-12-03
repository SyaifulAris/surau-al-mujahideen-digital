import type { Bacaan } from '../types';

// Teks al-Fatihah: Tanzil "Quran Simple" (tanzil.net) melalui quran-api (fawazahmed0).
// Terjemahan al-Fatihah: Tafsir Pimpinan ar-Rahman (Abdullah Muhammad Basmeih), melalui quran-api.
// Audio al-Fatihah: Mishary Rashid Alafasy, EveryAyah.com.
// Bacaan lain: lafaz lazim dalam Mazhab Syafie di Malaysia. Transliterasi & terjemahan: draf kerja, MENUNGGU SEMAKAN.

const audioFatihah = (ayat: number) => `https://everyayah.com/data/Alafasy_128kbps/001${String(ayat).padStart(3, '0')}.mp3`;

export const NOTA_TRANSLITERASI =
  'Transliterasi Rumi hanyalah alat bantu. Pelajari sebutan yang betul (makhraj dan tajwid) daripada guru yang bertauliah.';

export const BACAAN_SOLAT: Bacaan[] = [
  {
    id: 'takbiratul-ihram',
    tajuk: 'Takbiratul Ihram',
    bila: 'Ketika memulakan solat, serentak dengan niat di dalam hati.',
    segmen: [{ ar: 'اللَّهُ أَكْبَرُ', rumi: 'Allāhu akbar', ms: 'Allah Maha Besar.' }],
    penerangan:
      'Takbir pembuka yang menjadikan perkara harus di luar solat (seperti bercakap dan makan) haram dilakukan. Ia rukun solat. Niat dihadirkan di dalam hati ketika menyebut takbir ini.',
    sumber: [{ label: 'Rukun solat — Al-Fiqh al-Manhaji (Mazhab Syafie)' }],
    videoQuery: 'takbiratul ihram'
  },
  {
    id: 'doa-iftitah',
    tajuk: 'Doa Iftitah',
    bila: 'Selepas takbiratul ihram pada rakaat pertama, sebelum al-Fatihah. Hukumnya sunat.',
    segmen: [
      {
        ar: 'اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
        rumi: 'Allāhu akbar kabīrā, wal-ḥamdu lillāhi kathīrā, wa subḥānallāhi bukratan wa aṣīlā',
        ms: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, dan Maha Suci Allah pada waktu pagi dan petang.'
      },
      {
        ar: 'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ',
        rumi: 'Wajjahtu wajhiya lilladhī faṭaras-samāwāti wal-arḍa ḥanīfan musliman wa mā ana minal-musyrikīn',
        ms: 'Aku hadapkan wajahku kepada Tuhan yang menciptakan langit dan bumi, dalam keadaan lurus dan berserah diri, dan aku bukanlah daripada golongan yang menyekutukan Allah.'
      },
      {
        ar: 'إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
        rumi: 'Inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi rabbil-‘ālamīn',
        ms: 'Sesungguhnya solatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan sekalian alam.'
      },
      {
        ar: 'لَا شَرِيكَ لَهُ، وَبِذَٰلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        rumi: 'Lā syarīka lah, wa bidhālika umirtu wa ana minal-muslimīn',
        ms: 'Tiada sekutu bagi-Nya. Dengan yang demikian aku diperintahkan, dan aku daripada golongan orang Islam.'
      }
    ],
    penerangan:
      'Doa pembukaan yang memuji Allah dan menyatakan penyerahan diri sepenuhnya. Lafaz pertama berasal daripada hadis riwayat Muslim (daripada Ibn Umar r.a.), dan lafaz "Wajjahtu wajhiya" daripada hadis riwayat Muslim (daripada Ali r.a.) dengan sedikit penyesuaian lafaz yang lazim di Malaysia.',
    sumber: [{ label: 'Sahih Muslim — Kitab Solat (doa istiftah)' }, { label: 'Al-Fiqh al-Manhaji — sunat-sunat solat' }],
    videoQuery: 'doa iftitah'
  },
  {
    id: 'al-fatihah',
    tajuk: 'Surah al-Fatihah',
    bila: 'Dibaca pada setiap rakaat. Rukun solat.',
    segmen: [
      { ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', rumi: 'Bismillāhir-raḥmānir-raḥīm', ms: 'Dengan nama Allah, Yang Maha Pemurah, lagi Maha Mengasihani.', audio: audioFatihah(1) },
      { ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', rumi: 'Al-ḥamdu lillāhi rabbil-‘ālamīn', ms: 'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam.', audio: audioFatihah(2) },
      { ar: 'الرَّحْمَٰنِ الرَّحِيمِ', rumi: 'Ar-raḥmānir-raḥīm', ms: 'Yang Maha Pemurah, lagi Maha Mengasihani.', audio: audioFatihah(3) },
      { ar: 'مَالِكِ يَوْمِ الدِّينِ', rumi: 'Māliki yawmid-dīn', ms: 'Yang Menguasai pemerintahan hari Pembalasan (hari Akhirat).', audio: audioFatihah(4) },
      { ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', rumi: 'Iyyāka na‘budu wa iyyāka nasta‘īn', ms: 'Engkaulah sahaja (Ya Allah) yang kami sembah, dan kepada Engkaulah sahaja kami memohon pertolongan.', audio: audioFatihah(5) },
      { ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', rumi: 'Ihdinaṣ-ṣirāṭal-mustaqīm', ms: 'Tunjukilah kami jalan yang lurus.', audio: audioFatihah(6) },
      {
        ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        rumi: 'Ṣirāṭal-ladhīna an‘amta ‘alaihim ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn',
        ms: 'Iaitu jalan orang-orang yang Engkau telah kurniakan nikmat kepada mereka, bukan (jalan) orang-orang yang Engkau telah murkai, dan bukan pula (jalan) orang-orang yang sesat.',
        audio: audioFatihah(7)
      }
    ],
    penerangan:
      'Ummul Kitab. Tujuh ayat yang mengandungi pujian kepada Allah, pengakuan pengabdian dan permohonan petunjuk. Dalam Mazhab Syafie, basmalah ialah ayat pertama al-Fatihah dan wajib dibaca. Selepas al-Fatihah disunatkan menyebut "Āmīn".',
    sumber: [
      { label: 'Teks: Tanzil Quran Simple', url: 'https://tanzil.net' },
      { label: 'Terjemahan: Tafsir Pimpinan ar-Rahman (Basmeih)' },
      { label: 'Audio: Mishary Rashid Alafasy — EveryAyah.com', url: 'https://everyayah.com' }
    ],
    videoQuery: 'al-fatihah dalam solat'
  },
  {
    id: 'rukuk',
    tajuk: 'Bacaan Rukuk',
    bila: 'Ketika rukuk dengan tomakninah. Sunat dibaca tiga kali.',
    segmen: [{ ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', rumi: 'Subḥāna rabbiyal-‘aẓīmi wa biḥamdih', ms: 'Maha Suci Tuhanku Yang Maha Agung, dan dengan memuji-Nya.' }],
    penerangan: 'Tasbih ketika rukuk mengagungkan Allah. Rukuk sendiri ialah rukun; membaca tasbih padanya adalah sunat.',
    sumber: [{ label: 'Sunan Abi Dawud — bab bacaan rukuk dan sujud' }],
    videoQuery: 'bacaan rukuk'
  },
  {
    id: 'iktidal',
    tajuk: 'Bacaan Iktidal',
    bila: 'Ketika bangkit daripada rukuk dan berdiri tegak.',
    segmen: [
      { ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', rumi: 'Sami‘allāhu liman ḥamidah', ms: 'Allah mendengar pujian orang yang memuji-Nya. (Dibaca ketika bangkit)' },
      {
        ar: 'رَبَّنَا لَكَ الْحَمْدُ، مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ، وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        rumi: 'Rabbanā lakal-ḥamd, mil’as-samāwāti wa mil’al-arḍi wa mil’a mā syi’ta min syai’in ba‘d',
        ms: 'Wahai Tuhan kami, bagi-Mu segala pujian, sepenuh langit, sepenuh bumi dan sepenuh apa sahaja yang Engkau kehendaki selepas itu.'
      }
    ],
    penerangan: 'Iktidal dengan tomakninah ialah rukun. Bacaan "Rabbana lakal hamd" ialah pujian kepada Allah setelah bangkit daripada rukuk.',
    sumber: [{ label: 'Sahih Muslim — bab apa yang dibaca ketika bangkit daripada rukuk' }],
    videoQuery: 'bacaan iktidal'
  },
  {
    id: 'sujud',
    tajuk: 'Bacaan Sujud',
    bila: 'Ketika sujud dengan tomakninah. Sunat dibaca tiga kali.',
    segmen: [{ ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ وَبِحَمْدِهِ', rumi: 'Subḥāna rabbiyal-a‘lā wa biḥamdih', ms: 'Maha Suci Tuhanku Yang Maha Tinggi, dan dengan memuji-Nya.' }],
    penerangan: 'Sujud ialah keadaan seorang hamba paling hampir dengan Tuhannya. Tujuh anggota sujud: dahi, dua tapak tangan, dua lutut dan hujung jari dua kaki.',
    sumber: [{ label: 'Sunan Abi Dawud — bab bacaan rukuk dan sujud' }, { label: 'Sahih Muslim — kedudukan paling hampir ketika sujud' }],
    videoQuery: 'bacaan sujud'
  },
  {
    id: 'duduk-dua-sujud',
    tajuk: 'Duduk antara Dua Sujud',
    bila: 'Ketika duduk antara sujud pertama dan kedua, dengan tomakninah.',
    segmen: [
      {
        ar: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        rumi: 'Rabbighfir lī, warḥamnī, wajburnī, warfa‘nī, warzuqnī, wahdinī, wa ‘āfinī, wa‘fu ‘annī',
        ms: 'Wahai Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah darjatku, kurniakanlah rezeki kepadaku, berilah aku petunjuk, sihatkanlah aku dan maafkanlah aku.'
      }
    ],
    penerangan: 'Lapan permohonan ringkas yang merangkumi kebaikan dunia dan akhirat. Lafaz ini himpunan daripada beberapa riwayat (antaranya al-Tirmidhi, Abu Dawud dan Ibn Majah) yang lazim diamalkan di Malaysia.',
    sumber: [{ label: 'Sunan al-Tirmidhi & Sunan Abi Dawud — doa antara dua sujud' }],
    videoQuery: 'doa duduk antara dua sujud'
  },
  {
    id: 'tahiyat-awal',
    tajuk: 'Tahiyat Awal',
    bila: 'Duduk selepas rakaat kedua bagi solat tiga atau empat rakaat. Hukumnya sunat ab‘adh.',
    segmen: [
      { ar: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ', rumi: 'At-taḥiyyātul-mubārakātuṣ-ṣalawātuṭ-ṭayyibātu lillāh', ms: 'Segala penghormatan, keberkatan, solat dan kebaikan adalah milik Allah.' },
      { ar: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', rumi: 'As-salāmu ‘alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh', ms: 'Sejahtera ke atasmu wahai Nabi, beserta rahmat Allah dan keberkatan-Nya.' },
      { ar: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ', rumi: 'As-salāmu ‘alainā wa ‘alā ‘ibādillāhiṣ-ṣāliḥīn', ms: 'Sejahtera ke atas kami dan ke atas hamba-hamba Allah yang soleh.' },
      { ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ', rumi: 'Asyhadu an lā ilāha illallāh, wa asyhadu anna Muḥammadar rasūlullāh', ms: 'Aku bersaksi bahawa tiada tuhan melainkan Allah, dan aku bersaksi bahawa Muhammad itu utusan Allah.' },
      { ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', rumi: 'Allāhumma ṣalli ‘alā Muḥammad', ms: 'Ya Allah, limpahkanlah selawat ke atas Muhammad.' }
    ],
    penerangan: 'Lafaz tasyahhud riwayat Ibn Abbas r.a. (Sahih Muslim) yang dipilih dalam Mazhab Syafie. Jika terlupa tahiyat awal, disunatkan sujud sahwi.',
    sumber: [{ label: 'Sahih Muslim — bab tasyahhud (riwayat Ibn Abbas r.a.)' }],
    videoQuery: 'tahiyat awal'
  },
  {
    id: 'tahiyat-akhir',
    tajuk: 'Tahiyat Akhir',
    bila: 'Duduk pada rakaat terakhir sebelum salam. Duduk, tasyahhud dan selawat padanya ialah rukun.',
    segmen: [
      { ar: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ', rumi: 'At-taḥiyyātul-mubārakātuṣ-ṣalawātuṭ-ṭayyibātu lillāh', ms: 'Segala penghormatan, keberkatan, solat dan kebaikan adalah milik Allah.' },
      { ar: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', rumi: 'As-salāmu ‘alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh', ms: 'Sejahtera ke atasmu wahai Nabi, beserta rahmat Allah dan keberkatan-Nya.' },
      { ar: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ', rumi: 'As-salāmu ‘alainā wa ‘alā ‘ibādillāhiṣ-ṣāliḥīn', ms: 'Sejahtera ke atas kami dan ke atas hamba-hamba Allah yang soleh.' },
      { ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ', rumi: 'Asyhadu an lā ilāha illallāh, wa asyhadu anna Muḥammadar rasūlullāh', ms: 'Aku bersaksi bahawa tiada tuhan melainkan Allah, dan aku bersaksi bahawa Muhammad itu utusan Allah.' }
    ],
    penerangan: 'Tasyahhud akhir diikuti selawat ke atas Nabi SAW (lihat bacaan Selawat). Selepas itu disunatkan berdoa sebelum memberi salam.',
    sumber: [{ label: 'Sahih Muslim — bab tasyahhud (riwayat Ibn Abbas r.a.)' }, { label: 'Al-Fiqh al-Manhaji — rukun solat' }],
    videoQuery: 'tahiyat akhir'
  },
  {
    id: 'selawat',
    tajuk: 'Selawat Ibrahimiyah',
    bila: 'Dalam tahiyat akhir selepas tasyahhud. Sekurang-kurangnya "Allāhumma ṣalli ‘alā Muḥammad" adalah rukun; selebihnya sunat.',
    segmen: [
      { ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', rumi: 'Allāhumma ṣalli ‘alā Muḥammad wa ‘alā āli Muḥammad', ms: 'Ya Allah, limpahkanlah selawat ke atas Muhammad dan keluarga Muhammad,' },
      { ar: 'كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ', rumi: 'Kamā ṣallaita ‘alā Ibrāhīm wa ‘alā āli Ibrāhīm', ms: 'sebagaimana Engkau telah melimpahkan selawat ke atas Ibrahim dan keluarga Ibrahim.' },
      { ar: 'وَبَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', rumi: 'Wa bārik ‘alā Muḥammad wa ‘alā āli Muḥammad', ms: 'Dan berkatilah Muhammad dan keluarga Muhammad,' },
      { ar: 'كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ', rumi: 'Kamā bārakta ‘alā Ibrāhīm wa ‘alā āli Ibrāhīm, fil-‘ālamīna innaka ḥamīdun majīd', ms: 'sebagaimana Engkau telah memberkati Ibrahim dan keluarga Ibrahim. Di seluruh alam, sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.' }
    ],
    penerangan: 'Selawat yang diajar sendiri oleh Rasulullah SAW apabila para sahabat bertanya cara berselawat. Penambahan lafaz "Sayyidina" diamalkan secara meluas di Malaysia sebagai adab, dan ia perkara yang dibenarkan menurut ramai ulama Syafie.',
    sumber: [{ label: 'Sahih Muslim — bab selawat ke atas Nabi SAW selepas tasyahhud' }],
    videoQuery: 'selawat dalam tahiyat akhir'
  },
  {
    id: 'qunut',
    tajuk: 'Doa Qunut (Subuh)',
    bila: 'Pada iktidal rakaat kedua solat Subuh. Sunat ab‘adh dalam Mazhab Syafie.',
    segmen: [
      { ar: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ', rumi: 'Allāhummahdinī fīman hadait', ms: 'Ya Allah, berilah aku petunjuk bersama orang yang Engkau beri petunjuk,' },
      { ar: 'وَعَافِنِي فِيمَنْ عَافَيْتَ', rumi: 'Wa ‘āfinī fīman ‘āfait', ms: 'kurniakanlah aku kesejahteraan bersama orang yang Engkau kurniakan kesejahteraan,' },
      { ar: 'وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ', rumi: 'Wa tawallanī fīman tawallait', ms: 'peliharalah aku bersama orang yang Engkau pelihara,' },
      { ar: 'وَبَارِكْ لِي فِيمَا أَعْطَيْتَ', rumi: 'Wa bārik lī fīmā a‘ṭait', ms: 'berkatilah bagiku apa yang Engkau kurniakan,' },
      { ar: 'وَقِنِي شَرَّ مَا قَضَيْتَ', rumi: 'Wa qinī syarra mā qaḍait', ms: 'dan peliharalah aku daripada keburukan apa yang Engkau tetapkan.' },
      { ar: 'فَإِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ', rumi: 'Fa innaka taqḍī wa lā yuqḍā ‘alaik', ms: 'Sesungguhnya Engkaulah yang menetapkan dan tiada siapa yang dapat menetapkan ke atas-Mu.' },
      { ar: 'وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ', rumi: 'Wa innahu lā yadhillu man wālait, wa lā ya‘izzu man ‘ādait', ms: 'Sesungguhnya tidak akan hina orang yang Engkau lindungi, dan tidak akan mulia orang yang Engkau musuhi.' },
      { ar: 'تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ', rumi: 'Tabārakta rabbanā wa ta‘ālait', ms: 'Maha Berkat Engkau wahai Tuhan kami dan Maha Tinggi Engkau.' }
    ],
    penerangan:
      'Doa yang diajar Rasulullah SAW kepada al-Hasan bin Ali r.a. Imam disunatkan membaca dengan lafaz jamak (contoh: "ihdinā"). Lafaz tambahan yang biasa dibaca di Malaysia (seperti "fa lakal-ḥamdu…") berasal daripada amalan ulama dan diharuskan. Jika terlupa qunut, disunatkan sujud sahwi.',
    sumber: [{ label: 'Sunan Abi Dawud, Sunan al-Tirmidhi, Sunan al-Nasa’i — doa qunut' }, { label: 'Pejabat Mufti Wilayah Persekutuan — Irsyad Hukum', url: 'https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum' }],
    videoQuery: 'doa qunut subuh',
    nota: 'Qunut Subuh ialah pandangan muktamad Mazhab Syafie. Sebahagian mazhab lain tidak mengamalkannya — ini khilaf yang muktabar, bukan kesalahan.'
  },
  {
    id: 'salam',
    tajuk: 'Salam',
    bila: 'Mengakhiri solat. Salam pertama (ke kanan) ialah rukun; salam kedua (ke kiri) sunat.',
    segmen: [{ ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', rumi: 'As-salāmu ‘alaikum wa raḥmatullāh', ms: 'Sejahtera ke atas kamu dan rahmat Allah.' }],
    penerangan: 'Salam menamatkan solat. Disunatkan berpaling ke kanan sehingga pipi kanan kelihatan dari belakang, kemudian ke kiri.',
    sumber: [{ label: 'Al-Fiqh al-Manhaji — rukun dan sunat solat' }],
    videoQuery: 'cara memberi salam dalam solat'
  }
];
