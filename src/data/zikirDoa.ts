import type { ZikirDoa } from '../types';

// Ayat al-Quran: teks Tanzil "Quran Simple"; terjemahan Tafsir Pimpinan ar-Rahman (Basmeih) — melalui quran-api.
// Zikir/doa daripada hadis: lafaz lazim; sumber dinyatakan. Transliterasi & terjemahan hadis: draf kerja, MENUNGGU SEMAKAN.

export const KATEGORI_ZIKIR = [
  'Zikir selepas solat',
  'Zikir pagi',
  'Zikir petang',
  'Istighfar',
  'Selawat',
  'Tasbih',
  'Tahmid',
  'Takbir',
  'Tahlil',
  'Doa sebelum tidur',
  'Doa bangun tidur',
  'Doa sebelum makan',
  'Doa selepas makan',
  'Doa masuk & keluar masjid',
  'Doa untuk ibu bapa',
  'Doa ketika kesukaran',
  'Doa harian kanak-kanak'
] as const;

const asbahna = {
  ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
  rumi: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahu lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr. Rabbi as’aluka khaira mā fī hādhal-yaumi wa khaira mā ba‘dah, wa a‘ūdhu bika min syarri mā fī hādhal-yaumi wa syarri mā ba‘dah. Rabbi a‘ūdhu bika minal-kasali wa sū’il-kibar. Rabbi a‘ūdhu bika min ‘adhābin fin-nāri wa ‘adhābin fil-qabr.',
  ms: 'Kami berada pada waktu pagi dan kerajaan ini milik Allah, segala puji bagi Allah. Tiada tuhan melainkan Allah, Yang Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan pujian, dan Dia Maha Berkuasa atas segala sesuatu. Wahai Tuhanku, aku memohon kebaikan hari ini dan kebaikan selepasnya, dan aku berlindung kepada-Mu daripada keburukan hari ini dan keburukan selepasnya. Wahai Tuhanku, aku berlindung kepada-Mu daripada kemalasan dan keburukan usia tua. Wahai Tuhanku, aku berlindung kepada-Mu daripada azab neraka dan azab kubur.'
};

const bismillahLaYadhurru = {
  ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
  rumi: 'Bismillāhil-ladhī lā yaḍurru ma‘asmihī syai’un fil-arḍi wa lā fis-samā’, wa huwas-samī‘ul-‘alīm',
  ms: 'Dengan nama Allah yang tidak memudaratkan sesuatu pun di bumi dan di langit bersama nama-Nya, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.',
  bilangan: '3 kali (pagi dan petang)',
  sumber: 'Riwayat Abu Dawud (no. 5088) dan al-Tirmidhi (no. 3388); kata al-Tirmidhi: hasan sahih'
};

const tigaQul = {
  ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
  rumi: 'Surah al-Ikhlas, al-Falaq dan an-Nas (dibaca dengan basmalah).',
  ms: 'Al-Ikhlas: Katakanlah (wahai Muhammad): "(Tuhanku) ialah Allah Yang Maha Esa; Allah yang menjadi tumpuan sekalian makhluk untuk memohon sebarang hajat; Ia tiada beranak, dan Ia pula tidak diperanakkan; dan tidak ada sesiapapun yang serupa denganNya." Al-Falaq: Katakanlah: "Aku berlindung kepada (Allah) Tuhan yang menciptakan sekalian makhluk, dari bencana makhluk-makhluk yang Ia ciptakan…" An-Nas: Katakanlah: "Aku berlindung kepada (Allah) Pemulihara sekalian manusia…"',
  bilangan: '3 kali (pagi dan petang)',
  sumber: 'Al-Quran, surah 112–114. Anjuran membaca pagi dan petang: riwayat Abu Dawud (no. 5082) dan al-Tirmidhi (no. 3575)'
};

