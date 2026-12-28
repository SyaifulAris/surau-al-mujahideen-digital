# Senarai Kandungan yang Memerlukan Semakan Agama

Semua kandungan agama terbina dalam aplikasi dilabel **"Menunggu semakan"** sehingga disemak oleh ustaz/AJK agama surau atau pihak berautoriti. Selepas semakan, versi muktamad boleh dimasukkan melalui Portal Pentadbir (contoh: **Semakan Hadis 40**), yang akan dilabel "Disemak surau".

## A. Teks yang diambil daripada sumber terbuka (semak ketepatan paparan)
| Kandungan | Sumber | Fail |
|---|---|---|
| Teks Arab 42 Hadis 40 Imam Nawawi (termasuk sanad & catatan riwayat) | hadith-api (fawazahmed0), edisi `ara-nawawi` | `src/data/hadis40-ar.json` |
| Teks Arab al-Fatihah, Ayat al-Kursi, al-Ikhlas, al-Falaq, an-Nas, 17:24, 14:41, 21:87, 3:173, 2:201, 20:114 | Tanzil *Quran Simple* (quran-api) | `src/data/bacaanSolat.ts`, `src/data/zikirDoa.ts` |
| Terjemahan ayat al-Quran | Tafsir Pimpinan ar-Rahman (Basmeih) melalui quran-api | sama |
| Teks Uthmani 39 contoh ayat Tajwid (hukum mad) + audio perkataan | Quran.com API v4; audio ayat Syeikh Al-Husary (EveryAyah.com) — semua URL audio disahkan wujud | `src/data/tajwid-ayat.json` |

## B. Draf kerja pembangun — PERLU disemak
1. **Terjemahan Bahasa Melayu 42 Hadis 40**, tema, pengajaran, contoh aplikasi dan kuiz (`src/data/hadis40.ts`). Perhatian khusus: Hadis 8, 14, 28 (nota konteks), 38, 41 (status sanad — al-Nawawi: hasan sahih; Ibn Rajab: lemah).
2. **Lafaz bacaan solat** selain al-Fatihah: doa iftitah (gabungan lafaz lazim Malaysia), bacaan rukuk, iktidal, sujud, duduk antara dua sujud, tasyahhud (riwayat Ibn Abbas), selawat Ibrahimiyah, doa qunut, salam — **teks Arab, transliterasi dan terjemahan** (`src/data/bacaanSolat.ts`).
3. **Zikir & doa daripada hadis** — teks Arab, transliterasi, terjemahan, bilangan dan nombor rujukan hadis (Muslim 591, 597, 713, 2723, 2137, 2691/Bukhari 6405, Bukhari 6306, 6307, 6312, 3370, Abu Dawud 5088, 5082, 3767, 4023, Tirmidhi 3388, 3575, 1858, 3458, 3383, Ibn Hibban) (`src/data/zikirDoa.ts`).
4. **28 topik Panduan Solat** (`src/data/panduanSolat.ts`), terutamanya:
   - Jarak musafir "lebih kurang 81 km" (sahkan angka rasmi yang diguna pakai JAWI/Mufti WP).
   - Kedudukan kerusi dalam saf; saf kanak-kanak (khilaf); istikhlaf; jamak kerana hajat (khilaf).
   - Bacaan "Subḥāna man lā yanāmu wa lā yashū" dalam sujud sahwi.
5. **Hadis sedekah** pada halaman Infak (Muslim 2588, Muslim 1631).
6. **Permainan:** penilaian afdal/sah/tidak sah dalam *Jom Betulkan Saf*; 12 senario *Apa Perlu Saya Buat?*; 60 soalan *Kuiz Islam Harian*; item *Detektif Kesilapan*; pasangan *Memori Islam*; langkah *Susun Wuduk/Solat* (`src/data/permainan.ts`, `src/data/kuiz.ts`).
7. **Kuiz Video Interaktif** — 7 soalan berdasarkan video sebenar surau (`src/data/videoKuiz.ts`), termasuk rujukan Sahih al-Bukhari bab mendahulukan kanan ketika masuk masjid.
8. Nota khilaf (qunut Subuh, lafaz niat, sentuhan kulit membatalkan wuduk, "Sayyidina" dalam selawat).

