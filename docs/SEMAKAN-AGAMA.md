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

## C. Tidak dijana oleh aplikasi
- Waktu solat (diambil terus daripada JAKIM e-Solat; tiada pengiraan sendiri).
- Fatwa (aplikasi hanya memaut ke Pejabat Mufti WP; tiada jawapan hukum dijana automatik).
- Pautan video tertentu (hanya pautan **carian** saluran rasmi Mufti WP sehingga pentadbir menambah video yang disahkan).
