// ═══════════════ DOA PILIHAN ═══════════════
// Teks Arab doa daripada hadis: Hisnul Muslim (Sa‘id al-Qahtani) melalui API rasmi hisnmuslim.com — lihat hisn-doa.json
// (disalin secara automatik; hanya tanda baca & ejaan kecil dibetulkan). Doa solat hajat & istikharah: teks Pejabat Mufti WP.
// Ayat al-Quran: Rasm Uthmani Quran.com, terjemahan Abdullah Muhammad Basmeih — lihat ilmu-ayat.json.
// Doa rabitah: al-Ma’thurat (Imam Hasan al-Banna). Doa awal & akhir tahun: kitab Maslakul Akhyar (Habib Uthman bin Yahya).
// Transliterasi & terjemahan maksud: draf aplikasi — MENUNGGU SEMAKAN USTAZ (lihat docs/SEMAKAN-AGAMA.md).
import type { ZikirDoa } from '../types';
import { ZIKIR_DOA } from './zikirDoa';
import H from './hisn-doa.json';
import AY from './ilmu-ayat.json';

export type StatusDalil = 'quran' | 'sahih' | 'hasan' | 'dhaif' | 'ulama';
export type DoaPilihan = ZikirDoa & { status?: StatusDalil };

export const LABEL_STATUS: Record<StatusDalil, string> = {
  quran: 'Al-Quran',
  sahih: 'Hadis sahih',
  hasan: 'Hadis hasan',
  dhaif: 'Hadis dhaif',
  ulama: 'Susunan ulama'
};

export const KATEGORI_DOA = [
  'Selepas solat',
  'Surau & azan',
  'Tandas & wuduk',
  'Rumah & perjalanan',
  'Majlis & ukhuwah',
  'Awal & akhir tahun',
  'Kesusahan & sakit',
  'Puasa & hujan',
  'Untuk si mati'
] as const;

const ay = (k: keyof typeof AY) => AY[k].map((a) => a.ar).join(' ');
const ada = (id: string, kategori: string, ubah: Partial<DoaPilihan> = {}): DoaPilihan => {
  const z = ZIKIR_DOA.find((x) => x.id === id);
  if (!z) throw new Error(`Zikir/doa ${id} tiada`);
  return { ...z, kategori, id: `${kategori}-${z.id}`, ...ubah };
};