### Al-Quran & Tazkirah (`src/data/quran.ts`)
- **Ringkasan & tema 114 surah** ditulis untuk aplikasi ini — perlu disemak ustaz (terutama kenyataan kelebihan surah: al-Kahfi pada hari Jumaat, as-Sajdah & al-A‘la dalam solat, al-Mulk pada waktu malam, al-Ikhlas menyamai sepertiga al-Quran).
- **29 ayat pilihan + tazkirah & pengajaran** — teks Arab Rasm Uthmani daripada Quran.com API (tersimpan dalam `quran-data.json`); rujukan hadis: Muslim 395, 810; al-Bukhari 645, 2311.
- **Al-Quran Lengkap**: teks & terjemahan Abdullah Muhammad Basmeih dimuatkan terus daripada Quran.com API semasa dibaca (sandaran: api.alquran.cloud) — aplikasi tidak menyimpan atau mengubah teks terjemahan.
- Klasifikasi Makkiyyah/Madaniyyah dan nama maksud surah mengikut Quran.com (beberapa nama maksud dibetulkan: at-Taubah, Taha, Ghafir, al-Masad).

### Permainan Jejak Sirah (`src/data/sirah.ts`)
- Fakta 25 nabi & rasul, sirah Nabi Muhammad ﷺ (Makkah & Madinah) dan 21 sahabat/sahabiah; ±50 soalan tulisan tangan, 7 kenyataan Betul/Salah, 13 set garis masa.
- **82 rujukan ayat al-Quran telah disemak automatik** (kata kunci Arab wujud dalam ayat yang dirujuk). Rujukan hadis (nombor Sahih al-Bukhari/Muslim/al-Tirmizi) dan kitab sirah perlu disahkan oleh ustaz.
- Perhatian khusus: anak yang hendak disembelih (Nabi Ismail — pandangan majoriti), "Israil" = Nabi Yaakub (tafsir), urutan zaman dalam soalan garis masa, umur Nabi ﷺ ketika berkahwin (25 tahun) dan tempoh dakwah sembunyi (±3 tahun).

### Tajwid: Hukum Mad (`src/data/tajwid.ts`)
- 16 hukum mad (riwayat Hafs 'an 'Asim, toriq al-Syatibiyyah): takrif, cara kenal dalam mushaf, cara bacaan, kadar harakat, nota pengecualian dan penerangan setiap contoh.
- Perlu disemak oleh guru Al-Quran bertauliah, terutamanya kadar harakat (mad jaiz munfasil 4/5, mad 'arid 2/4/6, huruf 'ain 4/6), pengecualian mad silah (25:69, 39:7) dan bacaan tashil bagi mad farqi / ءَآلْـَٔـٰنَ.

### Surah Pilihan (`src/data/surahPilihan.ts`)
- 15 surah/ayat lazim diamalkan (al-Fatihah, al-Baqarah, 2 ayat akhir al-Baqarah, 10 ayat akhir Ali ‘Imran, al-Kahfi, Yasin, as-Sajdah, ar-Rahman, al-Waqi‘ah, al-Mulk, al-Insan, al-A‘la, al-Kafirun, al-Ikhlas, al-Mu‘awwidzatain) dengan amalan (bila dibaca) dan kelebihan berserta nombor hadis.
- Setiap kelebihan dilabel **status**: al-Quran / sahih / hasan / **dhaif** / pandangan ulama. Semak terutama: kelebihan **Yasin** dan **al-Waqi‘ah** (dilabel dhaif dengan nota bahawa ulama membenarkan beramal dengan hadis dhaif untuk fadha’il), ar-Rahman (riwayat al-Tirmizi 3291), al-Mulk (al-Tirmizi 2891, hasan).

### Doa Pilihan (`src/data/doaPilihan.ts`, `src/data/hisn-doa.json`)
- 9 kategori: selepas solat, surau & azan, tandas & wuduk, rumah & perjalanan, majlis & ukhuwah, awal & akhir tahun, kesusahan & sakit, puasa & hujan, untuk si mati.
- Teks Arab doa hadis diambil daripada **Hisnul Muslim** (hisnmuslim.com) dan halaman Pejabat Mufti WP; transliterasi rumi & terjemahan Melayu ditulis untuk aplikasi ini — **perlu disemak**.
- Doa yang **disusun ulama** (bukan lafaz hadis) dilabel "Susunan ulama": **Doa Rabitah** (al-Ma’thurat, Hasan al-Banna), **Doa Akhir Tahun & Awal Tahun** (amalan Nusantara; teks merujuk NU Online/Maslakul Akhyar). Semak ejaan baris kedua-dua doa ini dan nota bahawa ia tidak warid daripada Nabi ﷺ.
- Doa ketika hujan dan berbuka puasa (“Dhahaba al-ẓama’…” — Abu Dawud 2357). Doa qunut (Abu Dawud 1425) dimuatkan dalam halaman Solat Witir.