export const ZIKIR_DOA: ZikirDoa[] = [
  // ——— Zikir selepas solat ———
  { id: 'sel-istighfar', kategori: 'Zikir selepas solat', tajuk: 'Istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ', rumi: 'Astaghfirullāh', ms: 'Aku memohon ampun kepada Allah.', bilangan: '3 kali', sumber: 'Riwayat Muslim (no. 591), daripada Thauban r.a.' },
  {
    id: 'sel-antas-salam',
    kategori: 'Zikir selepas solat',
    tajuk: 'Allāhumma Antas-Salām',
    ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    rumi: 'Allāhumma antas-salām wa minkas-salām, tabārakta yā dhal-jalāli wal-ikrām',
    ms: 'Ya Allah, Engkaulah as-Salām (Maha Sejahtera) dan daripada-Mu kesejahteraan. Maha Berkat Engkau, wahai Tuhan yang memiliki kebesaran dan kemuliaan.',
    bilangan: '1 kali',
    sumber: 'Riwayat Muslim (no. 591)'
  },
  {
    id: 'sel-tasbih-33',
    kategori: 'Zikir selepas solat',
    tajuk: 'Tasbih, Tahmid, Takbir dan Tahlil',
    ar: 'سُبْحَانَ اللَّهِ (٣٣) ۝ الْحَمْدُ لِلَّهِ (٣٣) ۝ اللَّهُ أَكْبَرُ (٣٣) ۝ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    rumi: 'Subḥānallāh (33) · Al-ḥamdu lillāh (33) · Allāhu akbar (33) · Lā ilāha illallāhu waḥdahu lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr',
    ms: 'Maha Suci Allah (33) · Segala puji bagi Allah (33) · Allah Maha Besar (33) · Tiada tuhan melainkan Allah, Yang Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan pujian, dan Dia Maha Berkuasa atas segala sesuatu.',
    bilangan: '33 + 33 + 33, digenapkan 100 dengan tahlil',
    sumber: 'Riwayat Muslim (no. 597), daripada Abu Hurairah r.a.'
  },
  {
    id: 'sel-kursi',
    kategori: 'Zikir selepas solat',
    tajuk: 'Ayat al-Kursi',
    ar: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    rumi: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm…',
    ms: 'Allah, tiada Tuhan (yang berhak disembah) melainkan Dia, Yang Tetap hidup, Yang Kekal selama-lamanya mentadbirkan (sekalian makhlukNya). Yang tidak mengantuk usahkan tidur. Yang memiliki segala yang ada di langit dan yang ada di bumi. Tiada sesiapa yang dapat memberi syafaat (pertolongan) di sisiNya melainkan dengan izinNya. Yang mengetahui apa yang ada di hadapan mereka dan apa yang ada di belakang mereka, sedang mereka tidak mengetahui sesuatu pun dari (kandungan) ilmu Allah melainkan apa yang Allah kehendaki (memberitahu kepadanya). Luasnya Kursi Allah (ilmuNya dan kekuasaanNya) meliputi langit dan bumi; dan tiadalah menjadi keberatan kepada Allah menjaga serta memelihara keduanya. Dan Dia lah Yang Maha Tinggi (darjat kemuliaanNya), lagi Maha Besar (kekuasaanNya).',
    bilangan: '1 kali',
    sumber: 'Al-Quran, al-Baqarah 2:255. Anjuran membacanya selepas solat: riwayat al-Nasa’i dalam al-Sunan al-Kubra'
  },
  // ——— Pagi & petang ———
  { id: 'pagi-asbahna', kategori: 'Zikir pagi', tajuk: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh', ...asbahna, bilangan: '1 kali', sumber: 'Riwayat Muslim (no. 2723), daripada Abdullah bin Mas‘ud r.a.' },
  { id: 'pagi-bismillah', kategori: 'Zikir pagi', tajuk: 'Bismillāhil-ladhī lā yaḍurru', ...bismillahLaYadhurru },
  { id: 'pagi-3qul', kategori: 'Zikir pagi', tajuk: 'Tiga Qul', ...tigaQul },
  {
    id: 'petang-amsaina',
    kategori: 'Zikir petang',
    tajuk: 'Amsainā wa amsal-mulku lillāh',
    ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    rumi: 'Amsainā wa amsal-mulku lillāh, wal-ḥamdu lillāh… Rabbi as’aluka khaira mā fī hādhihil-lailati wa khaira mā ba‘dahā…',
    ms: 'Kami berada pada waktu petang dan kerajaan ini milik Allah, segala puji bagi Allah… Wahai Tuhanku, aku memohon kebaikan malam ini dan kebaikan selepasnya, dan aku berlindung kepada-Mu daripada keburukan malam ini dan keburukan selepasnya. Wahai Tuhanku, aku berlindung kepada-Mu daripada kemalasan dan keburukan usia tua, dan daripada azab neraka dan azab kubur.',
    bilangan: '1 kali',
    sumber: 'Riwayat Muslim (no. 2723), daripada Abdullah bin Mas‘ud r.a.'
  },
  { id: 'petang-bismillah', kategori: 'Zikir petang', tajuk: 'Bismillāhil-ladhī lā yaḍurru', ...bismillahLaYadhurru },
  { id: 'petang-3qul', kategori: 'Zikir petang', tajuk: 'Tiga Qul', ...tigaQul },
  // ——— Istighfar ———
  {
    id: 'istighfar-taubat',
    kategori: 'Istighfar',
    tajuk: 'Astaghfirullāh wa atūbu ilaih',
    ar: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    rumi: 'Astaghfirullāha wa atūbu ilaih',
    ms: 'Aku memohon ampun kepada Allah dan aku bertaubat kepada-Nya.',
    bilangan: 'Sebanyak mungkin; Nabi SAW beristighfar lebih 70 kali sehari',
    sumber: 'Riwayat al-Bukhari (no. 6307), daripada Abu Hurairah r.a.'
  },
  {
    id: 'sayyidul-istighfar',
    kategori: 'Istighfar',
    tajuk: 'Sayyidul Istighfar',
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    rumi: 'Allāhumma anta rabbī lā ilāha illā ant, khalaqtanī wa ana ‘abduk, wa ana ‘alā ‘ahdika wa wa‘dika mastaṭa‘t, a‘ūdhu bika min syarri mā ṣana‘t, abū’u laka bi ni‘matika ‘alayya, wa abū’u laka bi dhanbī faghfir lī, fa innahu lā yaghfirudh-dhunūba illā ant',
    ms: 'Ya Allah, Engkaulah Tuhanku, tiada tuhan melainkan Engkau. Engkau menciptakan aku dan aku hamba-Mu. Aku berpegang pada janji-Mu semampuku. Aku berlindung kepada-Mu daripada keburukan perbuatanku. Aku mengakui nikmat-Mu ke atasku dan aku mengakui dosaku, maka ampunilah aku, kerana tiada yang mengampunkan dosa melainkan Engkau.',
    bilangan: 'Pagi dan petang',
    sumber: 'Riwayat al-Bukhari (no. 6306), daripada Syaddad bin Aus r.a.'
  },
  // ——— Selawat ———
  {
    id: 'selawat-ibrahimiyah',
    kategori: 'Selawat',
    tajuk: 'Selawat Ibrahimiyah',
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    rumi: 'Allāhumma ṣalli ‘alā Muḥammad wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīm wa ‘alā āli Ibrāhīm, innaka ḥamīdun majīd. Allāhumma bārik ‘alā Muḥammad wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīm wa ‘alā āli Ibrāhīm, innaka ḥamīdun majīd',
    ms: 'Ya Allah, limpahkanlah selawat ke atas Muhammad dan keluarga Muhammad sebagaimana Engkau limpahkan ke atas Ibrahim dan keluarga Ibrahim; sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, berkatilah Muhammad dan keluarga Muhammad sebagaimana Engkau berkati Ibrahim dan keluarga Ibrahim; sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.',
    bilangan: 'Sebanyak mungkin, terutama hari Jumaat',
    sumber: 'Riwayat al-Bukhari (no. 3370), daripada Ka‘ab bin ‘Ujrah r.a.',
    nota: 'Sesiapa berselawat ke atas Nabi SAW sekali, Allah berselawat ke atasnya sepuluh kali — riwayat Muslim (no. 408).'
  },
  // ——— Tasbih / Tahmid / Takbir / Tahlil ———
  {
    id: 'tasbih-bihamdih',
    kategori: 'Tasbih',
    tajuk: 'Subḥānallāhi wa biḥamdih',
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    rumi: 'Subḥānallāhi wa biḥamdih',
    ms: 'Maha Suci Allah dan dengan memuji-Nya.',
    bilangan: '100 kali sehari',
    sumber: 'Riwayat al-Bukhari (no. 6405) dan Muslim (no. 2691)',
    nota: 'Dalam hadis ini disebut: sesiapa membacanya 100 kali sehari, dihapuskan kesalahan-kesalahannya walaupun seperti buih di lautan.'
  },
  { id: 'tasbih', kategori: 'Tasbih', tajuk: 'Subḥānallāh', ar: 'سُبْحَانَ اللَّهِ', rumi: 'Subḥānallāh', ms: 'Maha Suci Allah.', sumber: 'Antara empat kalimah yang paling dicintai Allah — riwayat Muslim (no. 2137)' },
  { id: 'tahmid', kategori: 'Tahmid', tajuk: 'Al-ḥamdu lillāh', ar: 'الْحَمْدُ لِلَّهِ', rumi: 'Al-ḥamdu lillāh', ms: 'Segala puji bagi Allah.', sumber: '"Alhamdulillah memenuhi timbangan" — riwayat Muslim (Hadis 40, no. 23)' },
  { id: 'takbir', kategori: 'Takbir', tajuk: 'Allāhu akbar', ar: 'اللَّهُ أَكْبَرُ', rumi: 'Allāhu akbar', ms: 'Allah Maha Besar.', sumber: 'Antara empat kalimah yang paling dicintai Allah — riwayat Muslim (no. 2137)' },
  { id: 'tahlil', kategori: 'Tahlil', tajuk: 'Lā ilāha illallāh', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', rumi: 'Lā ilāha illallāh', ms: 'Tiada tuhan melainkan Allah.', sumber: '"Zikir yang paling utama ialah Lā ilāha illallāh" — riwayat al-Tirmidhi (no. 3383); hasan' },
  // ——— Doa harian ———
  { id: 'doa-tidur', kategori: 'Doa sebelum tidur', tajuk: 'Doa sebelum tidur', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', rumi: 'Bismika Allāhumma amūtu wa aḥyā', ms: 'Dengan nama-Mu ya Allah, aku mati dan aku hidup.', sumber: 'Riwayat al-Bukhari (no. 6312), daripada Huzaifah r.a.' },
  {
    id: 'doa-bangun',
    kategori: 'Doa bangun tidur',
    tajuk: 'Doa bangun tidur',
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    rumi: 'Al-ḥamdu lillāhil-ladhī aḥyānā ba‘da mā amātanā wa ilaihin-nusyūr',
    ms: 'Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami (menidurkan kami), dan kepada-Nya kami dibangkitkan.',
    sumber: 'Riwayat al-Bukhari (no. 6312), daripada Huzaifah r.a.'
  },
  { id: 'doa-makan', kategori: 'Doa sebelum makan', tajuk: 'Sebelum makan', ar: 'بِسْمِ اللَّهِ', rumi: 'Bismillāh', ms: 'Dengan nama Allah.', sumber: 'Riwayat al-Bukhari dan Muslim, daripada ‘Umar bin Abi Salamah r.a.: "Sebutlah nama Allah, makanlah dengan tangan kanan, dan makanlah apa yang hampir denganmu."' },
  { id: 'doa-makan-lupa', kategori: 'Doa sebelum makan', tajuk: 'Jika terlupa membaca Bismillah', ar: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ', rumi: 'Bismillāhi awwalahu wa ākhirah', ms: 'Dengan nama Allah pada awal dan akhirnya.', sumber: 'Riwayat Abu Dawud (no. 3767) dan al-Tirmidhi (no. 1858); hasan sahih' },
  {
    id: 'doa-selepas-makan',
    kategori: 'Doa selepas makan',
    tajuk: 'Selepas makan',
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    rumi: 'Al-ḥamdu lillāhil-ladhī aṭ‘amanī hādhā wa razaqanīhi min ghairi ḥaulin minnī wa lā quwwah',
    ms: 'Segala puji bagi Allah yang memberi aku makan makanan ini dan mengurniakannya kepadaku tanpa daya dan kekuatan daripadaku.',
    sumber: 'Riwayat Abu Dawud (no. 4023) dan al-Tirmidhi (no. 3458); hasan'
  },
  { id: 'doa-masuk-masjid', kategori: 'Doa masuk & keluar masjid', tajuk: 'Masuk masjid / surau', ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', rumi: 'Allāhummaftaḥ lī abwāba raḥmatik', ms: 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.', sumber: 'Riwayat Muslim (no. 713)', nota: 'Disunatkan melangkah dengan kaki kanan ketika masuk.' },
  { id: 'doa-keluar-masjid', kategori: 'Doa masuk & keluar masjid', tajuk: 'Keluar masjid / surau', ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', rumi: 'Allāhumma innī as’aluka min faḍlik', ms: 'Ya Allah, sesungguhnya aku memohon kurniaan-Mu.', sumber: 'Riwayat Muslim (no. 713)', nota: 'Disunatkan melangkah dengan kaki kiri ketika keluar.' },
  {
    id: 'doa-ibubapa-1',
    kategori: 'Doa untuk ibu bapa',
    tajuk: 'Rabbirḥamhumā',
    ar: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    rumi: 'Rabbirḥamhumā kamā rabbayānī ṣaghīrā',
    ms: 'Wahai Tuhanku! Cucurilah rahmat kepada mereka berdua sebagaimana mereka telah mencurahkan kasih sayangnya memelihara dan mendidikku semasa kecil.',
    sumber: 'Al-Quran, al-Isra’ 17:24'
  },
  {
    id: 'doa-ibubapa-2',
    kategori: 'Doa untuk ibu bapa',
    tajuk: 'Rabbanaghfir lī wa liwālidayya',
    ar: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    rumi: 'Rabbanaghfir lī wa liwālidayya wa lil-mu’minīna yauma yaqūmul-ḥisāb',
    ms: 'Wahai Tuhan kami! Berilah ampun bagiku dan bagi kedua ibu bapaku serta bagi orang-orang yang beriman, pada masa berlakunya hitungan amal dan pembalasan.',
    sumber: 'Al-Quran, Ibrahim 14:41'
  },
  {
    id: 'doa-susah-yunus',
    kategori: 'Doa ketika kesukaran',
    tajuk: 'Doa Nabi Yunus a.s.',
    ar: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    rumi: 'Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn',
    ms: 'Sesungguhnya tiada Tuhan (yang dapat menolong) melainkan Engkau (ya Allah)! Maha Suci Engkau! Sesungguhnya aku adalah dari orang-orang yang menganiaya diri sendiri.',
    sumber: 'Al-Quran, al-Anbiya’ 21:87'
  },
  { id: 'doa-susah-hasbunallah', kategori: 'Doa ketika kesukaran', tajuk: 'Ḥasbunallāh', ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', rumi: 'Ḥasbunallāhu wa ni‘mal-wakīl', ms: 'Cukuplah Allah bagi kami, dan Dia sebaik-baik pengurus (yang terserah kepada-Nya segala urusan kami).', sumber: 'Al-Quran, Ali ‘Imran 3:173' },
  {
    id: 'doa-susah-sahlan',
    kategori: 'Doa ketika kesukaran',
    tajuk: 'Allāhumma lā sahla',
    ar: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    rumi: 'Allāhumma lā sahla illā mā ja‘altahu sahlā, wa anta taj‘alul-ḥazna idhā syi’ta sahlā',
    ms: 'Ya Allah, tiada yang mudah melainkan apa yang Engkau jadikan mudah, dan Engkau menjadikan perkara yang sukar itu mudah apabila Engkau kehendaki.',
    sumber: 'Riwayat Ibn Hibban dalam Sahihnya, daripada Anas r.a.'
  },
  // ——— Kanak-kanak ———
  { id: 'kanak-ilmu', kategori: 'Doa harian kanak-kanak', tajuk: 'Doa tambah ilmu', ar: 'رَبِّ زِدْنِي عِلْمًا', rumi: 'Rabbi zidnī ‘ilmā', ms: 'Wahai Tuhanku, tambahilah ilmuku.', sumber: 'Al-Quran, Taha 20:114' },
  {
    id: 'kanak-sapu-jagat',
    kategori: 'Doa harian kanak-kanak',
    tajuk: 'Doa kebaikan dunia dan akhirat',
    ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    rumi: 'Rabbanā ātinā fid-dunyā ḥasanah, wa fil-ākhirati ḥasanah, wa qinā ‘adhāban-nār',
    ms: 'Wahai Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari azab neraka.',
    sumber: 'Al-Quran, al-Baqarah 2:201'
  },
  { id: 'kanak-masuk-tandas', kategori: 'Doa harian kanak-kanak', tajuk: 'Masuk tandas', ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', rumi: 'Allāhumma innī a‘ūdhu bika minal-khubuthi wal-khabā’ith', ms: 'Ya Allah, aku berlindung kepada-Mu daripada syaitan lelaki dan syaitan perempuan.', sumber: 'Riwayat al-Bukhari dan Muslim, daripada Anas r.a.', nota: 'Masuk dengan kaki kiri.' },
  { id: 'kanak-keluar-tandas', kategori: 'Doa harian kanak-kanak', tajuk: 'Keluar tandas', ar: 'غُفْرَانَكَ', rumi: 'Ghufrānak', ms: 'Aku memohon keampunan-Mu.', sumber: 'Riwayat Abu Dawud dan al-Tirmidhi, daripada Aisyah r.a.', nota: 'Keluar dengan kaki kanan.' },
  { id: 'kanak-tidur', kategori: 'Doa harian kanak-kanak', tajuk: 'Sebelum tidur', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', rumi: 'Bismika Allāhumma amūtu wa aḥyā', ms: 'Dengan nama-Mu ya Allah, aku mati dan aku hidup.', sumber: 'Riwayat al-Bukhari (no. 6312)' }
];

export const NOTA_ZIKIR =
  'Bilangan zikir dinyatakan mengikut sumber yang disebut. Aplikasi ini tidak mendakwa sebarang kelebihan tanpa sandaran. Mata permainan bukan ukuran pahala.';
