import type { QuizQuestion } from '../types';

// Bank soalan Kuiz Islam Harian. Jawapan sentiasa pada indeks yang dinyatakan; pilihan dikocok semasa paparan.
// STATUS: MENUNGGU SEMAKAN ustaz/ustazah surau.

export const KATEGORI_KUIZ = ['Rukun Islam', 'Rukun Iman', 'Sirah', 'Ibadah', 'Akhlak', 'Solat', 'Puasa', 'Hadis', 'Zikir', 'Adab di surau'] as const;

let n = 0;
const q = (category: string, level: QuizQuestion['level'], question: string, options: string[], explanation: string, source?: string): QuizQuestion => ({
  id: `k${++n}`,
  category,
  level,
  question,
  options,
  answer: 0,
  explanation,
  source
});

export const KUIZ: QuizQuestion[] = [
  // Rukun Islam
  q('Rukun Islam', 'junior', 'Berapakah bilangan Rukun Islam?', ['5', '6', '3', '10'], 'Rukun Islam ada lima.', 'Hadis 40 Imam Nawawi, no. 3'),
  q('Rukun Islam', 'junior', 'Rukun Islam yang pertama ialah…', ['Mengucap dua kalimah syahadah', 'Berpuasa', 'Menunaikan haji', 'Bersedekah'], 'Syahadah ialah asas keislaman seseorang.'),
  q('Rukun Islam', 'intermediate', 'Rukun Islam yang dilakukan lima kali sehari ialah…', ['Solat', 'Zakat', 'Haji', 'Puasa'], 'Solat fardu lima waktu sehari semalam.'),
  q('Rukun Islam', 'intermediate', 'Ibadah haji ditunaikan di…', ['Makkah', 'Kuala Lumpur', 'Madinah sahaja', 'Baitulmaqdis'], 'Haji ditunaikan di Makkah al-Mukarramah dan sekitarnya.'),
  q('Rukun Islam', 'advanced', 'Haji diwajibkan ke atas Muslim yang…', ['Berkemampuan', 'Berumur 40 tahun', 'Tinggal di Arab', 'Sudah berkahwin'], 'Haji wajib sekali seumur hidup bagi yang berkemampuan (istita‘ah).'),
  q('Rukun Islam', 'advanced', 'Zakat fitrah sebaik-baiknya dibayar…', ['Sebelum solat sunat Aidilfitri', 'Selepas hari raya ketiga', 'Pada bulan Syawal akhir', 'Bila-bila masa setahun'], 'Afdal dibayar sebelum solat sunat Aidilfitri.'),
  // Rukun Iman
  q('Rukun Iman', 'junior', 'Berapakah bilangan Rukun Iman?', ['6', '5', '4', '7'], 'Rukun Iman ada enam.', 'Hadis 40 Imam Nawawi, no. 2'),
  q('Rukun Iman', 'junior', 'Malaikat yang menyampaikan wahyu kepada para nabi ialah…', ['Jibril', 'Mikail', 'Israfil', 'Ridwan'], 'Malaikat Jibril a.s. menyampaikan wahyu.'),
  q('Rukun Iman', 'intermediate', 'Kitab Zabur diturunkan kepada Nabi…', ['Daud a.s.', 'Musa a.s.', 'Isa a.s.', 'Ibrahim a.s.'], 'Zabur kepada Nabi Daud, Taurat kepada Nabi Musa, Injil kepada Nabi Isa, al-Quran kepada Nabi Muhammad SAW.'),
  q('Rukun Iman', 'intermediate', 'Kitab Injil diturunkan kepada Nabi…', ['Isa a.s.', 'Musa a.s.', 'Daud a.s.', 'Nuh a.s.'], 'Injil diturunkan kepada Nabi Isa a.s.'),
  q('Rukun Iman', 'advanced', 'Rukun Iman yang keenam ialah beriman kepada…', ['Qada’ dan qadar', 'Hari akhirat', 'Para rasul', 'Malaikat'], 'Beriman kepada qadar baik dan buruk.', 'Hadis 40 Imam Nawawi, no. 2'),
  q('Rukun Iman', 'advanced', 'Ihsan bermaksud…', ['Menyembah Allah seolah-olah melihat-Nya', 'Bersedekah setiap hari', 'Menghafal al-Quran', 'Berpuasa sunat'], 'Jika kita tidak melihat-Nya, sesungguhnya Dia melihat kita.', 'Hadis 40 Imam Nawawi, no. 2'),
  // Sirah
  q('Sirah', 'junior', 'Nabi Muhammad SAW dilahirkan di…', ['Makkah', 'Madinah', 'Taif', 'Mesir'], 'Baginda lahir di Makkah pada Tahun Gajah.'),
  q('Sirah', 'junior', 'Siapakah nama ibu Nabi Muhammad SAW?', ['Aminah', 'Khadijah', 'Halimah', 'Fatimah'], 'Ibu baginda ialah Aminah binti Wahab.'),
  q('Sirah', 'intermediate', 'Wahyu pertama diturunkan di…', ['Gua Hira’', 'Gua Thur', 'Masjidil Haram', 'Bukit Uhud'], 'Wahyu pertama turun di Gua Hira’ — permulaan surah al-‘Alaq.'),
  q('Sirah', 'intermediate', 'Masjid pertama yang dibina oleh Nabi SAW ketika hijrah ialah…', ['Masjid Quba’', 'Masjid Nabawi', 'Masjidil Aqsa', 'Masjid Negara'], 'Masjid Quba’ dibina ketika baginda tiba di pinggir Madinah.'),
  q('Sirah', 'advanced', 'Solat fardu lima waktu difardukan pada peristiwa…', ['Isra’ dan Mikraj', 'Perang Badar', 'Fathu Makkah', 'Hijrah'], 'Solat difardukan pada malam Isra’ dan Mikraj.'),
  q('Sirah', 'advanced', 'Isteri pertama Rasulullah SAW ialah…', ['Saidatina Khadijah r.a.', 'Saidatina Aisyah r.a.', 'Saidatina Hafsah r.a.', 'Saidatina Saudah r.a.'], 'Khadijah binti Khuwailid r.a. ialah isteri pertama baginda.'),
  // Ibadah
  q('Ibadah', 'junior', 'Sebelum solat, kita perlu mengambil…', ['Wuduk', 'Makanan', 'Gambar', 'Buku'], 'Wuduk ialah syarat sah solat (suci daripada hadas kecil).'),
  q('Ibadah', 'junior', 'Air yang digunakan untuk berwuduk mestilah…', ['Air mutlak yang suci dan menyucikan', 'Air teh', 'Air kopi', 'Air sabun'], 'Hanya air mutlak boleh digunakan untuk bersuci.'),
  q('Ibadah', 'intermediate', 'Jika tiada air, kita boleh bersuci dengan…', ['Tayammum', 'Kertas', 'Minyak wangi', 'Tidak perlu bersuci'], 'Tayammum menggunakan debu tanah yang suci.'),
  q('Ibadah', 'intermediate', 'Bilakah solat Jumaat diwajibkan?', ['Ke atas lelaki Muslim yang mukallaf dan bermukim', 'Ke atas semua kanak-kanak', 'Hanya pada bulan Ramadan', 'Ke atas musafir sahaja'], 'Solat Jumaat wajib ke atas lelaki mukallaf yang bermukim dan tiada uzur.'),
  q('Ibadah', 'advanced', 'Berapakah fardu wuduk dalam Mazhab Syafie?', ['6', '4', '8', '13'], 'Niat, muka, tangan, kepala, kaki dan tertib.'),
  q('Ibadah', 'advanced', 'Satu tayammum boleh digunakan untuk…', ['Satu solat fardu', 'Semua solat sehari', 'Seminggu', 'Hanya solat sunat'], 'Satu tayammum untuk satu solat fardu, boleh beberapa solat sunat.'),
  // Akhlak
  q('Akhlak', 'junior', 'Apabila bertemu rakan, kita mengucapkan…', ['Assalamualaikum', 'Selamat tinggal', 'Tidak bercakap', 'Pergi'], 'Memberi salam menyuburkan kasih sayang.'),
  q('Akhlak', 'junior', 'Senyuman kepada saudara kita ialah…', ['Sedekah', 'Membazir', 'Tidak sopan', 'Perkara sia-sia'], '"Senyumanmu di hadapan saudaramu adalah sedekah" — riwayat al-Tirmidhi.'),
  q('Akhlak', 'intermediate', 'Jika tidak dapat berkata baik, kita hendaklah…', ['Diam', 'Menyindir', 'Mengumpat', 'Menjerit'], 'Berkata baik atau diam.', 'Hadis 40 Imam Nawawi, no. 15'),
  q('Akhlak', 'intermediate', 'Nasihat Nabi SAW yang diulang-ulang kepada seorang lelaki ialah…', ['Jangan marah', 'Banyakkan tidur', 'Kumpul harta', 'Bermain'], 'Hadis riwayat al-Bukhari.', 'Hadis 40 Imam Nawawi, no. 16'),
  q('Akhlak', 'advanced', 'Iman seseorang tidak sempurna sehingga dia…', ['Mengasihi saudaranya seperti dirinya sendiri', 'Menjadi kaya', 'Terkenal', 'Menang semua pertandingan'], 'Riwayat al-Bukhari dan Muslim.', 'Hadis 40 Imam Nawawi, no. 13'),
  q('Akhlak', 'advanced', 'Sifat yang menjadi benteng daripada perbuatan buruk ialah…', ['Malu', 'Sombong', 'Dengki', 'Malas'], 'Riwayat al-Bukhari.', 'Hadis 40 Imam Nawawi, no. 20'),
  // Solat
  q('Solat', 'junior', 'Berapa kali kita solat fardu sehari semalam?', ['5', '3', '2', '7'], 'Subuh, Zohor, Asar, Maghrib dan Isyak.'),
  q('Solat', 'junior', 'Solat Subuh ada berapa rakaat?', ['2', '3', '4', '1'], 'Subuh dua rakaat.'),
  q('Solat', 'junior', 'Solat Maghrib ada berapa rakaat?', ['3', '2', '4', '5'], 'Maghrib tiga rakaat.'),
  q('Solat', 'intermediate', 'Ketika solat kita menghadap ke arah…', ['Kiblat (Kaabah di Makkah)', 'Matahari', 'Pintu', 'Tingkap'], 'Menghadap kiblat ialah syarat sah solat.'),
  q('Solat', 'intermediate', 'Bacaan wajib pada setiap rakaat ialah surah…', ['Al-Fatihah', 'Al-Ikhlas', 'Yasin', 'An-Nas'], 'Membaca al-Fatihah ialah rukun pada setiap rakaat.'),
  q('Solat', 'advanced', 'Doa qunut dibaca ketika…', ['Iktidal rakaat kedua solat Subuh', 'Sujud pertama', 'Tahiyat akhir', 'Takbiratul ihram'], 'Dalam Mazhab Syafie, qunut Subuh pada iktidal rakaat kedua.'),
  q('Solat', 'advanced', 'Salam yang menjadi rukun ialah…', ['Salam pertama', 'Salam kedua', 'Kedua-duanya', 'Tiada'], 'Salam pertama rukun; yang kedua sunat.'),
  // Puasa
  q('Puasa', 'junior', 'Umat Islam berpuasa wajib pada bulan…', ['Ramadan', 'Syawal', 'Muharam', 'Rejab'], 'Puasa Ramadan ialah Rukun Islam.'),
  q('Puasa', 'junior', 'Makan sebelum terbit fajar untuk berpuasa dipanggil…', ['Sahur', 'Iftar', 'Moreh', 'Kenduri'], 'Bersahur sunat dan ada keberkatan.'),
  q('Puasa', 'intermediate', 'Terlupa lalu makan ketika berpuasa. Puasanya…', ['Tidak batal, teruskan puasa', 'Batal', 'Wajib qada', 'Perlu bayar fidyah'], 'Orang yang terlupa lalu makan, hendaklah meneruskan puasanya — riwayat al-Bukhari dan Muslim.', 'Hadis 40 Imam Nawawi, no. 39'),
  q('Puasa', 'intermediate', 'Lailatul Qadar dicari terutamanya pada…', ['Sepuluh malam terakhir Ramadan', 'Malam pertama Syawal', 'Hari Jumaat sahaja', 'Bulan Rejab'], 'Carilah pada sepuluh malam terakhir — riwayat al-Bukhari dan Muslim.'),
  q('Puasa', 'advanced', 'Dalam Mazhab Syafie, niat puasa Ramadan wajib dilakukan…', ['Setiap malam', 'Sekali untuk sebulan', 'Tidak perlu niat', 'Selepas Zohor'], 'Mazhab Syafie mewajibkan niat setiap malam bagi puasa wajib.'),
  q('Puasa', 'advanced', 'Ramadan ialah bulan Hijrah yang ke…', ['9', '10', '12', '7'], 'Ramadan bulan kesembilan dalam kalendar Hijrah.'),
  // Hadis
  q('Hadis', 'junior', '"Kebersihan sebahagian daripada…"', ['Iman', 'Rumah', 'Sekolah', 'Permainan'], 'Bersuci itu separuh daripada iman — riwayat Muslim.', 'Hadis 40 Imam Nawawi, no. 23'),
  q('Hadis', 'intermediate', 'Hadis pertama dalam Hadis 40 Imam Nawawi adalah tentang…', ['Niat', 'Puasa', 'Zakat', 'Haji'], 'Innamal a‘malu bin-niyyat.', 'Hadis 40 Imam Nawawi, no. 1'),
  q('Hadis', 'intermediate', 'Siapakah penyusun himpunan Hadis 40 yang terkenal?', ['Imam al-Nawawi', 'Imam al-Ghazali', 'Imam Malik', 'Imam al-Syafi‘i'], 'Imam Yahya bin Syaraf al-Nawawi.'),
  q('Hadis', 'advanced', 'Menurut hadis, "agama itu…"', ['Nasihat', 'Beban', 'Adat', 'Pertandingan'], 'Riwayat Muslim.', 'Hadis 40 Imam Nawawi, no. 7'),
  q('Hadis', 'advanced', 'Menurut hadis, tiang segala urusan agama ialah…', ['Solat', 'Puasa', 'Harta', 'Ilmu dunia'], 'Riwayat al-Tirmidhi.', 'Hadis 40 Imam Nawawi, no. 29'),
  // Zikir
  q('Zikir', 'junior', '"Subḥānallāh" bermaksud…', ['Maha Suci Allah', 'Allah Maha Besar', 'Segala puji bagi Allah', 'Aku mohon ampun'], 'Tasbih menyucikan Allah.'),
  q('Zikir', 'junior', '"Alḥamdulillāh" bermaksud…', ['Segala puji bagi Allah', 'Maha Suci Allah', 'Dengan nama Allah', 'Allah Maha Besar'], 'Tahmid — memuji Allah.'),
  q('Zikir', 'intermediate', '"Astaghfirullāh" bermaksud…', ['Aku memohon ampun kepada Allah', 'Allah Maha Besar', 'Tiada tuhan melainkan Allah', 'Dengan nama Allah'], 'Istighfar — memohon keampunan.'),
  q('Zikir', 'intermediate', 'Selepas solat, tasbih, tahmid dan takbir masing-masing dibaca sebanyak…', ['33 kali', '10 kali', '7 kali', '100 kali'], 'Riwayat Muslim (no. 597).'),
  q('Zikir', 'advanced', 'Zikir "Lā ilāha illallāh" dipanggil…', ['Tahlil', 'Tasbih', 'Tahmid', 'Takbir'], 'Tahlil ialah menyebut kalimah tauhid.'),
  q('Zikir', 'advanced', 'Doa masuk masjid ialah…', ['Allāhummaftaḥ lī abwāba raḥmatik', 'Allāhumma innī as’aluka min faḍlik', 'Ghufrānak', 'Bismika Allāhumma amūtu'], 'Riwayat Muslim (no. 713).'),
  // Adab di surau
  q('Adab di surau', 'junior', 'Ketika masuk ke surau, kaki mana didahulukan?', ['Kanan', 'Kiri', 'Kedua-duanya', 'Melompat'], 'Disunatkan mendahulukan kaki kanan.'),
  q('Adab di surau', 'junior', 'Sebelum solat, telefon bimbit sebaiknya…', ['Disenyapkan', 'Dikuatkan bunyinya', 'Dimainkan', 'Diletak di saf'], 'Supaya tidak mengganggu khusyuk jemaah.'),
  q('Adab di surau', 'intermediate', 'Notis di pintu Surau Al-Mujahideen mengingatkan supaya…', ['Mematikan suis aircond, lampu dan kipas selepas digunakan', 'Membuka semua lampu sepanjang masa', 'Meninggalkan kasut di dalam', 'Bermain bola'], 'Menjaga harta surau dan tidak membazir.'),
  q('Adab di surau', 'intermediate', 'Jika ada ruang kosong di saf hadapan, kita perlu…', ['Mengisi saf hadapan dahulu', 'Membuat saf baharu di belakang', 'Solat bersendirian', 'Duduk sahaja'], 'Penuhkan saf hadapan dahulu.'),
  q('Adab di surau', 'advanced', 'Melintas betul-betul di hadapan orang yang sedang solat ialah…', ['Dilarang', 'Digalakkan', 'Wajib', 'Tiada masalah'], 'Hadis riwayat al-Bukhari dan Muslim melarang melintas di hadapan orang yang sedang solat.'),
  q('Adab di surau', 'advanced', 'Kanak-kanak bising di surau. Tindakan terbaik ialah…', ['Menegur dengan lembut dan ibu bapa memantau', 'Memarahi di hadapan orang ramai', 'Mengusir mereka', 'Membiarkan sahaja'], 'Dekatkan kanak-kanak dengan surau secara berhikmah.')
];
