import type { PanduanTopic, SourceRef } from '../types';

// Kandungan berpandukan pandangan muktamad Mazhab Syafie yang lazim diamalkan di Malaysia.
// STATUS: MENUNGGU SEMAKAN oleh pihak berautoriti agama / ustaz bertauliah surau.

const MANHAJI: SourceRef = { label: 'Al-Fiqh al-Manhaji ‘ala Mazhab al-Imam al-Syafi‘i' };
const TAQRIB: SourceRef = { label: 'Matan al-Ghayah wa al-Taqrib (Abu Syuja‘)' };
const IRSYAD: SourceRef = { label: 'Pejabat Mufti Wilayah Persekutuan — Irsyad Hukum', url: 'https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum' };
const ALKAFI: SourceRef = { label: 'Pejabat Mufti Wilayah Persekutuan — Al-Kafi li al-Fatawi', url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi' };

export const KATEGORI_PANDUAN = {
  asas: { label: 'Asas Solat', emoji: '🕌', warna: 'emerald' },
  jemaah: { label: 'Solat Berjemaah', emoji: '🤝', warna: 'navy' },
  masalah: { label: 'Permasalahan Harian', emoji: '💡', warna: 'gold' }
} as const;

export const PANDUAN_SOLAT: PanduanTopic[] = [
  // ——————————— ASAS SOLAT ———————————
  {
    id: 'syarat-wajib',
    kategori: 'asas',
    tajuk: 'Syarat Wajib Solat',
    ringkasan: 'Syarat yang menjadikan seseorang itu wajib menunaikan solat fardu.',
    poin: [
      'Islam.',
      'Baligh (cukup umur).',
      'Berakal.',
      'Suci daripada haid dan nifas (bagi wanita).',
      'Kanak-kanak disuruh solat ketika berumur 7 tahun dan dididik dengan tegas (tanpa mencederakan) pada umur 10 tahun — riwayat Abu Dawud.'
    ],
    sumber: [MANHAJI, TAQRIB],
    videoQuery: 'syarat wajib solat',
    kuiz: [{ soalan: 'Manakah BUKAN syarat wajib solat?', pilihan: ['Memiliki sejadah', 'Islam', 'Baligh', 'Berakal'], jawapan: 0, huraian: 'Sejadah bukan syarat wajib solat. Syarat wajib ialah Islam, baligh, berakal dan suci daripada haid serta nifas.' }]
  },
  {
    id: 'syarat-sah',
    kategori: 'asas',
    tajuk: 'Syarat Sah Solat',
    ringkasan: 'Perkara yang mesti dipenuhi supaya solat itu sah.',
    poin: [
      'Suci daripada hadas kecil dan hadas besar.',
      'Suci badan, pakaian dan tempat solat daripada najis.',
      'Menutup aurat.',
      'Menghadap kiblat.',
      'Telah masuk waktu solat.',
      'Mengetahui kefarduan solat dan tidak menganggap perkara fardu sebagai sunat.'
    ],
    sumber: [MANHAJI, TAQRIB],
    videoQuery: 'syarat sah solat',
    kuiz: [{ soalan: 'Solat Zohor yang dilakukan sebelum masuk waktu Zohor adalah…', pilihan: ['Tidak sah', 'Sah', 'Makruh sahaja', 'Sunat'], jawapan: 0, huraian: 'Masuk waktu ialah syarat sah solat. Semak waktu solat rasmi JAKIM di halaman Utama.' }]
  },
  {
    id: 'rukun-solat',
    kategori: 'asas',
    tajuk: 'Rukun Solat (13)',
    ringkasan: 'Rukun ialah bahagian solat yang wajib dilakukan. Jika tertinggal, solat tidak sah melainkan diganti mengikut kaedahnya.',
    poin: [
      '1. Niat.',
      '2. Takbiratul ihram.',
      '3. Berdiri bagi yang mampu (solat fardu).',
      '4. Membaca al-Fatihah pada setiap rakaat.',
      '5. Rukuk dengan tomakninah.',
      '6. Iktidal dengan tomakninah.',
      '7. Sujud dua kali dengan tomakninah.',
      '8. Duduk antara dua sujud dengan tomakninah.',
      '9. Duduk tahiyat akhir.',
      '10. Membaca tasyahhud akhir.',
      '11. Berselawat ke atas Nabi SAW dalam tahiyat akhir.',
      '12. Memberi salam yang pertama.',
      '13. Tertib (mengikut susunan).'
    ],
    khilaf: 'Sebahagian kitab mengira tomakninah sebagai rukun berasingan sehingga bilangannya menjadi lebih banyak. Perbezaan ini hanya cara mengira, bukan perbezaan amalan.',
    sumber: [MANHAJI, TAQRIB],
    videoQuery: 'rukun solat',
    kuiz: [{ soalan: 'Apakah maksud tomakninah?', pilihan: ['Diam seketika sehingga anggota tetap pada kedudukannya', 'Membaca dengan kuat', 'Bergerak dengan pantas', 'Menutup mata'], jawapan: 0, huraian: 'Tomakninah ialah tenang seketika (sekadar tempoh menyebut "Subhanallah") selepas bergerak, sehingga anggota tetap pada kedudukannya.' }]
  },
  {
    id: 'pembatal-solat',
    kategori: 'asas',
    tajuk: 'Perkara yang Membatalkan Solat',
    ringkasan: 'Perbuatan atau keadaan yang menyebabkan solat terbatal.',
    poin: [
      'Berhadas (contoh: terbatal wuduk).',
      'Terkena najis yang tidak dimaafkan dan tidak segera dibuang.',
      'Terbuka aurat dan tidak segera ditutup.',
      'Bercakap dengan sengaja walaupun dua huruf, atau satu huruf yang memberi faham.',
      'Makan atau minum.',
      'Bergerak banyak (tiga pergerakan besar berturut-turut) tanpa keperluan.',
      'Berpaling dada daripada kiblat.',
      'Menambah rukun fi‘li (perbuatan) dengan sengaja.',
      'Berniat untuk memutuskan solat.',
      'Makmum mendahului imam dua rukun fi‘li tanpa uzur.'
    ],
    sumber: [MANHAJI, TAQRIB, ALKAFI],
    videoQuery: 'perkara yang membatalkan solat',
    kuiz: [{ soalan: 'Seseorang tergaru tangannya sekali ketika solat. Solatnya…', pilihan: ['Tidak batal', 'Batal', 'Wajib diulang', 'Perlu sujud sahwi'], jawapan: 0, huraian: 'Pergerakan kecil yang sedikit tidak membatalkan solat, walaupun sebaiknya dielakkan supaya khusyuk.' }]
  },
  {
    id: 'wuduk',
    kategori: 'asas',
    tajuk: 'Wuduk',
    ringkasan: 'Bersuci daripada hadas kecil dengan membasuh dan menyapu anggota tertentu.',
    poin: [
      'Fardu wuduk (6): niat; membasuh muka; membasuh kedua-dua tangan hingga siku; menyapu sebahagian kepala; membasuh kedua-dua kaki hingga buku lali; tertib.',
      'Sunat wuduk antaranya: membaca basmalah, membasuh kedua tapak tangan, berkumur, memasukkan air ke hidung, menyapu kedua telinga, mendahulukan anggota kanan, membasuh tiga kali dan berdoa selepas wuduk.',
      'Pembatal wuduk: keluar sesuatu daripada qubul atau dubur; hilang akal (termasuk tidur yang tidak tetap punggung); bersentuh kulit lelaki dan perempuan ajnabi tanpa lapik; menyentuh kemaluan dengan perut tapak tangan tanpa lapik.'
    ],
    khilaf: 'Dalam Mazhab Syafie, bersentuhan kulit lelaki dan perempuan ajnabi membatalkan wuduk. Sebahagian mazhab lain berpandangan sebaliknya. Ini khilaf yang muktabar.',
    sumber: [MANHAJI, TAQRIB, IRSYAD],
    videoQuery: 'cara berwuduk',
    kuiz: [{ soalan: 'Berapakah bilangan fardu wuduk dalam Mazhab Syafie?', pilihan: ['6', '4', '8', '13'], jawapan: 0, huraian: 'Enam: niat, muka, tangan hingga siku, sapu sebahagian kepala, kaki hingga buku lali dan tertib.' }]
  },
  {
    id: 'tayammum',
    kategori: 'asas',
    tajuk: 'Tayammum',
    ringkasan: 'Bersuci dengan debu tanah yang suci sebagai ganti wuduk atau mandi apabila ada keuzuran.',
    poin: [
      'Sebab: tiada air; sakit yang memudaratkan jika menggunakan air; air diperlukan untuk minum.',
      'Syarat: telah masuk waktu solat; menggunakan debu tanah yang suci; telah berusaha mencari air.',
      'Fardu: niat (untuk mengharuskan solat); menyapu muka; menyapu kedua tangan hingga siku; tertib.',
      'Satu tayammum hanya untuk satu solat fardu, tetapi boleh untuk beberapa solat sunat.'
    ],
    sumber: [MANHAJI, TAQRIB],
    videoQuery: 'cara bertayammum',
    kuiz: [{ soalan: 'Bahan apakah yang digunakan untuk tayammum?', pilihan: ['Debu tanah yang suci', 'Pasir pantai yang basah', 'Kertas tisu', 'Air mawar'], jawapan: 0, huraian: 'Tayammum menggunakan debu tanah yang suci.' }]
  },
  {
    id: 'aurat',
    kategori: 'asas',
    tajuk: 'Aurat Ketika Solat',
    ringkasan: 'Menutup aurat ialah syarat sah solat.',
    poin: [
      'Lelaki: antara pusat dan lutut. Disunatkan memakai pakaian yang kemas dan menutup bahu.',
      'Wanita: seluruh badan kecuali muka dan kedua tapak tangan (luar dan dalam).',
      'Pakaian mestilah tidak jarang sehingga menampakkan warna kulit.',
      'Wanita perlu memastikan dagu dan bahagian bawah dagu tertutup, serta kaki tertutup (termasuk tapak kaki).'
    ],
    sumber: [MANHAJI, IRSYAD],
    videoQuery: 'aurat ketika solat',
    kuiz: [{ soalan: 'Aurat lelaki ketika solat ialah…', pilihan: ['Antara pusat dan lutut', 'Seluruh badan', 'Kepala sahaja', 'Tangan sahaja'], jawapan: 0, huraian: 'Aurat lelaki ialah antara pusat dan lutut.' }]
  },
  {
    id: 'niat',
    kategori: 'asas',
    tajuk: 'Niat Solat',
    ringkasan: 'Niat ialah tujuan di dalam hati yang dihadirkan serentak dengan takbiratul ihram.',
    poin: [
      'Unsur niat solat fardu: qasad (sengaja melakukan), ta‘arrudh (menyatakan fardu) dan ta‘yin (menentukan solat, contoh: Zohor).',
      'Tempat niat ialah di dalam hati.',
      'Melafazkan niat (seperti "Usolli…") sebelum takbir adalah sunat di sisi Mazhab Syafie untuk membantu hati, bukan wajib.'
    ],
    khilaf: 'Sebahagian ulama tidak menganjurkan lafaz niat. Dalam Mazhab Syafie ia sunat. Kedua-dua amalan tidak menjejaskan sahnya solat selagi niat ada di dalam hati.',
    sumber: [MANHAJI, IRSYAD],
    videoQuery: 'niat solat',
    kuiz: [{ soalan: 'Di manakah tempat niat?', pilihan: ['Di dalam hati', 'Di lidah sahaja', 'Ditulis di kertas', 'Tidak perlu niat'], jawapan: 0, huraian: 'Niat di dalam hati. Lafaz di lidah sunat untuk membantu hati.' }]
  },
  // ——————————— SOLAT BERJEMAAH ———————————
  {
    id: 'imam-makmum-dua',
    kategori: 'jemaah',
    tajuk: 'Imam dan Seorang Makmum Lelaki',
    ringkasan: 'Kedudukan apabila solat berjemaah berdua.',
    poin: [
      'Makmum berdiri di sebelah kanan imam.',
      'Disunatkan makmum berundur sedikit ke belakang supaya tidak sebaris tepat dengan imam.',
      'Jika makmum berdiri di sebelah kiri, sunat imam memindahkannya ke kanan — sebagaimana Nabi SAW memindahkan Ibn Abbas r.a. dari kiri ke kanan baginda (riwayat al-Bukhari dan Muslim).',
      'Tumit makmum tidak boleh berada di hadapan tumit imam; jika berlaku, solat makmum tidak sah.'
    ],
    sumber: [{ label: 'Sahih al-Bukhari & Sahih Muslim — hadis Ibn Abbas r.a.' }, MANHAJI],
    videoQuery: 'kedudukan makmum seorang',
    ilustrasi: 'saf2',
    kuiz: [{ soalan: 'Di manakah makmum lelaki berdiri jika hanya berdua dengan imam?', pilihan: ['Di kanan imam, sedikit ke belakang', 'Di kiri imam', 'Di hadapan imam', 'Jauh di saf belakang'], jawapan: 0, huraian: 'Sunat berdiri di kanan imam dan berundur sedikit.' }]
  },
  {
    id: 'imam-makmum-tiga',
    kategori: 'jemaah',
    tajuk: 'Tiga Orang atau Lebih',
    ringkasan: 'Kedudukan apabila ada dua makmum lelaki atau lebih.',
    poin: [
      'Makmum berdiri dalam satu saf di belakang imam, dengan imam berada di tengah-tengah saf.',
      'Saf diisi dari tengah (belakang imam) ke kanan dan kiri secara seimbang, dan dirapatkan.',
      'Saf hadapan dipenuhkan dahulu sebelum memulakan saf baharu.'
    ],
    sumber: [{ label: 'Sahih Muslim — hadis Jabir r.a. tentang kedudukan makmum' }, MANHAJI],
    videoQuery: 'susunan saf solat berjemaah',
    ilustrasi: 'saf3',
    kuiz: [{ soalan: 'Dua makmum lelaki bersama seorang imam. Di manakah mereka berdiri?', pilihan: ['Di belakang imam dalam satu saf', 'Seorang di kanan, seorang di kiri sebaris imam', 'Kedua-duanya di kanan imam', 'Di hadapan imam'], jawapan: 0, huraian: 'Yang afdal, kedua-duanya berdiri di belakang imam.' }]
  },
  {
    id: 'makmum-wanita',
    kategori: 'jemaah',
    tajuk: 'Kedudukan Makmum Wanita',
    ringkasan: 'Susunan makmum wanita dalam solat berjemaah.',
    poin: [
      'Makmum wanita berdiri di belakang imam lelaki walaupun hanya seorang (contohnya isteri bersama suami).',
      'Jika ada makmum lelaki dan wanita: lelaki di kanan imam (atau di saf hadapan), wanita di saf belakang — berdasarkan hadis Anas r.a. riwayat Muslim.',
      'Jika wanita mengimamkan wanita, imam wanita berdiri di tengah-tengah saf pertama, bukan di hadapan.',
      'Saf wanita yang paling baik ialah saf paling belakang apabila bersolat bersama jemaah lelaki (riwayat Muslim).'
    ],
    sumber: [{ label: 'Sahih Muslim — hadis Anas r.a. dan hadis saf' }, MANHAJI],
    videoQuery: 'kedudukan makmum wanita',
    ilustrasi: 'safWanita',
    kuiz: [{ soalan: 'Suami mengimamkan isterinya. Di manakah isteri berdiri?', pilihan: ['Di belakang suami', 'Di sebelah kanan suami', 'Di sebelah kiri suami', 'Di hadapan suami'], jawapan: 0, huraian: 'Makmum wanita berdiri di belakang imam lelaki.' }]
  },
  {
    id: 'saf-kanak',
    kategori: 'jemaah',
    tajuk: 'Kedudukan Saf Kanak-kanak',
    ringkasan: 'Cara menyusun kanak-kanak dalam saf.',
    poin: [
      'Susunan yang disunatkan dalam Mazhab Syafie: lelaki dewasa, kemudian kanak-kanak lelaki, kemudian wanita.',
      'Jika hanya seorang kanak-kanak lelaki, dia boleh berdiri dalam saf lelaki dewasa untuk melengkapkan saf.',
      'Kanak-kanak yang telah berada di saf hadapan tidak semestinya dipindahkan ke belakang; ramai ulama berpandangan dia tidak perlu dialihkan.',
      'Ibu bapa perlu memantau anak-anak supaya tidak mengganggu jemaah lain.'
    ],
    khilaf: 'Ulama berbeza pendapat tentang memindahkan kanak-kanak yang datang awal ke saf belakang. Uruskan dengan hikmah supaya kanak-kanak terus mencintai surau.',
    sumber: [MANHAJI, IRSYAD],
    videoQuery: 'saf kanak-kanak',
    ilustrasi: 'safKanak',
    kuiz: [{ soalan: 'Susunan saf yang disunatkan ialah…', pilihan: ['Lelaki dewasa, kanak-kanak lelaki, wanita', 'Wanita, kanak-kanak, lelaki', 'Kanak-kanak di hadapan imam', 'Tiada susunan'], jawapan: 0, huraian: 'Lelaki dewasa, kanak-kanak lelaki, kemudian wanita.' }]
  },
  {
    id: 'masbuk',
    kategori: 'jemaah',
    tajuk: 'Makmum Masbuk',
    ringkasan: 'Makmum yang tidak sempat membaca al-Fatihah dengan sempurna bersama imam.',
    poin: [
      'Masbuk ialah makmum yang tidak sempat berdiri bersama imam dalam kadar membaca al-Fatihah yang sederhana.',
      'Jika masbuk sempat rukuk bersama imam dengan tomakninah, dia dikira mendapat rakaat tersebut.',
      'Masbuk mengikut imam dan menyempurnakan rakaat yang tertinggal selepas imam memberi salam.',
      'Rakaat yang didapati bersama imam dikira sebagai rakaat awal bagi masbuk.'
    ],
    sumber: [MANHAJI, ALKAFI],
    videoQuery: 'makmum masbuk',
    kuiz: [{ soalan: 'Masbuk sempat rukuk bersama imam dengan tomakninah. Rakaat itu…', pilihan: ['Dikira untuknya', 'Tidak dikira', 'Perlu diulang dua kali', 'Membatalkan solat'], jawapan: 0, huraian: 'Sempat rukuk bersama imam dengan tomakninah dikira mendapat rakaat.' }]
  },
  {
    id: 'muwafiq',
    kategori: 'jemaah',
    tajuk: 'Makmum Muwafiq',
    ringkasan: 'Makmum yang sempat berdiri bersama imam dalam kadar membaca al-Fatihah yang sederhana.',
    poin: [
      'Muwafiq wajib menghabiskan bacaan al-Fatihah.',
      'Jika ketinggalan kerana bacaan yang lambat, dia diberi keuzuran sehingga tiga rukun panjang.',
      'Makmum tidak boleh mendahului imam dalam pergerakan.'
    ],
    sumber: [MANHAJI],
    videoQuery: 'makmum muwafiq',
    kuiz: [{ soalan: 'Makmum muwafiq wajib…', pilihan: ['Menghabiskan al-Fatihah', 'Meninggalkan al-Fatihah', 'Mendahului imam', 'Membaca surah panjang'], jawapan: 0, huraian: 'Muwafiq sempat berdiri bersama imam, maka wajib menghabiskan al-Fatihah.' }]
  },
  {
    id: 'menyertai-jemaah',
    kategori: 'jemaah',
    tajuk: 'Menyertai Solat Jemaah yang Sedang Berlangsung',
    ringkasan: 'Langkah apabila tiba ketika imam sudah memulakan solat.',
    poin: [
      'Masuk ke saf, berniat sebagai makmum dan bertakbiratul ihram dalam keadaan berdiri tegak.',
      'Terus mengikut keadaan imam (berdiri, rukuk, sujud atau duduk) dengan bertakbir intiqal.',
      'Jika imam sedang rukuk: takbiratul ihram ketika berdiri, kemudian rukuk. Jika sempat tomakninah bersama imam, rakaat itu dikira.',
      'Jika imam sedang sujud atau duduk, terus mengikutinya; rakaat itu tidak dikira tetapi mendapat pahala jemaah.',
      'Jangan berlari tergesa-gesa; datanglah dengan tenang (riwayat al-Bukhari dan Muslim).'
    ],
    sumber: [MANHAJI, { label: 'Sahih al-Bukhari & Muslim — "datanglah dengan tenang"' }],
    videoQuery: 'cara menyertai solat berjemaah',
    kuiz: [{ soalan: 'Tiba ketika imam sedang sujud. Apakah tindakan anda?', pilihan: ['Takbiratul ihram berdiri, kemudian terus sujud mengikut imam', 'Tunggu imam bangun sahaja', 'Solat sendirian di sebelah', 'Berlari ke saf hadapan'], jawapan: 0, huraian: 'Terus ikut imam selepas takbiratul ihram. Rakaat itu tidak dikira, tetapi mendapat jemaah.' }]
  },
  {
    id: 'imam-lupa-rakaat',
    kategori: 'jemaah',
    tajuk: 'Imam Terlupa Rakaat',
    ringkasan: 'Tindakan makmum apabila imam tertambah atau terkurang rakaat.',
    poin: [
      'Makmum lelaki menegur dengan menyebut "Subḥānallāh"; makmum wanita dengan menepuk belakang tapak tangan.',
      'Jika imam bangun untuk rakaat tambahan (contoh: rakaat kelima), makmum tidak mengikutinya; boleh menunggu dalam keadaan duduk tasyahhud atau berniat mufaraqah.',
      'Imam disunatkan sujud sahwi sebelum salam.'
    ],
    sumber: [MANHAJI, { label: 'Sahih al-Bukhari & Muslim — "Tasbih bagi lelaki, tepuk bagi wanita"' }],
    videoQuery: 'imam terlupa rakaat',
    kuiz: [{ soalan: 'Imam bangun ke rakaat kelima solat Zohor. Makmum yang yakin perlu…', pilihan: ['Menegur dan tidak mengikutinya', 'Mengikut sahaja', 'Terus memberi salam tanpa niat', 'Bercakap kepada imam'], jawapan: 0, huraian: 'Tegur dengan tasbih dan jangan ikut rakaat tambahan; tunggu atau mufaraqah.' }]
  },
  {
    id: 'imam-batal',
    kategori: 'jemaah',
    tajuk: 'Imam Terbatal Wuduk',
    ringkasan: 'Apa berlaku kepada solat jemaah jika imam berhadas.',
    poin: [
      'Imam wajib keluar daripada solat apabila wuduknya terbatal.',
      'Disunatkan imam menunjuk seorang makmum di belakangnya untuk menggantikannya (istikhlaf).',
      'Solat makmum tidak batal; mereka meneruskan solat di belakang imam pengganti atau secara bersendirian.'
    ],
    sumber: [MANHAJI, ALKAFI],
    videoQuery: 'imam terbatal wuduk',
    kuiz: [{ soalan: 'Jika imam terbatal wuduk, solat makmum…', pilihan: ['Tidak batal dan boleh diteruskan', 'Batal semuanya', 'Wajib diulang dari awal', 'Perlu tunggu imam kembali'], jawapan: 0, huraian: 'Solat makmum tidak batal. Imam disunatkan melantik pengganti.' }]
  },
  {
    id: 'tegur-imam',
    kategori: 'jemaah',
    tajuk: 'Cara Menegur Imam',
    ringkasan: 'Adab menegur imam ketika solat.',
    poin: [
      'Lelaki: menyebut "Subḥānallāh" dengan suara yang boleh didengar imam.',
      'Wanita: menepuk belakang tapak tangan kanan pada tapak tangan kiri.',
      'Jika imam tersilap bacaan, makmum yang berhampiran boleh membetulkan bacaan (fath) dengan beradab.',
      'Selepas solat, perbincangan dilakukan secara baik tanpa memalukan imam.'
    ],
    sumber: [{ label: 'Sahih al-Bukhari & Sahih Muslim — hadis tasbih dan tepuk' }, MANHAJI],
    videoQuery: 'cara menegur imam',
    kuiz: [{ soalan: 'Bagaimana makmum wanita menegur imam?', pilihan: ['Menepuk belakang tapak tangan', 'Bercakap', 'Batuk kuat', 'Menarik baju imam'], jawapan: 0, huraian: 'Wanita menegur dengan tepukan, lelaki dengan tasbih.' }]
  },
  {
    id: 'ganti-imam',
    kategori: 'jemaah',
    tajuk: 'Cara Menggantikan Imam (Istikhlaf)',
    ringkasan: 'Prosedur apabila imam perlu keluar daripada solat.',
    poin: [
      'Imam berundur dengan tenang dan memberi isyarat kepada makmum yang layak di belakangnya.',
      'Pengganti hendaklah seorang yang layak menjadi imam (lelaki, fasih bacaan dan memahami hukum solat).',
      'Imam pengganti meneruskan solat dari rakaat dan rukun di mana imam asal berhenti.',
      'Wakil surau digalakkan melantik imam simpanan bagi setiap waktu.'
    ],
    sumber: [MANHAJI],
    videoQuery: 'istikhlaf ganti imam',
    kuiz: [{ soalan: 'Imam pengganti meneruskan solat…', pilihan: ['Dari tempat imam asal berhenti', 'Dari rakaat pertama semula', 'Dengan solat baharu', 'Tanpa makmum'], jawapan: 0, huraian: 'Pengganti menyambung dari rakaat dan rukun imam asal.' }]
  },
  // ——————————— PERMASALAHAN HARIAN ———————————
  {
    id: 'lupa-tahiyat-awal',
    kategori: 'masalah',
    tajuk: 'Terlupa Tahiyat Awal',
    ringkasan: 'Tahiyat awal ialah sunat ab‘adh; meninggalkannya tidak membatalkan solat.',
    poin: [
      'Jika teringat sebelum sempurna berdiri, kembali duduk untuk tahiyat awal.',
      'Jika sudah berdiri tegak, teruskan solat dan jangan kembali duduk.',
      'Disunatkan sujud sahwi sebelum salam.'
    ],
    sumber: [MANHAJI, ALKAFI],
    videoQuery: 'terlupa tahiyat awal',
    kuiz: [{ soalan: 'Sudah berdiri tegak lalu teringat terlupa tahiyat awal. Tindakan?', pilihan: ['Teruskan dan sujud sahwi sebelum salam', 'Kembali duduk', 'Batalkan solat', 'Ulang dari awal'], jawapan: 0, huraian: 'Teruskan solat dan sujud sahwi.' }]
  },
  {
    id: 'lupa-rakaat',
    kategori: 'masalah',
    tajuk: 'Terlupa Bilangan Rakaat',
    ringkasan: 'Kaedah apabila ragu bilangan rakaat.',
    poin: [
      'Ambil bilangan yang yakin, iaitu bilangan yang paling sedikit.',
      'Tambah rakaat yang diragui.',
      'Sujud sahwi sebelum salam — berdasarkan hadis Abu Sa‘id al-Khudri r.a. riwayat Muslim.'
    ],
    sumber: [{ label: 'Sahih Muslim — hadis Abu Sa‘id al-Khudri r.a.' }, MANHAJI],
    videoQuery: 'ragu bilangan rakaat',
    kuiz: [{ soalan: 'Ragu sama ada sudah tiga atau empat rakaat solat Asar. Ambil…', pilihan: ['Tiga, tambah satu rakaat dan sujud sahwi', 'Empat dan terus salam', 'Ulang solat', 'Tanya orang sebelah'], jawapan: 0, huraian: 'Ambil yang yakin (paling sedikit), tambah, kemudian sujud sahwi.' }]
  },
  {
    id: 'sujud-sahwi',
    kategori: 'masalah',
    tajuk: 'Sujud Sahwi',
    ringkasan: 'Dua sujud sebelum salam untuk menampung kekurangan dalam solat. Hukumnya sunat.',
    poin: [
      'Dilakukan selepas tasyahhud akhir dan sebelum salam: sujud, duduk antara dua sujud, sujud kali kedua, kemudian salam.',
      'Sebab-sebabnya: meninggalkan sunat ab‘adh (contoh: tahiyat awal, qunut); terlupa melakukan perkara yang membatalkan jika disengajakan (contoh: tertambah rakaat); ragu bilangan rakaat; memindahkan bacaan rukun ke tempat lain.',
      'Bacaan "Subḥāna man lā yanāmu wa lā yashū" dianjurkan oleh sebahagian ulama; boleh juga dengan bacaan sujud biasa.'
    ],
    sumber: [MANHAJI, TAQRIB, ALKAFI],
    videoQuery: 'sujud sahwi',
    kuiz: [{ soalan: 'Bilakah sujud sahwi dilakukan dalam Mazhab Syafie?', pilihan: ['Selepas tasyahhud akhir, sebelum salam', 'Selepas salam', 'Sebelum al-Fatihah', 'Ketika rukuk'], jawapan: 0, huraian: 'Dalam Mazhab Syafie, sujud sahwi sebelum salam.' }]
  },
  {
    id: 'solat-sakit',
    kategori: 'masalah',
    tajuk: 'Solat Ketika Sakit',
    ringkasan: 'Solat tidak gugur selagi akal masih ada; ia dilakukan mengikut kemampuan.',
    poin: [
      'Berdiri jika mampu; jika tidak, duduk; jika tidak, berbaring mengiring ke kanan menghadap kiblat — berdasarkan hadis ‘Imran bin Husain r.a. riwayat al-Bukhari.',
      'Jika tidak mampu mengiring, berbaring terlentang dengan kaki ke arah kiblat dan kepala ditinggikan sedikit.',
      'Rukuk dan sujud dengan isyarat; sujud lebih rendah daripada rukuk.',
      'Jika sukar menggunakan air, boleh bertayammum.'
    ],
    sumber: [{ label: 'Sahih al-Bukhari — hadis ‘Imran bin Husain r.a.' }, MANHAJI, IRSYAD],
    videoQuery: 'solat ketika sakit',
    kuiz: [{ soalan: 'Pesakit tidak mampu berdiri. Bagaimana solatnya?', pilihan: ['Solat secara duduk', 'Tidak perlu solat', 'Tunggu sembuh untuk qada', 'Solat separuh sahaja'], jawapan: 0, huraian: 'Solat mengikut kemampuan: duduk jika tidak mampu berdiri.' }]
  },
  {
    id: 'solat-kerusi',
    kategori: 'masalah',
    tajuk: 'Solat di Atas Kerusi',
    ringkasan: 'Bagi yang tidak mampu berdiri atau sujud dengan sempurna.',
    poin: [
      'Jika mampu berdiri, berdirilah untuk bacaan al-Fatihah; duduk hanya bagi rukun yang tidak mampu dilakukan.',
      'Jika solat sepenuhnya secara duduk, kedudukan dalam saf diukur pada punggung yang selari dengan jemaah lain.',
      'Letakkan kerusi di hujung saf atau di tempat yang tidak mengganggu jemaah lain.',
      'Sujud dengan isyarat lebih rendah daripada rukuk; tidak perlu meja khas untuk sujud.'
    ],
    sumber: [IRSYAD, MANHAJI],
    videoQuery: 'solat atas kerusi',
    ilustrasi: 'kerusi',
    kuiz: [{ soalan: 'Bagi yang mampu berdiri tetapi tidak mampu sujud, cara terbaik ialah…', pilihan: ['Berdiri ketika mampu, duduk untuk rukun yang tidak mampu', 'Duduk sepanjang solat walaupun mampu berdiri', 'Tidak solat berjemaah', 'Solat sambil berjalan'], jawapan: 0, huraian: 'Lakukan rukun mengikut kemampuan; jangan tinggalkan berdiri jika mampu.' }]
  },
  {
    id: 'solat-musafir',
    kategori: 'masalah',
    tajuk: 'Solat Musafir',
    ringkasan: 'Kelonggaran solat bagi orang yang bermusafir.',
    poin: [
      'Jarak perjalanan sekurang-kurangnya dua marhalah (lebih kurang 81 km menurut pandangan yang lazim diguna pakai di Malaysia).',
      'Perjalanan bukan untuk tujuan maksiat.',
      'Boleh qasar dan jamak selagi tidak berniat menetap di destinasi selama empat hari penuh (tidak termasuk hari tiba dan hari keluar).',
      'Musafir yang bermakmum dengan imam yang solat penuh wajib solat penuh.'
    ],
    sumber: [MANHAJI, IRSYAD],
    videoQuery: 'solat musafir jamak qasar',
    kuiz: [{ soalan: 'Musafir solat di belakang imam yang solat empat rakaat. Dia perlu…', pilihan: ['Solat penuh empat rakaat', 'Qasar dua rakaat', 'Keluar dari jemaah', 'Solat tiga rakaat'], jawapan: 0, huraian: 'Musafir yang mengikut imam yang solat tamam wajib solat penuh.' }]
  },
  {
    id: 'jamak-qasar',
    kategori: 'masalah',
    tajuk: 'Solat Jamak dan Qasar',
    ringkasan: 'Jamak menghimpunkan dua solat dalam satu waktu; qasar memendekkan solat empat rakaat kepada dua.',
    poin: [
      'Qasar: Zohor, Asar dan Isyak sahaja (4 → 2 rakaat). Subuh dan Maghrib tidak boleh diqasar.',
      'Jamak: Zohor bersama Asar, Maghrib bersama Isyak.',
      'Jamak taqdim (dalam waktu pertama): mulakan dengan solat pertama, niat jamak dalam solat pertama, dan dilakukan berturut-turut.',
      'Jamak takhir (dalam waktu kedua): berniat untuk menjamak takhir semasa masih dalam waktu solat pertama.'
    ],
    sumber: [MANHAJI, TAQRIB, IRSYAD],
    videoQuery: 'cara solat jamak qasar',
    kuiz: [{ soalan: 'Solat manakah TIDAK boleh diqasar?', pilihan: ['Maghrib', 'Zohor', 'Asar', 'Isyak'], jawapan: 0, huraian: 'Subuh dan Maghrib tidak boleh diqasar.' }]
  },
  {
    id: 'solat-bekerja',
    kategori: 'masalah',
    tajuk: 'Solat Ketika Bekerja',
    ringkasan: 'Menjaga solat walaupun sibuk bekerja.',
    poin: [
      'Rancang waktu rehat supaya bertepatan dengan waktu solat.',
      'Pastikan pakaian kerja bersih dan menutup aurat; sediakan pakaian ganti jika perlu.',
      'Sebahagian ulama, berdasarkan hadis Ibn Abbas r.a. riwayat Muslim, mengharuskan jamak sekali-sekala kerana hajat yang sangat mendesak tanpa menjadikannya kebiasaan.',
      'Untuk situasi kerja yang khusus (contoh: petugas kesihatan, keselamatan), rujuk Pejabat Mufti atau pihak berautoriti.'
    ],
    khilaf: 'Jamak kerana hajat tanpa musafir ialah isu khilaf. Rujuk pihak berautoriti sebelum mengamalkannya.',
    sumber: [IRSYAD, ALKAFI],
    videoQuery: 'solat ketika bekerja',
    kuiz: [{ soalan: 'Tindakan terbaik bagi pekerja yang sibuk ialah…', pilihan: ['Merancang rehat mengikut waktu solat', 'Meninggalkan solat', 'Qada setiap hujung minggu', 'Jamak setiap hari tanpa sebab'], jawapan: 0, huraian: 'Rancang masa; jamak kerana hajat hanya dalam keadaan tertentu dan bukan kebiasaan.' }]
  },
  {
    id: 'solat-oku',
    kategori: 'masalah',
    tajuk: 'Solat bagi Individu dengan Keterbatasan Fizikal',
    ringkasan: 'Islam memudahkan; Allah tidak membebankan seseorang melainkan mengikut kemampuannya (al-Baqarah 2:286).',
    poin: [
      'Lakukan setiap rukun mengikut kemampuan; yang tidak mampu dilakukan dengan isyarat.',
      'Jika anggota wuduk berbalut (jabirah), sapu air di atas balutan dan basuh bahagian lain.',
      'Jika tidak mampu menggunakan air, bertayammum.',
      'Penjaga boleh membantu menghadapkan ke kiblat; jika tidak dapat, solat mengikut keadaan semasa.',
      'Rujuk ustaz atau Pejabat Mufti untuk kes khusus.'
    ],
    sumber: [{ label: 'Al-Quran, al-Baqarah 2:286' }, MANHAJI, IRSYAD],
    videoQuery: 'solat orang kurang upaya',
    kuiz: [{ soalan: 'Prinsip utama solat bagi OKU ialah…', pilihan: ['Mengikut kemampuan', 'Digugurkan sepenuhnya', 'Hanya solat Jumaat', 'Perlu sempurna seperti orang lain'], jawapan: 0, huraian: 'Allah tidak membebankan melebihi kemampuan.' }]
  }
];