### Bacaan Tahlil (`src/data/tahlil.ts`, `src/data/ilmu-ayat.json`)
- 27 langkah mengikut susunan tahlil lazim di Nusantara (Majmu‘ Syarif / NU Online): al-Fatihah, 3 Qul + tahlil-takbir, awal al-Baqarah, 2:163, Ayat al-Kursi, 2:284–286, *irhamna* ×7, Hud 73, al-Ahzab 33 & 56, selawat, *hasbunallah*, istighfar, *lā ilāha illallāh* ×100, syahadah, tasbih, al-Fatihah, dan **doa arwah** (teks NU tahlil ringkas, ejaan dibetulkan).
- Teks ayat al-Quran: Rasm Uthmani daripada Quran.com (terjemahan Basmeih); ayat yang dibaca sebahagian (Hud 73, al-Ahzab 33, Ali ‘Imran 173, al-Anfal 40, al-Baqarah 201) ditanda "sebahagian".
- **Perlu disemak imam surau**: susunan & bilangan ulangan supaya sama dengan amalan surau, dan doa arwah (boleh digantikan dengan teks yang diguna imam).

### Solat Sunat Pilihan (`src/data/solatSunat.ts`)
- 14 solat: tahiyyatul masjid, rawatib, dhuha, tahajjud, witir, taubat, hajat, istikharah, tasbih, gerhana (kusuf/khusuf), tarawih, hari raya, istisqa’, sunat wuduk — setiap satu dengan hukum, waktu, bilangan rakaat, lafaz niat (rumi + maksud), langkah, doa, dalil dan rujukan.
- Rujukan utama: **Panduan Qiamullail JAKIM** (tahajjud, hajat, taubat, tasbih, witir), **Panduan Solat Tarawih JAKIM**, Pejabat Mufti WP (dhuha, istikharah, hajat, tasbih, gerhana, hari raya, waktu larangan, lafaz niat).
- Ditanda **khilaf/dhaif**: hadis solat hajat (Ibn Majah 1384) dan solat tasbih (riwayat Abu Dawud, Ibn Majah & al-Tirmizi — dinilai hasan oleh sebahagian ulama, dhaif oleh yang lain; dilabel dhaif dengan nota khilaf); lafaz niat (sunat menurut mazhab Syafie).
- Sengaja **tidak dimasukkan** kerana tiada sumber muktamad yang disemak: doa dhuha versi panjang, solat awwabin, senarai tawassul wali dalam tahlil.