export const DOA_PILIHAN: DoaPilihan[] = [
  // ——— Selepas solat ———
  ada('sel-istighfar', 'Selepas solat', { status: 'sahih' }),
  ada('sel-antas-salam', 'Selepas solat', { status: 'sahih' }),
  {
    id: 'sel-la-mania',
    kategori: 'Selepas solat',
    tajuk: 'Lā ilāha illallāh… lā māni‘a limā a‘ṭait',
    ar: H.la_mania,
    rumi: 'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr. Allāhumma lā māni‘a limā a‘ṭait, wa lā mu‘ṭiya limā mana‘t, wa lā yanfa‘u dhal-jaddi minkal-jadd',
    ms: 'Tiada tuhan melainkan Allah Yang Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan pujian, dan Dia Maha Berkuasa atas segala sesuatu. Ya Allah, tiada yang dapat menghalang apa yang Engkau beri, tiada yang dapat memberi apa yang Engkau tahan, dan tidak berguna kekayaan atau kedudukan seseorang (untuk menyelamatkannya) daripada-Mu.',
    sumber: 'Riwayat al-Bukhari (no. 844) dan Muslim (no. 593), daripada al-Mughirah bin Syu‘bah r.a.',
    status: 'sahih'
  },
  ada('sel-tasbih-33', 'Selepas solat', { status: 'sahih' }),
  ada('sel-kursi', 'Selepas solat', { status: 'quran' }),
  ada('pagi-3qul', 'Selepas solat', {
    tajuk: 'Al-Ikhlas, al-Falaq & an-Nas (al-Mu‘awwidhat)',
    bilangan: '1 kali selepas setiap solat fardu',
    sumber: 'Al-Quran, surah 112–114. Suruhan membacanya selepas setiap solat: riwayat Abu Dawud (no. 1523) dan al-Tirmizi (no. 2903), daripada ‘Uqbah bin ‘Amir r.a.',
    status: 'quran'
  }),
  {
    id: 'sel-tahlil-10',
    kategori: 'Selepas solat',
    tajuk: 'Tahlil 10 kali (Subuh & Maghrib)',
    ar: H.tahlil10,
    rumi: 'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu yuḥyī wa yumītu wa huwa ‘alā kulli syai’in qadīr',
    ms: 'Tiada tuhan melainkan Allah Yang Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan pujian, Dia menghidupkan dan mematikan, dan Dia Maha Berkuasa atas segala sesuatu.',
    bilangan: '10 kali selepas solat Subuh dan Maghrib',
    sumber: 'Riwayat al-Tirmizi (no. 3474) dan Ahmad',
    status: 'hasan'
  },
  {
    id: 'sel-ilman-nafia',
    kategori: 'Selepas solat',
    tajuk: 'Ilmu yang bermanfaat (selepas Subuh)',
    ar: H.ilman_nafia,
    rumi: 'Allāhumma innī as’aluka ‘ilman nāfi‘ā, wa rizqan ṭayyibā, wa ‘amalan mutaqabbalā',
    ms: 'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik dan amalan yang diterima.',
    bilangan: 'Selepas salam solat Subuh',
    sumber: 'Riwayat Ibn Majah (no. 925), daripada Ummu Salamah r.a.',
    status: 'sahih'
  },
  {
    id: 'sel-ainni',
    kategori: 'Selepas solat',
    tajuk: 'Wasiat Nabi kepada Mu‘az',
    ar: 'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    rumi: 'Allāhumma a‘innī ‘alā dhikrika wa syukrika wa ḥusni ‘ibādatik',
    ms: 'Ya Allah, bantulah aku untuk mengingati-Mu, bersyukur kepada-Mu dan memperelokkan ibadah kepada-Mu.',
    bilangan: 'Di akhir setiap solat',
    sumber: 'Riwayat Abu Dawud (no. 1522) dan al-Nasa’i (no. 1303), daripada Mu‘az bin Jabal r.a.',
    status: 'sahih'
  },
  {
    id: 'sel-sapu-jagat',
    kategori: 'Selepas solat',
    tajuk: 'Rabbanā ātinā (kebaikan dunia & akhirat)',
    ar: ay('sapu_jagat'),
    rumi: 'Rabbanā ātinā fid-dunyā ḥasanah, wa fil-ākhirati ḥasanah, wa qinā ‘adhāban-nār',
    ms: AY.sapu_jagat[0].ms,
    sumber: 'Al-Quran, al-Baqarah 2:201. Doa yang paling kerap dibaca Nabi SAW: riwayat al-Bukhari (no. 6389) dan Muslim (no. 2690), daripada Anas r.a.',
    status: 'quran'
  },

  // ——— Surau & azan ———
  {
    id: 'surau-pergi',
    kategori: 'Surau & azan',
    tajuk: 'Doa berjalan ke masjid / surau',
    ar: H.pergi_masjid,
    rumi: 'Allāhumma-j‘al fī qalbī nūrā, wa fī lisānī nūrā, wa fī sam‘ī nūrā, wa fī baṣarī nūrā, wa min fauqī nūrā, wa min taḥtī nūrā, wa ‘an yamīnī nūrā, wa ‘an syimālī nūrā, wa min amāmī nūrā, wa min khalfī nūrā…',
    ms: 'Ya Allah, jadikanlah cahaya di dalam hatiku, pada lidahku, pada pendengaranku dan pada penglihatanku; cahaya di atasku, di bawahku, di kananku, di kiriku, di hadapanku dan di belakangku. Jadikanlah cahaya pada diriku, besarkanlah cahaya untukku, dan jadikanlah aku bercahaya. Ya Allah, kurniakanlah aku cahaya, dan jadikanlah cahaya pada urat sarafku, dagingku, darahku, rambutku dan kulitku.',
    sumber: 'Riwayat al-Bukhari (no. 6316) dan Muslim (no. 763), daripada Ibn ‘Abbas r.a.',
    status: 'sahih'
  },
  {
    id: 'surau-masuk',
    kategori: 'Surau & azan',
    tajuk: 'Masuk masjid / surau (lengkap)',
    ar: H.masuk_masjid,
    rumi: 'A‘ūdhu billāhil-‘aẓīm, wa biwajhihil-karīm, wa sulṭānihil-qadīm, minasy-syaiṭānir-rajīm. Bismillāh, waṣ-ṣalātu was-salāmu ‘alā rasūlillāh. Allāhummaftaḥ lī abwāba raḥmatik',
    ms: 'Aku berlindung kepada Allah Yang Maha Agung, dengan wajah-Nya yang mulia dan kekuasaan-Nya yang azali, daripada syaitan yang direjam. Dengan nama Allah, selawat dan salam ke atas Rasulullah. Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.',
    sumber: 'Riwayat Abu Dawud (no. 466) bagi lafaz isti‘azah; selawat: riwayat Abu Dawud (no. 465); doa “Allāhummaftaḥ”: riwayat Muslim (no. 713)',
    nota: 'Melangkah masuk dengan kaki kanan. Lafaz ringkas: “Allāhummaftaḥ lī abwāba raḥmatik.”',
    status: 'sahih'
  },
  {
    id: 'surau-keluar',
    kategori: 'Surau & azan',
    tajuk: 'Keluar masjid / surau (lengkap)',
    ar: H.keluar_masjid,
    rumi: 'Bismillāh, waṣ-ṣalātu was-salāmu ‘alā rasūlillāh. Allāhumma innī as’aluka min faḍlik. Allāhumma‘ṣimnī minasy-syaiṭānir-rajīm',
    ms: 'Dengan nama Allah, selawat dan salam ke atas Rasulullah. Ya Allah, sesungguhnya aku memohon kurniaan-Mu. Ya Allah, peliharalah aku daripada syaitan yang direjam.',
    sumber: 'Riwayat Muslim (no. 713) dan Ibn Majah (no. 773)',
    nota: 'Melangkah keluar dengan kaki kiri.',
    status: 'sahih'
  },
  {
    id: 'azan-syahadah',
    kategori: 'Surau & azan',
    tajuk: 'Selepas muazzin melafazkan syahadah',
    ar: H.azan_syahadah,
    rumi: 'Wa ana asyhadu an lā ilāha illallāhu waḥdahū lā syarīka lah, wa anna Muḥammadan ‘abduhū wa rasūluh, raḍītu billāhi rabbā, wa bi Muḥammadin rasūlā, wa bil-islāmi dīnā',
    ms: 'Dan aku juga bersaksi bahawa tiada tuhan melainkan Allah Yang Esa, tiada sekutu bagi-Nya, dan bahawa Muhammad hamba dan rasul-Nya. Aku reda Allah sebagai Tuhan, Muhammad sebagai rasul dan Islam sebagai agama.',
    nota: 'Ketika mendengar azan, ulanglah lafaz muazzin; pada “ḥayya ‘alaṣ-ṣalāh” dan “ḥayya ‘alal-falāḥ” ucapkan “lā ḥaula wa lā quwwata illā billāh”.',
    sumber: 'Riwayat Muslim (no. 386), daripada Sa‘ad bin Abi Waqqas r.a.; menjawab azan: riwayat Muslim (no. 385)',
    status: 'sahih'
  },
  {
    id: 'azan-selepas',
    kategori: 'Surau & azan',
    tajuk: 'Doa selepas azan',
    ar: H.azan_selepas,
    rumi: 'Allāhumma rabba hādhihid-da‘watit-tāmmah, waṣ-ṣalātil-qā’imah, āti Muḥammadanil-wasīlata wal-faḍīlah, wab‘ath-hu maqāmam maḥmūdanil-ladhī wa‘adtah, innaka lā tukhliful-mī‘ād',
    ms: 'Ya Allah, Tuhan yang memiliki seruan yang sempurna ini dan solat yang akan didirikan, kurniakanlah kepada Nabi Muhammad al-wasilah dan keutamaan, dan bangkitkanlah baginda di tempat terpuji yang telah Engkau janjikan. Sesungguhnya Engkau tidak memungkiri janji.',
    nota: 'Didahului dengan selawat ke atas Nabi SAW. Doa di antara azan dan iqamah tidak ditolak.',
    sumber: 'Riwayat al-Bukhari (no. 614), daripada Jabir bin ‘Abdillah r.a.; tambahan “innaka lā tukhliful-mī‘ād”: riwayat al-Baihaqi',
    status: 'sahih'
  },

  // ——— Tandas & wuduk ———
  ada('kanak-masuk-tandas', 'Tandas & wuduk', { status: 'sahih' }),
  ada('kanak-keluar-tandas', 'Tandas & wuduk', { status: 'sahih' }),
  {
    id: 'wuduk-selepas',
    kategori: 'Tandas & wuduk',
    tajuk: 'Doa selepas wuduk',
    ar: H.wuduk_syahadah,
    rumi: 'Asyhadu an lā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan ‘abduhū wa rasūluh. Allāhumma-j‘alnī minat-tawwābīna waj‘alnī minal-mutaṭahhirīn',
    ms: 'Aku bersaksi bahawa tiada tuhan melainkan Allah Yang Esa, tiada sekutu bagi-Nya, dan aku bersaksi bahawa Muhammad hamba dan rasul-Nya. Ya Allah, jadikanlah aku dalam kalangan orang yang bertaubat dan jadikanlah aku dalam kalangan orang yang menyucikan diri.',
    sumber: 'Riwayat Muslim (no. 234), daripada ‘Umar r.a.; tambahan “Allāhumma-j‘alnī…”: riwayat al-Tirmizi (no. 55)',
    status: 'sahih'
  },

  // ——— Rumah & perjalanan ———
  {
    id: 'rumah-keluar-1',
    kategori: 'Rumah & perjalanan',
    tajuk: 'Keluar rumah',
    ar: H.keluar_rumah1,
    rumi: 'Bismillāh, tawakkaltu ‘alallāh, wa lā ḥaula wa lā quwwata illā billāh',
    ms: 'Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan melainkan dengan (pertolongan) Allah.',
    sumber: 'Riwayat Abu Dawud (no. 5095) dan al-Tirmizi (no. 3426), daripada Anas r.a.',
    status: 'sahih'
  },
  {
    id: 'rumah-keluar-2',
    kategori: 'Rumah & perjalanan',
    tajuk: 'Keluar rumah (memohon perlindungan)',
    ar: H.keluar_rumah2,
    rumi: 'Allāhumma innī a‘ūdhu bika an aḍilla au uḍall, au azilla au uzall, au aẓlima au uẓlam, au ajhala au yujhala ‘alayy',
    ms: 'Ya Allah, aku berlindung kepada-Mu daripada sesat atau disesatkan, tergelincir atau digelincirkan, menzalimi atau dizalimi, berlaku jahil atau diperlakukan dengan jahil.',
    sumber: 'Riwayat Abu Dawud (no. 5094), al-Tirmizi (no. 3427) dan Ibn Majah (no. 3884), daripada Ummu Salamah r.a.',
    status: 'sahih'
  },
  {
    id: 'kenderaan',
    kategori: 'Rumah & perjalanan',
    tajuk: 'Naik kenderaan',
    ar: H.kenderaan,
    rumi: 'Bismillāh, wal-ḥamdu lillāh. Subḥānal-ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn. Al-ḥamdu lillāh (3×), Allāhu akbar (3×). Subḥānakallāhumma innī ẓalamtu nafsī faghfir lī, fa innahū lā yaghfirudh-dhunūba illā ant',
    ms: 'Dengan nama Allah, segala puji bagi Allah. Maha Suci Tuhan yang telah memudahkan kenderaan ini bagi kami, sedangkan kami tidak berkemampuan menguasainya; dan sesungguhnya kepada Tuhan kamilah kami akan kembali. Segala puji bagi Allah (3×), Allah Maha Besar (3×). Maha Suci Engkau ya Allah, sesungguhnya aku telah menzalimi diriku, maka ampunilah aku, kerana tiada yang mengampunkan dosa melainkan Engkau.',
    sumber: 'Riwayat Abu Dawud (no. 2602) dan al-Tirmizi (no. 3446), daripada ‘Ali r.a.; ayat: az-Zukhruf 43:13–14',
    status: 'sahih'
  },
  {
    id: 'musafir',
    kategori: 'Rumah & perjalanan',
    tajuk: 'Doa musafir (memulakan perjalanan)',
    ar: H.musafir,
    rumi: 'Allāhu akbar (3×). Subḥānal-ladhī sakhkhara lanā hādhā… Allāhumma innā nas’aluka fī safarinā hādhal-birra wat-taqwā, wa minal-‘amali mā tarḍā. Allāhumma hawwin ‘alainā safaranā hādhā waṭwi ‘annā bu‘dah. Allāhumma antaṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl…',
    ms: 'Allah Maha Besar (3×). Maha Suci Tuhan yang memudahkan kenderaan ini bagi kami… Ya Allah, kami memohon dalam perjalanan ini kebaikan dan takwa, serta amalan yang Engkau redai. Ya Allah, mudahkanlah perjalanan kami ini dan dekatkanlah jaraknya. Ya Allah, Engkaulah teman dalam perjalanan dan pengganti (penjaga) keluarga yang ditinggalkan. Ya Allah, aku berlindung kepada-Mu daripada kesukaran perjalanan, pemandangan yang menyedihkan dan kepulangan yang buruk pada harta dan keluarga.',
    nota: 'Ketika pulang, baca doa ini dan tambahkan: “Āyibūna, tā’ibūna, ‘ābidūna, li rabbinā ḥāmidūn” — kami kembali, bertaubat, beribadah dan memuji Tuhan kami.',
    sumber: 'Riwayat Muslim (no. 1342), daripada Ibn ‘Umar r.a.',
    status: 'sahih'
  },

  // ——— Majlis & ukhuwah ———
  {
    id: 'rabitah',
    kategori: 'Majlis & ukhuwah',
    tajuk: 'Doa Rabitah (ikatan hati)',
    ar: 'اللَّهُمَّ إِنَّكَ تَعْلَمُ أَنَّ هَٰذِهِ الْقُلُوبَ قَدِ اجْتَمَعَتْ عَلَىٰ مَحَبَّتِكَ، وَالْتَقَتْ عَلَىٰ طَاعَتِكَ، وَتَوَحَّدَتْ عَلَىٰ دَعْوَتِكَ، وَتَعَاهَدَتْ عَلَىٰ نُصْرَةِ شَرِيعَتِكَ، فَوَثِّقِ اللَّهُمَّ رَابِطَتَهَا، وَأَدِمْ وُدَّهَا، وَاهْدِهَا سُبُلَهَا، وَامْلَأْهَا بِنُورِكَ الَّذِي لَا يَخْبُو، وَاشْرَحْ صُدُورَهَا بِفَيْضِ الْإِيمَانِ بِكَ وَجَمِيلِ التَّوَكُّلِ عَلَيْكَ، وَأَحْيِهَا بِمَعْرِفَتِكَ، وَأَمِتْهَا عَلَى الشَّهَادَةِ فِي سَبِيلِكَ، إِنَّكَ نِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ. اللَّهُمَّ آمِينَ، وَصَلِّ اللَّهُمَّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ',
    rumi: 'Allāhumma innaka ta‘lamu anna hādhihil-qulūba qadijtama‘at ‘alā maḥabbatik, waltaqat ‘alā ṭā‘atik, wa tawaḥḥadat ‘alā da‘watik, wa ta‘āhadat ‘alā nuṣrati syarī‘atik. Fa waththiqillāhumma rābiṭatahā, wa adim wuddahā, wahdihā subulahā, wamla’hā binūrikal-ladhī lā yakhbū, wasyraḥ ṣudūrahā bifaiḍil-īmāni bika wa jamīlit-tawakkuli ‘alaik, wa aḥyihā bima‘rifatik, wa amithā ‘alasy-syahādati fī sabīlik. Innaka ni‘mal-maulā wa ni‘man-naṣīr. Allāhumma āmīn, wa ṣallillāhumma ‘alā sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī wa sallim',
    ms: 'Ya Allah, sesungguhnya Engkau mengetahui bahawa hati-hati ini telah berhimpun kerana cinta kepada-Mu, bertemu dalam ketaatan kepada-Mu, bersatu dalam menyeru ke jalan-Mu dan berjanji untuk membela syariat-Mu. Maka kukuhkanlah ya Allah ikatannya, kekalkanlah kasih sayangnya, tunjukkanlah jalan-jalannya, penuhilah ia dengan cahaya-Mu yang tidak malap, lapangkanlah dadanya dengan limpahan iman kepada-Mu dan keindahan tawakal kepada-Mu, hidupkanlah ia dengan makrifah terhadap-Mu dan matikanlah ia dalam syahid di jalan-Mu. Sesungguhnya Engkaulah sebaik-baik Pelindung dan sebaik-baik Penolong. Perkenankanlah ya Allah, dan limpahkanlah selawat dan salam ke atas penghulu kami Nabi Muhammad, keluarga dan sahabat baginda.',
    nota: 'Lazim dibaca di penghujung majlis ilmu, mesyuarat dan aktiviti jemaah untuk mengeratkan ukhuwah.',
    sumber: 'Al-Ma’thurat susunan Imam Hasan al-Banna. Doa ini susunan ulama, bukan lafaz hadis; jumhur fuqaha mengharuskan berdoa dengan lafaz yang baik (rujuk Raudhah al-Talibin, al-Nawawi).',
    status: 'ulama'
  },
  {
    id: 'kifarah-majlis',
    kategori: 'Majlis & ukhuwah',
    tajuk: 'Kifarah majlis (penutup majlis)',
    ar: H.kifarah,
    rumi: 'Subḥānakallāhumma wa biḥamdik, asyhadu an lā ilāha illā ant, astaghfiruka wa atūbu ilaik',
    ms: 'Maha Suci Engkau ya Allah dan dengan memuji-Mu. Aku bersaksi bahawa tiada tuhan melainkan Engkau. Aku memohon ampun dan bertaubat kepada-Mu.',
    nota: 'Dibaca sebelum bangun meninggalkan majlis; diampunkan kesilapan yang berlaku dalam majlis itu.',
    sumber: 'Riwayat al-Tirmizi (no. 3433) dan Abu Dawud (no. 4858), daripada Abu Hurairah r.a.; kata al-Tirmizi: hasan sahih',
    status: 'sahih'
  },
  {
    id: 'pengantin',
    kategori: 'Majlis & ukhuwah',
    tajuk: 'Doa untuk pengantin',
    ar: H.pengantin,
    rumi: 'Bārakallāhu laka, wa bāraka ‘alaika, wa jama‘a bainakumā fī khair',
    ms: 'Semoga Allah memberkatimu, melimpahkan keberkatan ke atasmu dan menghimpunkan kamu berdua dalam kebaikan.',
    sumber: 'Riwayat Abu Dawud (no. 2130) dan al-Tirmizi (no. 1091), daripada Abu Hurairah r.a.',
    status: 'sahih'
  },
  {
    id: 'marah',
    kategori: 'Majlis & ukhuwah',
    tajuk: 'Ketika marah',
    ar: H.marah,
    rumi: 'A‘ūdhu billāhi minasy-syaiṭānir-rajīm',
    ms: 'Aku berlindung kepada Allah daripada syaitan yang direjam.',
    sumber: 'Riwayat al-Bukhari (no. 3282) dan Muslim (no. 2610), daripada Sulaiman bin Surad r.a.',
    status: 'sahih'
  },

  // ——— Awal & akhir tahun ———
  {
    id: 'akhir-tahun',
    kategori: 'Awal & akhir tahun',
    tajuk: 'Doa akhir tahun',
    ar: 'اللَّهُمَّ مَا عَمِلْتُ مِنْ عَمَلٍ فِي هَٰذِهِ السَّنَةِ مِمَّا نَهَيْتَنِي عَنْهُ وَلَمْ أَتُبْ مِنْهُ، وَحَلُمْتَ فِيهَا عَلَيَّ بِفَضْلِكَ بَعْدَ قُدْرَتِكَ عَلَىٰ عُقُوبَتِي، وَدَعَوْتَنِي إِلَى التَّوْبَةِ مِنْ بَعْدِ جَرَاءَتِي عَلَىٰ مَعْصِيَتِكَ، فَإِنِّي أَسْتَغْفِرُكَ فَاغْفِرْ لِي، وَمَا عَمِلْتُ فِيهَا مِمَّا تَرْضَاهُ وَوَعَدْتَنِي عَلَيْهِ الثَّوَابَ، فَأَسْأَلُكَ أَنْ تَتَقَبَّلَهُ مِنِّي، وَلَا تَقْطَعْ رَجَائِي مِنْكَ يَا كَرِيمُ',
    rumi: 'Allāhumma mā ‘amiltu min ‘amalin fī hādhihis-sanati mimmā nahaitanī ‘anhu wa lam atub minh, wa ḥalumta fīhā ‘alayya bifaḍlika ba‘da qudratika ‘alā ‘uqūbatī, wa da‘autanī ilat-taubati min ba‘di jarā’atī ‘alā ma‘ṣiyatik, fa innī astaghfiruka faghfir lī, wa mā ‘amiltu fīhā mimmā tarḍāhu wa wa‘adtanī ‘alaihith-thawāb, fa as’aluka an tataqabbalahū minnī, wa lā taqṭa‘ rajā’ī minka yā karīm',
    ms: 'Ya Allah, apa jua amalan yang telah aku lakukan pada tahun ini daripada perkara yang Engkau larang dan aku belum bertaubat daripadanya, sedangkan Engkau bersabar terhadapku dengan kurnia-Mu walaupun Engkau berkuasa menghukumku, dan Engkau menyeruku untuk bertaubat setelah aku berani menderhakai-Mu — maka aku memohon ampun kepada-Mu, ampunilah aku. Dan apa jua amalan yang telah aku lakukan pada tahun ini yang Engkau redai dan Engkau janjikan pahala atasnya, maka aku memohon agar Engkau menerimanya daripadaku. Janganlah Engkau putuskan harapanku daripada-Mu, wahai Tuhan Yang Maha Pemurah.',
    bilangan: '3 kali — selepas Asar pada hari terakhir Zulhijjah (sebelum Maghrib)',
    nota: 'Lafaz ini mempunyai beberapa versi; teks di sini mengikut Maslakul Akhyar. Pandangan Jabatan Mufti Negeri Perak: amalan berdoa di awal dan akhir tahun diamalkan ulama sejak lama dan termasuk perkara khilafiah yang tidak wajar dipertikaikan.',
    sumber: 'Kitab Maslakul Akhyar, Habib Uthman bin Yahya (melalui NU Online). Doa susunan ulama, bukan lafaz hadis.',
    status: 'ulama'
  },
  {
    id: 'awal-tahun',
    kategori: 'Awal & akhir tahun',
    tajuk: 'Doa awal tahun',
    ar: 'اللَّهُمَّ أَنْتَ الْأَبَدِيُّ الْقَدِيمُ الْأَوَّلُ، وَعَلَىٰ فَضْلِكَ الْعَظِيمِ وَكَرِيمِ جُودِكَ الْمُعَوَّلُ، وَهَٰذَا عَامٌ جَدِيدٌ قَدْ أَقْبَلَ، أَسْأَلُكَ الْعِصْمَةَ فِيهِ مِنَ الشَّيْطَانِ وَأَوْلِيَائِهِ، وَالْعَوْنَ عَلَىٰ هَٰذِهِ النَّفْسِ الْأَمَّارَةِ بِالسُّوءِ، وَالِاشْتِغَالَ بِمَا يُقَرِّبُنِي إِلَيْكَ زُلْفَىٰ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    rumi: 'Allāhumma antal-abadiyyul-qadīmul-awwal, wa ‘alā faḍlikal-‘aẓīmi wa karīmi jūdikal-mu‘awwal, wa hādhā ‘āmun jadīdun qad aqbal, as’alukal-‘iṣmata fīhi minasy-syaiṭāni wa auliyā’ih, wal-‘auna ‘alā hādhihin-nafsil-ammārati bis-sū’, wal-isytighāla bimā yuqarribunī ilaika zulfā, yā dhal-jalāli wal-ikrām',
    ms: 'Ya Allah, Engkaulah Yang Kekal Abadi, Yang Qadim lagi Yang Awal. Kepada kurnia-Mu yang agung dan kemurahan-Mu yang mulia jualah tempat bergantung harap. Tahun baru ini telah tiba; aku memohon kepada-Mu perlindungan sepanjang tahun ini daripada syaitan dan pengikut-pengikutnya, pertolongan untuk melawan nafsu yang sentiasa menyuruh kepada kejahatan, dan agar aku sibuk dengan amalan yang mendekatkan diriku kepada-Mu. Wahai Tuhan yang memiliki kebesaran dan kemuliaan.',
    bilangan: '3 kali — selepas Maghrib malam 1 Muharram',
    nota: 'Lafaz ini mempunyai beberapa versi; teks di sini mengikut Maslakul Akhyar.',
    sumber: 'Kitab Maslakul Akhyar, Habib Uthman bin Yahya (melalui NU Online). Doa susunan ulama, bukan lafaz hadis.',
    status: 'ulama'
  },

  // ——— Kesusahan & sakit ———
  {
    id: 'susah-hamm',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Ketika dukacita & dibelenggu hutang',
    ar: H.hamm,
    rumi: 'Allāhumma innī a‘ūdhu bika minal-hammi wal-ḥazan, wal-‘ajzi wal-kasal, wal-bukhli wal-jubn, wa ḍala‘id-daini wa ghalabatir-rijāl',
    ms: 'Ya Allah, aku berlindung kepada-Mu daripada kerunsingan dan kesedihan, kelemahan dan kemalasan, sifat bakhil dan pengecut, serta bebanan hutang dan penindasan manusia.',
    sumber: 'Riwayat al-Bukhari (no. 6369), daripada Anas r.a.',
    status: 'sahih'
  },
  {
    id: 'susah-karb',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Doa ketika ditimpa kesusahan besar',
    ar: H.karb1,
    rumi: 'Lā ilāha illallāhul-‘aẓīmul-ḥalīm, lā ilāha illallāhu rabbul-‘arsyil-‘aẓīm, lā ilāha illallāhu rabbus-samāwāti wa rabbul-arḍi wa rabbul-‘arsyil-karīm',
    ms: 'Tiada tuhan melainkan Allah Yang Maha Agung lagi Maha Penyantun. Tiada tuhan melainkan Allah, Tuhan Arasy yang agung. Tiada tuhan melainkan Allah, Tuhan langit, Tuhan bumi dan Tuhan Arasy yang mulia.',
    sumber: 'Riwayat al-Bukhari (no. 6346) dan Muslim (no. 2730), daripada Ibn ‘Abbas r.a.',
    status: 'sahih'
  },
  {
    id: 'susah-rahmataka',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Allāhumma raḥmataka arjū',
    ar: H.karb2,
    rumi: 'Allāhumma raḥmataka arjū, falā takilnī ilā nafsī ṭarfata ‘ain, wa aṣliḥ lī sya’nī kullah, lā ilāha illā ant',
    ms: 'Ya Allah, rahmat-Mu yang aku harapkan, maka janganlah Engkau serahkan urusanku kepada diriku sendiri walau sekelip mata, dan perbaikilah seluruh urusanku. Tiada tuhan melainkan Engkau.',
    sumber: 'Riwayat Abu Dawud (no. 5090), daripada Abu Bakrah r.a.',
    status: 'hasan'
  },
  ada('doa-susah-yunus', 'Kesusahan & sakit', { status: 'quran' }),
  ada('doa-susah-sahlan', 'Kesusahan & sakit', { status: 'sahih' }),
  {
    id: 'susah-hutang',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Doa melangsaikan hutang',
    ar: H.hutang,
    rumi: 'Allāhummakfinī biḥalālika ‘an ḥarāmik, wa aghninī bifaḍlika ‘amman siwāk',
    ms: 'Ya Allah, cukupkanlah aku dengan rezeki-Mu yang halal sehingga tidak memerlukan yang haram, dan kayakanlah aku dengan kurnia-Mu sehingga tidak bergantung kepada selain-Mu.',
    sumber: 'Riwayat al-Tirmizi (no. 3563), daripada ‘Ali r.a.; kata al-Tirmizi: hasan gharib',
    status: 'hasan'
  },
  {
    id: 'sakit-ziarah',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Menziarahi orang sakit',
    ar: H.sakit1,
    rumi: 'Lā ba’sa ṭahūrun in syā’allāh',
    ms: 'Tidak mengapa, (sakit ini) penyuci (dosa), insya-Allah.',
    sumber: 'Riwayat al-Bukhari (no. 3616), daripada Ibn ‘Abbas r.a.',
    status: 'sahih'
  },
  {
    id: 'sakit-syifa',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Doa kesembuhan untuk pesakit',
    ar: H.sakit2,
    rumi: 'As’alullāhal-‘aẓīma rabbal-‘arsyil-‘aẓīmi an yasyfiyak',
    ms: 'Aku memohon kepada Allah Yang Maha Agung, Tuhan Arasy yang agung, agar Dia menyembuhkanmu.',
    bilangan: '7 kali',
    sumber: 'Riwayat Abu Dawud (no. 3106) dan al-Tirmizi (no. 2083), daripada Ibn ‘Abbas r.a.',
    status: 'sahih'
  },
  {
    id: 'musibah',
    kategori: 'Kesusahan & sakit',
    tajuk: 'Ketika ditimpa musibah',
    ar: H.musibah,
    rumi: 'Innā lillāhi wa innā ilaihi rāji‘ūn. Allāhumma’jurnī fī muṣībatī wa akhlif lī khairan minhā',
    ms: 'Sesungguhnya kami milik Allah dan kepada-Nya kami kembali. Ya Allah, berilah aku pahala dalam musibahku ini dan gantikanlah untukku yang lebih baik daripadanya.',
    sumber: 'Riwayat Muslim (no. 918), daripada Ummu Salamah r.a.',
    status: 'sahih'
  },

  // ——— Puasa & hujan ———
  {
    id: 'berbuka',
    kategori: 'Puasa & hujan',
    tajuk: 'Selepas berbuka puasa',
    ar: H.berbuka,
    rumi: 'Dhahabaẓ-ẓama’u wabtallatil-‘urūq, wa thabatal-ajru in syā’allāh',
    ms: 'Telah hilang dahaga, telah basah urat-urat, dan telah tetap pahala, insya-Allah.',
    sumber: 'Riwayat Abu Dawud (no. 2357), daripada Ibn ‘Umar r.a.',
    status: 'hasan'
  },
  {
    id: 'hujan',
    kategori: 'Puasa & hujan',
    tajuk: 'Ketika hujan turun',
    ar: H.hujan,
    rumi: 'Allāhumma ṣayyiban nāfi‘ā',
    ms: 'Ya Allah, jadikanlah ia hujan yang bermanfaat.',
    sumber: 'Riwayat al-Bukhari (no. 1032), daripada ‘A’isyah r.a.',
    status: 'sahih'
  },

  // ——— Untuk si mati ———
  {
    id: 'mati-jenazah',
    kategori: 'Untuk si mati',
    tajuk: 'Doa untuk jenazah',
    ar: H.jenazah1,
    rumi: 'Allāhummaghfir lahū warḥamhu, wa ‘āfihī wa‘fu ‘anh, wa akrim nuzulah, wa wassi‘ mudkhalah, waghsilhu bil-mā’i wath-thalji wal-barad…',
    ms: 'Ya Allah, ampunilah dia, rahmatilah dia, sejahterakanlah dia dan maafkanlah dia. Muliakanlah tempat persinggahannya, luaskanlah tempat masuknya, mandikanlah dia dengan air, salji dan embun, dan bersihkanlah dia daripada dosa sebagaimana Engkau membersihkan kain putih daripada kotoran. Gantikanlah baginya rumah yang lebih baik daripada rumahnya, keluarga yang lebih baik daripada keluarganya dan pasangan yang lebih baik daripada pasangannya. Masukkanlah dia ke syurga dan lindungilah dia daripada azab kubur dan azab neraka.',
    nota: 'Untuk jenazah perempuan, gantikan dhamir “hu” dengan “hā” (lahā, warḥamhā…).',
    sumber: 'Riwayat Muslim (no. 963), daripada ‘Auf bin Malik r.a.',
    status: 'sahih'
  },
  {
    id: 'mati-lihayyina',
    kategori: 'Untuk si mati',
    tajuk: 'Doa untuk yang hidup & yang telah pergi',
    ar: H.jenazah2,
    rumi: 'Allāhummaghfir liḥayyinā wa mayyitinā, wa syāhidinā wa ghā’ibinā, wa ṣaghīrinā wa kabīrinā, wa dhakarinā wa unthānā…',
    ms: 'Ya Allah, ampunilah orang yang masih hidup dan yang telah meninggal dunia dalam kalangan kami, yang hadir dan yang tiada, yang kecil dan yang besar, lelaki dan perempuan. Ya Allah, sesiapa yang Engkau hidupkan dalam kalangan kami, hidupkanlah dia di atas Islam; dan sesiapa yang Engkau wafatkan, wafatkanlah dia dalam iman. Ya Allah, janganlah Engkau halang kami daripada pahalanya dan janganlah Engkau sesatkan kami selepas pemergiannya.',
    sumber: 'Riwayat Abu Dawud (no. 3201), al-Tirmizi (no. 1024) dan Ibn Majah (no. 1498), daripada Abu Hurairah r.a.',
    status: 'sahih'
  },
  {
    id: 'mati-ziarah-kubur',
    kategori: 'Untuk si mati',
    tajuk: 'Ziarah kubur',
    ar: H.ziarah_kubur,
    rumi: 'As-salāmu ‘alaikum ahlad-diyāri minal-mu’minīna wal-muslimīn, wa innā in syā’allāhu bikum lāḥiqūn, wa yarḥamullāhul-mustaqdimīna minnā wal-musta’khirīn, as’alullāha lanā wa lakumul-‘āfiyah',
    ms: 'Salam sejahtera ke atas kamu wahai penghuni kubur daripada kalangan orang beriman dan orang Islam. Insya-Allah kami pasti akan menyusuli kamu. Semoga Allah merahmati mereka yang terdahulu dan yang terkemudian dalam kalangan kita. Aku memohon kepada Allah keselamatan untuk kami dan kamu.',
    sumber: 'Riwayat Muslim (no. 974, daripada ‘A’isyah r.a.; no. 975, daripada Buraidah r.a.)',
    status: 'sahih'
  },
  ada('doa-ibubapa-1', 'Untuk si mati', { status: 'quran', nota: 'Boleh dibaca untuk ibu bapa yang masih hidup atau telah meninggal dunia.' })
];

export const NOTA_DOA =
  'Teks Arab doa daripada hadis disalin daripada Hisnul Muslim; nombor hadis mengikut penomboran lazim. Doa berlabel “Susunan ulama” bukan lafaz Nabi SAW tetapi harus diamalkan kerana isinya baik. Transliterasi rumi sekadar panduan — belajarlah sebutan sebenar daripada guru.';