### Puasa & Ramadan (`src/data/puasa.ts`, `puasa-ayat.json`, `puasa-doa.json`)
- **Sejarah**: makna puasa, peringkat pensyariatan (‘Asyura → Syaaban 2H dengan pilihan fidyah → mansuh → keringanan waktu malam 2:187), 9 kali Ramadan Nabi SAW, peristiwa Ramadan (Nuzul al-Quran, Badar, zakat fitrah, Fathu Makkah, Lailatul Qadar). Dalil: al-Bukhari 1131, 2002, 2004, 4507, 1915; al-Nawawi (al-Majmu‘); Jabatan Mufti Pulau Pinang.
- **Ayat**: al-Baqarah 183–187, al-Qadr 1–5, al-‘Alaq 1–5 (Quran.com, Basmeih) — tazkirah ringkas ditulis untuk aplikasi.
- **Tatacara & niat**: syarat wajib/sah, rukun, 8 pembatal (Mufti WP Irsyad #111), perkara tidak membatalkan, rukhsah, kaffarah (al-Bukhari 1936). Lafaz niat harian dan niat sebulan (pandangan Maliki, sebagai berjaga-jaga) — **semak baris Arab niat**.
- **Sunat & doa**: sahur, melewatkan sahur, menyegerakan berbuka, berbuka dengan kurma, menjaga lidah dll. Doa: sambut Ramadan (doa salaf — dilabel susunan ulama), anak bulan, berbuka “Allāhumma laka ṣumtu” (**mursal/daif**, dibenarkan menurut Mufti WP Irsyad #289), “Dhahabaẓ-ẓama’u”, doa Lailatul Qadar.
- **Kelebihan & amalan**: hadis sahih/hasan sahaja dengan nombor hadis.
- **Tarawih (amalan Malaysia)**: bacaan bilal sebelum mula, selepas setiap 2 rakaat (set “Faḍlan minallāh” / “Subḥānal-malikil-ma‘būd”), doa imam selepas setiap 4 rakaat, sebutan Khulafa’ al-Rasyidin, seruan witir, **Doa Kamilin**, tahlil dan doa selepas witir — **disalin daripada teks bergambar Panduan Solat Sunat Tarawih JAKIM (cetakan 2009), perlu disemak imam/bilal surau**. Dalam Doa Kamilin, cetakan JAKIM tertulis “fī hādhihil-lailah…”; aplikasi menggunakan lafaz lazim “fī hādhasy-syahrisy-syarīfil-mubārak”.

### Qurban, Haji & Zulhijjah (`src/data/qurban.ts`, `qurban-ayat.json`, `qurban-doa.json`)
- **Zulhijjah**: bulan haram (at-Taubah 36; al-Bukhari 3197), kelebihan 10 hari (al-Bukhari 969; Ibn Hibban 3853), hari Arafah (Muslim 1162, 1348), hari al-Nahr (Abu Dawud 1765), hari Tasyriq (Muslim 1141); amalan 10 hari (Ahmad 5446 — dilabel hasan; puasa 1–9 Zulhijjah Abu Dawud 2437 — dilabel hasan); puasa Arafah ikut tarikh Malaysia (Mufti WP #61); nota hadis palsu fadhilat harian (Irsyad al-Hadith #401).
- **Takbir raya**: lafaz lazim mazhab Syafie — **semak** dengan lafaz yang dibaca di surau. Waktu takbir mursal/muqayyad mengikut al-Fiqh al-Manhaji.
- **Qurban**: hukum (sunat muakkad & kifayah — Mufti WP #23, #39, #49), umur haiwan (al-Kafi #1357; al-Fiqh al-Manhaji), 7 bahagian (Muslim 1318), 4 kecacatan (Abu Dawud 2802), waktu (Mufti WP #15, #91), larangan kuku/rambut (Muslim 1977; #66), wakalah (#14), agihan (#23, #27), larangan jual/upah (al-Bukhari 1717; Muslim 1317). Hadis kelebihan korban al-Tirmizi 1493 dilabel **daif**. Contoh lafaz niat & akad wakalah dalam bahasa Melayu ditulis untuk aplikasi — **perlu disemak**.
- **Haji & umrah**: rukun & wajib haji mengikut Nota KAH Tabung Haji 1446H; jenis haji; perjalanan 8–13 Zulhijjah (ringkasan umum); talbiyah, doa Rukun Yamani & doa Arafah (Hisnul Muslim).
- **Platform qurban**: senarai penyedia (TH, Maybank Islamic MyQurban, Bank Rakyat Tabung Qurban, Agrobank Agro Korban-i, EZ Qurban, QurbanAid, IKHLAS, MyQurbani) disemak 26 Disember 2026 daripada laman rasmi & laporan media — **bukan pengesahan atau saranan surau**; harga/tarikh tutup berubah setiap tahun dan perlu dikemas kini menjelang Zulhijjah.

### Tarikh Penting Islam & Arah Kiblat (`src/data/tarikhPenting.ts`, `src/data/takwimHijri.ts`, `src/utils/kiblat.ts`)
- Tarikh Masihi dikira daripada takwim Hijrah JAKIM e-Solat (WLY01); 2026–2027 disemak sama dengan e-Solat dan jadual cuti umum 2027. Skrip `scripts/fetch-takwim-hijri.mjs` mengemas kini data setiap minggu. Di luar julat data, tarikh ditanda "anggaran".
- Ringkasan & amalan setiap peristiwa (Maal Hijrah, ‘Asyura, Maulidur Rasul, Awal Rejab, Israk & Mikraj, Nisfu Syaaban, Ramadan, Nuzul al-Quran, 10 malam akhir, Aidilfitri, 10 Zulhijjah, Arafah, Aidiladha) — draf pembangun; dalil diberi nombor riwayat dan rujukan Mufti WP (al-Kafi #728, #731; Irsyad al-Hadith #3, #70; Bayan Linnas #80). **Semak:** status hasan bagi hadis Nisfu Syaaban (Ibn Majah 1390, al-Nasa’i 2357) dan pemilihan pendapat tarikh Israk Mikraj/Maulid/Nuzul.
- Istiwa A‘zam: 28 Mei & 16 Julai (27 Mei & 15 Julai tahun lompat), masa anggaran ikut pengumuman JAKIM 2026 — kemas kini masa tepat setiap tahun.
- Arah kiblat dikira dengan formula azimut bulatan agung ke Kaabah (21.4225° U, 39.8262° T); semakan: Ipoh 291°54′ (sama dengan Jabatan Mufti Perak), KL ≈ 292.5°. Aplikasi menasihati pengguna supaya tidak mengubah kiblat masjid/surau berdasarkan aplikasi.

## C. Tidak dijana oleh aplikasi
- Waktu solat (diambil terus daripada JAKIM e-Solat; tiada pengiraan sendiri).
- Fatwa (aplikasi hanya memaut ke Pejabat Mufti WP; tiada jawapan hukum dijana automatik).
- Pautan video tertentu (hanya pautan **carian** saluran rasmi Mufti WP sehingga pentadbir menambah video yang disahkan).
