// ═══════════════ JEJAK SIRAH — Kisah Nabi-nabi, Nabi Muhammad ﷺ & Para Sahabat ═══════════════
// STATUS: MENUNGGU SEMAKAN USTAZ. Semua rujukan ayat al-Quran di bawah telah disemak secara automatik
// (kata kunci Arab wujud dalam ayat yang dirujuk — 82 rujukan). Fakta sirah dipilih daripada perkara
// yang masyhur dalam kitab sirah (Ibn Hisyam, al-Rahiq al-Makhtum) dan hadis sahih; elak riwayat israiliyyat.
import type { Level } from '../types';

export type Jenis = 'nabi' | 'sahabat' | 'sahabiah';
/** [tahap kesukaran 0=junior 1=intermediate 2=advanced, fakta (sambungan selepas "yang …"), rujukan, id lain yang juga benar] */
export type Fakta = [0 | 1 | 2, string, string, string[]?];

export interface Tokoh {
  id: string;
  nama: string;
  jenis: Jenis;
  stage: number;
  e: string; // emoji hiasan (bukan gambaran rupa)
  f: Fakta[];
}

export const STAGES = [
  { id: 1, t: 'Nabi Adam hingga Nabi Ibrahim', s: 'Permulaan manusia & kaum terdahulu', e: '🌍', c: ['#86efac', '#15803d'] },
  { id: 2, t: 'Nabi Lut hingga Nabi Musa', s: 'Keluarga Nabi Ibrahim & Bani Israil', e: '🌊', c: ['#7dd3fc', '#0369a1'] },
  { id: 3, t: 'Nabi Harun hingga Nabi Isa', s: 'Raja, kitab & mukjizat', e: '👑', c: ['#c4b5fd', '#6d28d9'] },
  { id: 4, t: 'Nabi Muhammad ﷺ di Makkah', s: 'Kelahiran, wahyu & dakwah', e: '🕋', c: ['#fde68a', '#b45309'] },
  { id: 5, t: 'Nabi Muhammad ﷺ di Madinah', s: 'Hijrah, peperangan & Haji Wada’', e: '🕌', c: ['#6ee7b7', '#145a46'] },
  { id: 6, t: 'Para Sahabat', s: 'Khulafa’ al-Rasyidin & sahabat terkenal', e: '⭐', c: ['#fca5a5', '#b91c1c'] }
] as const;

export const TOKOH: Tokoh[] = [
  // ───── TAHAP 1 ─────
  { id: 'adam', nama: 'Nabi Adam', jenis: 'nabi', stage: 1, e: '🌱', f: [
    [0, 'diciptakan oleh Allah sebagai manusia pertama dan khalifah di bumi', 'al-Baqarah 2:30'],
    [1, 'diajar oleh Allah nama-nama segala benda', 'al-Baqarah 2:31'],
    [1, 'tinggal di syurga bersama isterinya sebelum diturunkan ke bumi', 'al-Baqarah 2:35–36'],
    [2, 'diciptakan daripada tanah, lalu para malaikat diperintah sujud (hormat) kepadanya', 'Sad 38:71–72']
  ] },
  { id: 'idris', nama: 'Nabi Idris', jenis: 'nabi', stage: 1, e: '📜', f: [
    [1, 'diangkat oleh Allah ke tempat (martabat) yang tinggi', 'Maryam 19:56–57', ['isa']],
    [2, 'disebut bersama Nabi Ismail dan Nabi Zulkifli sebagai orang-orang yang sabar', 'al-Anbiya’ 21:85', ['ismail', 'zulkifli']]
  ] },
  { id: 'nuh', nama: 'Nabi Nuh', jenis: 'nabi', stage: 1, e: '🚢', f: [
    [0, 'membina bahtera (kapal besar) atas perintah Allah', 'Hud 11:37'],
    [1, 'kaumnya yang ingkar ditenggelamkan oleh banjir besar', 'Hud 11:40–44'],
    [2, 'berdakwah kepada kaumnya selama 950 tahun', 'al-‘Ankabut 29:14'],
    [2, 'anaknya enggan menaiki bahtera lalu tenggelam', 'Hud 11:42–43']
  ] },
  { id: 'hud', nama: 'Nabi Hud', jenis: 'nabi', stage: 1, e: '🌪️', f: [
    [1, 'diutus kepada kaum ‘Ad', 'Hud 11:50'],
    [2, 'kaumnya dibinasakan dengan angin yang sangat kencang lagi dingin', 'al-Haqqah 69:6']
  ] },
  { id: 'salleh', nama: 'Nabi Salleh', jenis: 'nabi', stage: 1, e: '🐪', f: [
    [0, 'diberi mukjizat seekor unta betina (Naqatullah)', 'Hud 11:64'],
    [1, 'diutus kepada kaum Thamud', 'Hud 11:61'],
    [2, 'kaumnya menyembelih unta mukjizat lalu dibinasakan dengan suara yang menggerunkan', 'Hud 11:65–67']
  ] },
  { id: 'ibrahim', nama: 'Nabi Ibrahim', jenis: 'nabi', stage: 1, e: '🔥', f: [
    [0, 'dicampak ke dalam api, tetapi Allah menjadikan api itu sejuk dan selamat', 'al-Anbiya’ 21:68–69'],
    [0, 'membina Kaabah bersama anaknya, Nabi Ismail', 'al-Baqarah 2:127', ['ismail']],
    [1, 'digelar Khalilullah (kekasih Allah)', 'an-Nisa’ 4:125'],
    [1, 'memecahkan berhala-berhala kaumnya kecuali berhala yang paling besar', 'al-Anbiya’ 21:58'],
    [2, 'diturunkan Suhuf (lembaran wahyu) seperti yang disebut dalam Surah al-A‘la', 'al-A‘la 87:19', ['musa']]
  ] },
  // ───── TAHAP 2 ─────
  { id: 'lut', nama: 'Nabi Lut', jenis: 'nabi', stage: 2, e: '🏚️', f: [
    [1, 'beriman kepada seruan Nabi Ibrahim', 'al-‘Ankabut 29:26'],
    [2, 'kaumnya ditimpa hujan batu dan negeri mereka diterbalikkan', 'Hud 11:82']
  ] },
  { id: 'ismail', nama: 'Nabi Ismail', jenis: 'nabi', stage: 2, e: '🐏', f: [
    [0, 'sabar ketika ayahnya diperintah menyembelihnya, lalu Allah menggantikannya dengan seekor sembelihan yang besar', 'as-Saffat 37:102–107 (menurut pandangan majoriti ulama)'],
    [1, 'membantu ayahnya, Nabi Ibrahim, membina Kaabah', 'al-Baqarah 2:127', ['ibrahim']],
    [2, 'dipuji dalam al-Quran sebagai seorang yang benar janjinya', 'Maryam 19:54']
  ] },
  { id: 'ishak', nama: 'Nabi Ishak', jenis: 'nabi', stage: 2, e: '👶', f: [
    [1, 'kelahirannya dikhabarkan oleh para malaikat kepada isteri Nabi Ibrahim', 'Hud 11:71'],
    [2, 'merupakan bapa kepada Nabi Yaakub', 'Hud 11:71']
  ] },
  { id: 'yaakub', nama: 'Nabi Yaakub', jenis: 'nabi', stage: 2, e: '👴', f: [
    [0, 'merupakan bapa kepada Nabi Yusuf', 'Yusuf 12:4–6'],
    [2, 'juga dikenali sebagai Israil', 'Ali ‘Imran 3:93 (menurut tafsir)'],
    [2, 'penglihatannya kembali apabila baju Nabi Yusuf diletakkan di wajahnya', 'Yusuf 12:93–96']
  ] },
  { id: 'yusuf', nama: 'Nabi Yusuf', jenis: 'nabi', stage: 2, e: '🌙', f: [
    [0, 'dicampakkan ke dalam perigi oleh saudara-saudaranya', 'Yusuf 12:15'],
    [1, 'dikurniakan ilmu mentakwil (mentafsir) mimpi', 'Yusuf 12:21'],
    [1, 'kisahnya disebut oleh Allah sebagai "kisah yang paling baik"', 'Yusuf 12:3'],
    [2, 'dilantik menjaga perbendaharaan negeri Mesir', 'Yusuf 12:55']
  ] },
  { id: 'ayub', nama: 'Nabi Ayub', jenis: 'nabi', stage: 2, e: '🤲', f: [
    [0, 'sangat sabar ketika diuji dengan penyakit', 'al-Anbiya’ 21:83–84; Sad 38:41–44'],
    [2, 'disuruh menghentakkan kakinya lalu terpancar air sejuk untuk mandi dan minum', 'Sad 38:42']
  ] },
  { id: 'syuaib', nama: 'Nabi Syuaib', jenis: 'nabi', stage: 2, e: '⚖️', f: [
    [1, 'diutus kepada penduduk Madyan', 'Hud 11:84'],
    [2, 'menegur kaumnya yang mengurangkan sukatan dan timbangan', 'Hud 11:84–85']
  ] },
  { id: 'musa', nama: 'Nabi Musa', jenis: 'nabi', stage: 2, e: '🪄', f: [
    [0, 'tongkatnya bertukar menjadi ular dengan izin Allah', 'Taha 20:19–20'],
    [0, 'memukul laut dengan tongkatnya lalu laut terbelah atas perintah Allah', 'asy-Syu‘ara’ 26:63'],
    [1, 'diturunkan kitab Taurat', 'al-Isra’ 17:2; al-Ma’idah 5:44'],
    [1, 'digelar Kalimullah kerana Allah berkata-kata dengannya secara langsung', 'an-Nisa’ 4:164'],
    [2, 'semasa bayi dihanyutkan di dalam peti di sungai oleh ibunya', 'Taha 20:39'],
    [2, 'berdepan dengan Firaun yang mengaku dirinya tuhan yang paling tinggi', 'an-Nazi‘at 79:24', ['harun']]
  ] },
  // ───── TAHAP 3 ─────
  { id: 'harun', nama: 'Nabi Harun', jenis: 'nabi', stage: 3, e: '🤝', f: [
    [1, 'merupakan saudara Nabi Musa yang dilantik untuk membantunya berdakwah', 'Taha 20:29–32'],
    [2, 'lebih fasih lidahnya berbanding Nabi Musa', 'al-Qasas 28:34']
  ] },
  { id: 'zulkifli', nama: 'Nabi Zulkifli', jenis: 'nabi', stage: 3, e: '🌿', f: [
    [2, 'disebut bersama Nabi Ismail dan Nabi Idris sebagai orang-orang yang sabar', 'al-Anbiya’ 21:85', ['ismail', 'idris']]
  ] },
  { id: 'daud', nama: 'Nabi Daud', jenis: 'nabi', stage: 3, e: '🛡️', f: [
    [0, 'diturunkan kitab Zabur', 'an-Nisa’ 4:163'],
    [1, 'membunuh Jalut dalam peperangan', 'al-Baqarah 2:251'],
    [2, 'Allah melembutkan besi untuknya lalu dia membuat baju besi', 'Saba’ 34:10–11'],
    [2, 'gunung-ganang dan burung-burung bertasbih bersamanya', 'al-Anbiya’ 21:79; Saba’ 34:10']
  ] },
  { id: 'sulaiman', nama: 'Nabi Sulaiman', jenis: 'nabi', stage: 3, e: '🐜', f: [
    [0, 'memahami bahasa burung dan semut', 'an-Naml 27:16–19'],
    [1, 'mewarisi kerajaan ayahnya, Nabi Daud', 'an-Naml 27:16'],
    [1, 'Allah menundukkan angin untuknya', 'Saba’ 34:12'],
    [2, 'menerima berita tentang ratu negeri Saba’ daripada burung Hud-hud', 'an-Naml 27:20–23']
  ] },
  { id: 'ilyas', nama: 'Nabi Ilyas', jenis: 'nabi', stage: 3, e: '🗿', f: [
    [2, 'menegur kaumnya yang menyembah berhala bernama Ba‘l', 'as-Saffat 37:123–125']
  ] },
  { id: 'ilyasa', nama: 'Nabi Ilyasa’', jenis: 'nabi', stage: 3, e: '✨', f: [
    [2, 'disebut bersama Nabi Ismail, Nabi Yunus dan Nabi Lut sebagai nabi yang dilebihkan Allah', 'al-An‘am 6:86', ['ismail', 'yunus', 'lut']]
  ] },
  { id: 'yunus', nama: 'Nabi Yunus', jenis: 'nabi', stage: 3, e: '🐋', f: [
    [0, 'ditelan oleh ikan yang besar', 'as-Saffat 37:142'],
    [1, 'berdoa "Lā ilāha illā anta, subḥānaka innī kuntu minaẓ-ẓālimīn" di dalam kegelapan', 'al-Anbiya’ 21:87'],
    [2, 'digelar Zun Nun (yang empunya ikan)', 'al-Anbiya’ 21:87']
  ] },
  { id: 'zakaria', nama: 'Nabi Zakaria', jenis: 'nabi', stage: 3, e: '🕯️', f: [
    [0, 'berdoa memohon anak lalu dikurniakan Nabi Yahya ketika sudah tua', 'Maryam 19:7–8'],
    [2, 'menjaga Maryam dan mendapati rezeki di mihrabnya', 'Ali ‘Imran 3:37']
  ] },
  { id: 'yahya', nama: 'Nabi Yahya', jenis: 'nabi', stage: 3, e: '📖', f: [
    [1, 'merupakan anak kepada Nabi Zakaria', 'Maryam 19:7'],
    [2, 'namanya belum pernah diberikan kepada sesiapa sebelumnya', 'Maryam 19:7'],
    [2, 'diperintah: "Ambillah Kitab itu dengan bersungguh-sungguh"', 'Maryam 19:12']
  ] },
  { id: 'isa', nama: 'Nabi Isa', jenis: 'nabi', stage: 3, e: '🕊️', f: [
    [0, 'boleh bercakap ketika masih bayi dengan izin Allah', 'Maryam 19:29–30'],
    [0, 'diturunkan kitab Injil', 'al-Ma’idah 5:46'],
    [1, 'menyembuhkan orang buta dan penyakit sopak dengan izin Allah', 'Ali ‘Imran 3:49'],
    [1, 'merupakan anak kepada Maryam', 'Maryam 19:34'],
    [2, 'tidak dibunuh dan tidak disalib, bahkan diangkat oleh Allah', 'an-Nisa’ 4:157–158', ['idris']]
  ] },
  // ───── TAHAP 4 (rujukan untuk pilihan jawapan) ─────
  { id: 'muhammad', nama: 'Nabi Muhammad ﷺ', jenis: 'nabi', stage: 4, e: '🌟', f: [
    [0, 'diutus sebagai nabi dan rasul yang terakhir (penutup segala nabi)', 'al-Ahzab 33:40'],
    [1, 'digelar al-Amin oleh masyarakat Makkah kerana sangat jujur dan amanah', 'Sirah Ibn Hisyam']
  ] },
  // ───── TAHAP 6: SAHABAT ─────
  { id: 'abubakar', nama: 'Abu Bakar al-Siddiq', jenis: 'sahabat', stage: 6, e: '🤍', f: [
    [0, 'menjadi khalifah pertama selepas kewafatan Nabi ﷺ', 'Sahih al-Bukhari 3667–3668'],
    [0, 'menemani Nabi ﷺ di dalam gua ketika berhijrah ke Madinah', 'at-Taubah 9:40; Sahih al-Bukhari 3653'],
    [1, 'digelar al-Siddiq (yang membenarkan)', 'Sahih al-Bukhari 3675'],
    [2, 'mengarahkan al-Quran dikumpulkan dalam satu mushaf selepas ramai huffaz syahid dalam Perang Yamamah', 'Sahih al-Bukhari 4986']
  ] },
  { id: 'umar', nama: 'Umar al-Khattab', jenis: 'sahabat', stage: 6, e: '⚖️', f: [
    [0, 'menjadi khalifah kedua', 'Sirah & sejarah Islam'],
    [1, 'digelar al-Faruq (pembeza antara yang benar dan yang batil)', 'Sirah & sejarah Islam'],
    [2, 'memulakan penggunaan kalendar Hijrah', 'Tarikh al-Tabari']
  ] },
  { id: 'uthman', nama: 'Uthman bin Affan', jenis: 'sahabat', stage: 6, e: '📗', f: [
    [0, 'menjadi khalifah ketiga', 'Sirah & sejarah Islam'],
    [1, 'digelar Zun Nurain kerana berkahwin dengan dua orang puteri Nabi ﷺ', 'Sirah & sejarah Islam'],
    [2, 'menyalin al-Quran kepada beberapa mushaf yang seragam lalu dihantar ke wilayah-wilayah Islam', 'Sahih al-Bukhari 4987']
  ] },
  { id: 'ali', nama: 'Ali bin Abi Talib', jenis: 'sahabat', stage: 6, e: '🗡️', f: [
    [0, 'menjadi khalifah keempat', 'Sirah & sejarah Islam'],
    [1, 'merupakan kanak-kanak pertama yang memeluk Islam', 'Sirah Ibn Hisyam'],
    [1, 'berkahwin dengan Fatimah, puteri Nabi ﷺ', 'Sirah & sejarah Islam'],
    [2, 'tidur di tempat tidur Nabi ﷺ pada malam baginda berhijrah', 'Sirah Ibn Hisyam']
  ] },
  { id: 'bilal', nama: 'Bilal bin Rabah', jenis: 'sahabat', stage: 6, e: '📢', f: [
    [0, 'menjadi muazzin (tukang azan) Rasulullah ﷺ', 'Sahih Muslim 378'],
    [1, 'diseksa di bawah panas matahari tetapi terus menyebut "Ahad, Ahad"', 'Sirah Ibn Hisyam']
  ] },
  { id: 'hamzah', nama: 'Hamzah bin Abdul Muttalib', jenis: 'sahabat', stage: 6, e: '🦁', f: [
    [1, 'merupakan bapa saudara Nabi ﷺ yang digelar Asadullah (Singa Allah)', 'Sirah Ibn Hisyam'],
    [2, 'syahid dalam Perang Uhud dan digelar Penghulu Para Syuhada’', 'al-Mustadrak al-Hakim']
  ] },
  { id: 'khalid', nama: 'Khalid al-Walid', jenis: 'sahabat', stage: 6, e: '⚔️', f: [
    [1, 'digelar Saifullah (Pedang Allah) oleh Rasulullah ﷺ', 'Sahih al-Bukhari 3757']
  ] },
  { id: 'salman', nama: 'Salman al-Farisi', jenis: 'sahabat', stage: 6, e: '⛏️', f: [
    [1, 'berasal dari Parsi dan mencadangkan penggalian parit dalam Perang Khandaq', 'Sirah Ibn Hisyam']
  ] },
  { id: 'musab', nama: 'Mus‘ab bin Umair', jenis: 'sahabat', stage: 6, e: '🧭', f: [
    [2, 'diutus untuk mengajar Islam kepada penduduk Madinah sebelum hijrah', 'Sahih al-Bukhari 3925']
  ] },
  { id: 'abuhurairah', nama: 'Abu Hurairah', jenis: 'sahabat', stage: 6, e: '🐈', f: [
    [1, 'paling banyak meriwayatkan hadis', 'Ilmu Mustalah Hadis']
  ] },
  { id: 'abuubaidah', nama: 'Abu Ubaidah al-Jarrah', jenis: 'sahabat', stage: 6, e: '🔐', f: [
    [2, 'digelar Aminul Ummah (orang kepercayaan umat ini)', 'Sahih al-Bukhari 3744']
  ] },
  { id: 'zaid', nama: 'Zaid bin Thabit', jenis: 'sahabat', stage: 6, e: '✍️', f: [
    [2, 'merupakan penulis wahyu yang ditugaskan mengumpulkan al-Quran pada zaman Abu Bakar', 'Sahih al-Bukhari 4986']
  ] },
  { id: 'abdulrahman', nama: 'Abdul Rahman bin Auf', jenis: 'sahabat', stage: 6, e: '🛒', f: [
    [2, 'dipersaudarakan dengan Sa‘ad bin al-Rabi‘ (Ansar), lalu memilih untuk berniaga di pasar', 'Sahih al-Bukhari 2048']
  ] },
  { id: 'anas', nama: 'Anas bin Malik', jenis: 'sahabat', stage: 6, e: '🧒', f: [
    [1, 'berkhidmat kepada Nabi ﷺ selama 10 tahun', 'Sahih Muslim 2309']
  ] },
  { id: 'khadijah', nama: 'Khadijah binti Khuwailid', jenis: 'sahabiah', stage: 6, e: '💚', f: [
    [0, 'menjadi isteri pertama Nabi ﷺ dan wanita pertama yang memeluk Islam', 'Sirah Ibn Hisyam; Sahih al-Bukhari 3'],
    [2, 'merupakan seorang peniaga berjaya yang membantu dakwah Nabi ﷺ dengan hartanya', 'Sirah Ibn Hisyam']
  ] },
  { id: 'aisyah', nama: 'Aisyah binti Abu Bakar', jenis: 'sahabiah', stage: 6, e: '📚', f: [
    [1, 'merupakan isteri Nabi ﷺ dan puteri Abu Bakar yang banyak meriwayatkan hadis', 'Ilmu Mustalah Hadis']
  ] },
  { id: 'fatimah', nama: 'Fatimah al-Zahra’', jenis: 'sahabiah', stage: 6, e: '🌸', f: [
    [0, 'merupakan puteri Nabi ﷺ dan isteri Ali bin Abi Talib', 'Sahih al-Bukhari 3714']
  ] },
  { id: 'sumayyah', nama: 'Sumayyah binti Khayyat', jenis: 'sahabiah', stage: 6, e: '🕯️', f: [
    [2, 'menjadi syahid pertama dalam Islam', 'Sirah Ibn Hisyam']
  ] },
  { id: 'asma', nama: 'Asma’ binti Abu Bakar', jenis: 'sahabiah', stage: 6, e: '🎀', f: [
    [2, 'digelar Zat al-Nitaqain kerana mengoyakkan ikat pinggangnya untuk mengikat bekalan makanan Nabi ﷺ ketika hijrah', 'Sahih al-Bukhari 2979']
  ] }
];

// ───────── Soalan pilihan jawapan (a = jawapan betul, o = 3 pilihan lain) ─────────
export interface SoalanPilihan {
  s: number;
  l: 0 | 1 | 2;
  q: string;
  a: string;
  o: string[];
  ref: string;
  ex?: string;
}
export const SOALAN: SoalanPilihan[] = [
  // Tahap 1–3
  { s: 1, l: 0, q: 'Berapakah bilangan nabi dan rasul yang wajib diketahui?', a: '25', o: ['10', '12', '99'], ref: 'Silibus akidah (nama mereka disebut dalam al-Quran)' },
  { s: 1, l: 1, q: 'Kaum Nabi Nuh dibinasakan dengan…', a: 'Banjir besar', o: ['Angin kencang', 'Hujan batu', 'Gempa bumi'], ref: 'Hud 11:40–44' },
  { s: 2, l: 1, q: 'Nabi Yusuf ialah anak kepada…', a: 'Nabi Yaakub', o: ['Nabi Ishak', 'Nabi Ibrahim', 'Nabi Ismail'], ref: 'Yusuf 12:4–6' },
  { s: 3, l: 1, q: 'Kitab Injil diturunkan kepada…', a: 'Nabi Isa', o: ['Nabi Musa', 'Nabi Daud', 'Nabi Yahya'], ref: 'al-Ma’idah 5:46' },
  { s: 3, l: 2, q: 'Siapakah yang BUKAN termasuk Rasul Ulul Azmi?', a: 'Nabi Sulaiman', o: ['Nabi Nuh', 'Nabi Musa', 'Nabi Isa'], ref: 'al-Ahzab 33:7; al-Ahqaf 46:35', ex: 'Ulul Azmi: Nabi Nuh, Ibrahim, Musa, Isa dan Muhammad ﷺ.' },
  { s: 2, l: 2, q: 'Nabi yang diutus kepada penduduk Madyan ialah…', a: 'Nabi Syuaib', o: ['Nabi Lut', 'Nabi Hud', 'Nabi Salleh'], ref: 'Hud 11:84' },
  // Tahap 4: Makkah
  { s: 4, l: 0, q: 'Di manakah Nabi Muhammad ﷺ dilahirkan?', a: 'Makkah', o: ['Madinah', 'Taif', 'Syam'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, q: 'Siapakah nama ibu Nabi Muhammad ﷺ?', a: 'Aminah binti Wahb', o: ['Khadijah', 'Halimah', 'Fatimah'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, q: 'Siapakah nama bapa Nabi Muhammad ﷺ?', a: 'Abdullah bin Abdul Muttalib', o: ['Abu Talib', 'Abdul Muttalib', 'Abu Lahab'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, q: 'Masyarakat Makkah menggelar Nabi ﷺ "al-Amin" kerana baginda…', a: 'Sangat jujur dan amanah', o: ['Sangat kaya', 'Sangat kuat', 'Pandai bersyair'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, q: 'Siapakah malaikat yang membawa wahyu kepada Nabi ﷺ?', a: 'Jibril', o: ['Mikail', 'Israfil', 'Malik'], ref: 'Sahih al-Bukhari 3' },
  { s: 4, l: 0, q: 'Di gua manakah Nabi ﷺ menerima wahyu yang pertama?', a: 'Gua Hira’', o: ['Gua Thur', 'Gua Kahfi', 'Gua Uhud'], ref: 'Sahih al-Bukhari 3' },
  { s: 4, l: 0, q: 'Siapakah isteri pertama Nabi Muhammad ﷺ?', a: 'Khadijah binti Khuwailid', o: ['Aisyah', 'Hafsah', 'Saudah'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 1, q: 'Siapakah ibu susuan Nabi ﷺ dari kalangan Bani Sa‘d?', a: 'Halimah al-Sa‘diyyah', o: ['Aminah', 'Ummu Aiman', 'Khadijah'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 1, q: 'Selepas datuknya, Abdul Muttalib, wafat, Nabi ﷺ dijaga oleh…', a: 'Abu Talib (bapa saudara)', o: ['Abu Lahab', 'Hamzah', 'Abbas'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 1, q: 'Berapakah umur Nabi ﷺ ketika menerima wahyu pertama?', a: '40 tahun', o: ['25 tahun', '30 tahun', '53 tahun'], ref: 'Sahih al-Bukhari 3851' },
  { s: 4, l: 1, q: 'Wahyu pertama yang diturunkan ialah…', a: 'Surah al-‘Alaq ayat 1–5', o: ['Surah al-Fatihah', 'Surah al-Ikhlas', 'Surah an-Nas'], ref: 'Sahih al-Bukhari 3' },
  { s: 4, l: 1, q: 'Berapakah umur Nabi ﷺ ketika berkahwin dengan Khadijah?', a: '25 tahun', o: ['20 tahun', '30 tahun', '40 tahun'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 1, q: 'Apakah perintah yang diterima Nabi ﷺ dalam peristiwa Israk dan Mikraj?', a: 'Solat fardu lima waktu', o: ['Puasa Ramadan', 'Zakat', 'Haji'], ref: 'Sahih al-Bukhari 349; Sahih Muslim 162' },
  { s: 4, l: 1, q: 'Tahun kewafatan Khadijah dan Abu Talib dikenali sebagai…', a: 'Tahun Kesedihan (‘Am al-Huzn)', o: ['Tahun Gajah', 'Tahun Perwakilan', 'Tahun Kemenangan'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 2, q: 'Di manakah ibu Nabi ﷺ, Aminah, wafat ketika baginda berumur 6 tahun?', a: 'Al-Abwa’', o: ['Taif', 'Madinah', 'Syam'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 2, q: 'Berapa lamakah dakwah dijalankan secara sembunyi-sembunyi sebelum terang-terangan?', a: 'Lebih kurang 3 tahun', o: ['1 tahun', '10 tahun', '13 tahun'], ref: 'Sirah Ibn Hisyam; al-Rahiq al-Makhtum' },
  { s: 4, l: 2, q: 'Ke negeri manakah sebahagian sahabat berhijrah kali pertama untuk menyelamatkan agama mereka?', a: 'Habsyah', o: ['Madinah', 'Taif', 'Yaman'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 2, q: 'Raja Habsyah yang melindungi para sahabat ialah…', a: 'An-Najasyi', o: ['Heraclius', 'Kisra', 'Muqauqis'], ref: 'Sahih al-Bukhari 1245' },
  { s: 4, l: 2, q: 'Ke manakah Nabi ﷺ pergi berdakwah selepas Tahun Kesedihan, tetapi dilontar dengan batu?', a: 'Taif', o: ['Habsyah', 'Yathrib', 'Syam'], ref: 'Sahih al-Bukhari 3231; Sirah Ibn Hisyam' },
  { s: 4, l: 2, q: 'Perjalanan malam dari Masjidil Haram ke Masjidil Aqsa diceritakan dalam surah…', a: 'Al-Isra’', o: ['Al-Kahfi', 'Maryam', 'Yasin'], ref: 'al-Isra’ 17:1' },
  { s: 4, l: 2, q: 'Siapakah sepupu Khadijah yang menyatakan bahawa yang datang di Gua Hira’ ialah Namus (Jibril)?', a: 'Waraqah bin Naufal', o: ['Abu Talib', 'Zaid bin Harithah', 'Abu Bakar'], ref: 'Sahih al-Bukhari 3' },
  // Tahap 5: Madinah
  { s: 5, l: 0, q: 'Ke manakah Nabi ﷺ berhijrah?', a: 'Madinah', o: ['Taif', 'Habsyah', 'Syam'], ref: 'Sahih al-Bukhari 3905' },
  { s: 5, l: 0, q: 'Siapakah sahabat yang menemani Nabi ﷺ ketika berhijrah?', a: 'Abu Bakar al-Siddiq', o: ['Umar al-Khattab', 'Uthman bin Affan', 'Bilal bin Rabah'], ref: 'at-Taubah 9:40; Sahih al-Bukhari 3905' },
  { s: 5, l: 0, q: 'Di gua manakah Nabi ﷺ dan Abu Bakar bersembunyi semasa hijrah?', a: 'Gua Thur', o: ['Gua Hira’', 'Gua Kahfi', 'Gua Uhud'], ref: 'Sahih al-Bukhari 3905' },
  { s: 5, l: 0, q: 'Masjid pertama yang dibina oleh Nabi ﷺ semasa hijrah ialah…', a: 'Masjid Quba’', o: ['Masjid Nabawi', 'Masjidil Haram', 'Masjidil Aqsa'], ref: 'Sahih al-Bukhari 3906' },
  { s: 5, l: 0, q: 'Penduduk Madinah yang menolong Nabi ﷺ dan Muhajirin digelar…', a: 'Ansar', o: ['Muhajirin', 'Quraisy', 'Badwi'], ref: 'at-Taubah 9:100' },
  { s: 5, l: 0, q: 'Peperangan besar pertama antara umat Islam dan musyrikin Makkah ialah…', a: 'Perang Badar', o: ['Perang Uhud', 'Perang Khandaq', 'Perang Hunain'], ref: 'Ali ‘Imran 3:123' },
  { s: 5, l: 1, q: 'Apakah nama asal kota Madinah?', a: 'Yathrib', o: ['Taif', 'Quba’', 'Khaibar'], ref: 'al-Ahzab 33:13' },
  { s: 5, l: 1, q: 'Siapakah sahabat yang mencadangkan supaya parit digali dalam Perang Khandaq?', a: 'Salman al-Farisi', o: ['Khalid al-Walid', 'Bilal bin Rabah', 'Hamzah'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 1, q: 'Perjanjian damai antara umat Islam dan Quraisy pada tahun 6 Hijrah ialah…', a: 'Perjanjian Hudaibiyah', o: ['Piagam Madinah', 'Baiah Aqabah', 'Perjanjian Taif'], ref: 'Sahih al-Bukhari 2731' },
  { s: 5, l: 1, q: 'Pembukaan Kota Makkah (Fathu Makkah) berlaku pada tahun…', a: '8 Hijrah', o: ['2 Hijrah', '5 Hijrah', '10 Hijrah'], ref: 'Sahih al-Bukhari 4276' },
  { s: 5, l: 1, q: 'Dalam Perang Uhud, tentera Islam ditimpa kesukaran kerana…', a: 'Pasukan pemanah turun dari bukit sebelum diizinkan', o: ['Tentera Islam tidak cukup makanan', 'Hujan lebat', 'Tidak ada ketua'], ref: 'Ali ‘Imran 3:152; Sahih al-Bukhari 3039' },
  { s: 5, l: 1, q: 'Berapakah umur Nabi ﷺ ketika wafat?', a: '63 tahun', o: ['53 tahun', '60 tahun', '70 tahun'], ref: 'Sahih al-Bukhari 3536' },
  { s: 5, l: 1, q: 'Nabi ﷺ mempersaudarakan dua golongan di Madinah, iaitu…', a: 'Muhajirin dan Ansar', o: ['Aus dan Khazraj sahaja', 'Quraisy dan Yahudi', 'Arab dan Parsi'], ref: 'Sahih al-Bukhari 2048' },
  { s: 5, l: 1, q: 'Haji terakhir Nabi ﷺ yang disertai khutbah terkenal dikenali sebagai…', a: 'Haji Wada’', o: ['Haji Akbar', 'Umrah Qada’', 'Haji Badal'], ref: 'Sahih Muslim 1218' },
  { s: 5, l: 2, q: 'Perang Badar berlaku pada…', a: 'Bulan Ramadan, tahun 2 Hijrah', o: ['Bulan Syawal, tahun 3 Hijrah', 'Bulan Zulhijjah, tahun 1 Hijrah', 'Bulan Rejab, tahun 5 Hijrah'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 2, q: 'Dokumen yang mengatur hubungan semua penduduk Madinah dikenali sebagai…', a: 'Piagam Madinah', o: ['Perjanjian Hudaibiyah', 'Baiah Ridwan', 'Khutbah Wada’'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 2, q: 'Perang Khandaq juga dikenali sebagai…', a: 'Perang Ahzab', o: ['Perang Tabuk', 'Perang Mu’tah', 'Perang Hunain'], ref: 'Surah al-Ahzab' },
  { s: 5, l: 2, q: '"Jangan engkau berdukacita, sesungguhnya Allah bersama kita" — kata-kata Nabi ﷺ kepada Abu Bakar di dalam gua disebut dalam surah…', a: 'At-Taubah', o: ['Al-Anfal', 'Al-Fath', 'Al-Ahzab'], ref: 'at-Taubah 9:40' },
  { s: 5, l: 2, q: 'Nabi ﷺ wafat pada tahun…', a: '11 Hijrah', o: ['8 Hijrah', '10 Hijrah', '13 Hijrah'], ref: 'Sirah Ibn Hisyam' },
  // Tahap 6
  { s: 6, l: 2, q: 'Berapakah bilangan sahabat yang disebut dijamin syurga dalam satu hadis (al-‘Asyarah al-Mubasysyarun)?', a: '10 orang', o: ['4 orang', '7 orang', '12 orang'], ref: 'Sunan al-Tirmizi 3747' },
  { s: 6, l: 1, q: 'Khalifah selepas Abu Bakar al-Siddiq ialah…', a: 'Umar al-Khattab', o: ['Uthman bin Affan', 'Ali bin Abi Talib', 'Khalid al-Walid'], ref: 'Sejarah Khulafa’ al-Rasyidin' }
];

// ───────── Betul / Salah (ditulis tangan) ─────────
export const BETUL_SALAH: { s: number; l: 0 | 1 | 2; t: string; b: boolean; ref: string; ex?: string }[] = [
  { s: 4, l: 0, t: 'Nabi Muhammad ﷺ dilahirkan pada Tahun Gajah.', b: true, ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, t: 'Bapa Nabi Muhammad ﷺ wafat sebelum baginda dilahirkan.', b: true, ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 0, t: 'Wahyu pertama diturunkan di Masjid Nabawi.', b: false, ref: 'Sahih al-Bukhari 3', ex: 'Wahyu pertama diturunkan di Gua Hira’.' },
  { s: 5, l: 0, t: 'Nabi Muhammad ﷺ wafat di Madinah.', b: true, ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 0, t: 'Nabi ﷺ berhijrah ke Madinah seorang diri.', b: false, ref: 'at-Taubah 9:40', ex: 'Baginda berhijrah bersama Abu Bakar al-Siddiq.' },
  { s: 1, l: 0, t: 'Nabi Adam ialah manusia pertama.', b: true, ref: 'al-Baqarah 2:30' },
  { s: 6, l: 0, t: 'Abu Bakar al-Siddiq ialah khalifah pertama.', b: true, ref: 'Sahih al-Bukhari 3667–3668' }
];

// ───────── Susun garis masa (urutan betul) ─────────
export const GARIS_MASA: { s: number; l: 1 | 2; q: string; items: string[]; ref: string }[] = [
  { s: 1, l: 1, q: 'Susun nabi-nabi ini mengikut zaman (paling awal dahulu)', items: ['Nabi Adam', 'Nabi Nuh', 'Nabi Ibrahim', 'Nabi Musa'], ref: 'Kisah para nabi dalam al-Quran' },
  { s: 1, l: 2, q: 'Susun mengikut zaman (paling awal dahulu)', items: ['Nabi Adam', 'Nabi Nuh', 'Nabi Ibrahim', 'Nabi Ismail'], ref: 'Kisah para nabi dalam al-Quran' },
  { s: 2, l: 1, q: 'Susun keturunan ini daripada datuk kepada cicit', items: ['Nabi Ibrahim', 'Nabi Ishak', 'Nabi Yaakub', 'Nabi Yusuf'], ref: 'Hud 11:71; Yusuf 12:6, 12:38' },
  { s: 2, l: 2, q: 'Susun keturunan ini daripada datuk kepada cicit', items: ['Nabi Ibrahim', 'Nabi Ishak', 'Nabi Yaakub', 'Nabi Yusuf'], ref: 'Hud 11:71; Yusuf 12:6, 12:38' },
  { s: 3, l: 1, q: 'Susun nabi-nabi ini mengikut zaman (paling awal dahulu)', items: ['Nabi Daud', 'Nabi Sulaiman', 'Nabi Isa', 'Nabi Muhammad ﷺ'], ref: 'an-Naml 27:16; as-Saff 61:6' },
  { s: 3, l: 2, q: 'Susun nabi-nabi ini mengikut zaman (paling awal dahulu)', items: ['Nabi Musa', 'Nabi Daud', 'Nabi Sulaiman', 'Nabi Isa'], ref: 'al-Baqarah 2:246–251; an-Naml 27:16' },
  { s: 4, l: 1, q: 'Susun peristiwa kehidupan Nabi ﷺ mengikut urutan', items: ['Lahir pada Tahun Gajah', 'Berkahwin dengan Khadijah', 'Wahyu pertama di Gua Hira’', 'Hijrah ke Madinah'], ref: 'Sirah Ibn Hisyam' },
  { s: 4, l: 2, q: 'Susun peristiwa ini mengikut urutan', items: ['Lahir pada Tahun Gajah', 'Ibu, Aminah, wafat', 'Berkahwin dengan Khadijah', 'Wahyu pertama di Gua Hira’'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 1, q: 'Susun peristiwa ini mengikut urutan', items: ['Hijrah ke Madinah', 'Perang Badar', 'Fathu Makkah', 'Nabi ﷺ wafat'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 2, q: 'Susun peperangan ini mengikut urutan berlakunya', items: ['Perang Badar', 'Perang Uhud', 'Perang Khandaq', 'Fathu Makkah'], ref: 'Sirah Ibn Hisyam' },
  { s: 5, l: 2, q: 'Susun peristiwa ini mengikut urutan', items: ['Hijrah ke Madinah', 'Perjanjian Hudaibiyah', 'Fathu Makkah', 'Haji Wada’'], ref: 'Sirah Ibn Hisyam' },
  { s: 6, l: 1, q: 'Susun Khulafa’ al-Rasyidin mengikut urutan pemerintahan', items: ['Abu Bakar al-Siddiq', 'Umar al-Khattab', 'Uthman bin Affan', 'Ali bin Abi Talib'], ref: 'Sejarah Khulafa’ al-Rasyidin' },
  { s: 6, l: 2, q: 'Susun Khulafa’ al-Rasyidin mengikut urutan pemerintahan', items: ['Abu Bakar al-Siddiq', 'Umar al-Khattab', 'Uthman bin Affan', 'Ali bin Abi Talib'], ref: 'Sejarah Khulafa’ al-Rasyidin' }
];

// ═══════════════ Penjana soalan ═══════════════
export type SoalanSirah =
  | { k: 'pilih'; q: string; a: string; o: string[]; ref: string; ex?: string }
  | { k: 'bs'; t: string; b: boolean; ref: string; ex?: string }
  | { k: 'siapa'; clues: string[]; a: string; o: string[]; ref: string; e: string }
  | { k: 'susun'; q: string; items: string[]; ref: string };

const LV: Record<Level, 0 | 1 | 2> = { junior: 0, intermediate: 1, advanced: 2 };
export const BIL_SOALAN: Record<Level, number> = { junior: 6, intermediate: 8, advanced: 8 };
const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const kata = (j: Jenis) => (j === 'nabi' ? 'nabi' : j === 'sahabat' ? 'sahabat' : 'sahabiah');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function pengganggu(t: Tokoh, also: string[] = [], n = 3) {
  const pool = TOKOH.filter((x) => x.jenis === t.jenis && x.id !== t.id && !also.includes(x.id));
  const dekat = shuffle(pool.filter((x) => Math.abs(x.stage - t.stage) <= 1));
  const jauh = shuffle(pool.filter((x) => Math.abs(x.stage - t.stage) > 1));
  return [...dekat, ...jauh].slice(0, n).map((x) => x.nama);
}

export function janaSoalan(stage: number, level: Level): SoalanSirah[] {
  const L = LV[level];
  const n = BIL_SOALAN[level];
  const tokoh = TOKOH.filter((t) => t.stage === stage);
  const out: SoalanSirah[] = [];

  // 1) Daripada fakta tokoh
  const facts = tokoh.flatMap((t) => t.f.map((f) => ({ t, f })));
  const sesuai = facts.filter(({ f }) => (L === 0 ? f[0] === 0 : L === 1 ? f[0] <= 1 : f[0] >= 1));
  for (const { t, f } of shuffle(sesuai)) {
    const [, fakta, ref, also = []] = f;
    if (L === 0 && Math.random() < 0.4) {
      const salah = Math.random() < 0.5;
      const lain = salah ? pengganggu(t, also, 1)[0] : null;
      out.push({ k: 'bs', t: `${lain || t.nama} ialah ${kata(t.jenis)} yang ${fakta}.`, b: !lain, ref, ex: lain ? `Yang betul: ${t.nama}.` : undefined });
    } else {
      out.push({ k: 'pilih', q: `Siapakah ${kata(t.jenis)} yang ${fakta}?`, a: t.nama, o: pengganggu(t, also, L === 0 ? 2 : 3), ref });
    }
  }

  // 2) "Siapakah Aku?" — tokoh yang mempunyai sekurang-kurangnya 2 fakta (intermediate & advanced)
  const siapa: SoalanSirah[] = [];
  if (L >= 1) {
    for (const t of shuffle(tokoh.filter((x) => x.f.length >= 2))) {
      const clues = [...t.f].sort((a, b) => b[0] - a[0]).slice(0, 3).map((f) => cap(f[1]) + '.');
      siapa.push({ k: 'siapa', clues, a: t.nama, o: pengganggu(t, t.f.flatMap((f) => f[3] || [])), ref: t.f.map((f) => f[2]).join('; '), e: t.e });
    }
  }

  // 3) Soalan tulisan tangan & garis masa
  const pilih = SOALAN.filter((q) => q.s === stage && (q.l === L || (L === 2 && q.l === 1 && Math.random() < 0.35))).map(
    (q): SoalanSirah => ({ k: 'pilih', q: q.q, a: q.a, o: L === 0 ? q.o.slice(0, 2) : q.o, ref: q.ref, ex: q.ex })
  );
  const bs = BETUL_SALAH.filter((q) => q.s === stage && q.l <= L).map((q): SoalanSirah => ({ k: 'bs', t: q.t, b: q.b, ref: q.ref, ex: q.ex }));
  const susun = shuffle(GARIS_MASA.filter((g) => g.s === stage && L >= 1 && g.l === L)).map((g): SoalanSirah => ({ k: 'susun', q: g.q, items: g.items, ref: g.ref }));

  // Gabung dengan kepelbagaian: ≤2 "Siapakah Aku", ≤1 garis masa
  const utama = shuffle([...out, ...pilih, ...(L === 0 ? bs : bs.slice(0, 1))]);
  const pilihan = [...susun.slice(0, 1), ...siapa.slice(0, L === 2 ? 2 : 1), ...utama];
  // buang soalan berulang (soalan sama)
  const seen = new Set<string>();
  const uniq = pilihan.filter((q) => {
    const key = q.k === 'pilih' ? q.q : q.k === 'bs' ? q.t : q.k === 'siapa' ? 'siapa:' + q.a : 'susun:' + q.q;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  // jika masih kurang, tambah fakta peringkat lebih rendah
  if (uniq.length < n) {
    for (const { t, f } of shuffle(facts.filter((x) => !sesuai.includes(x)))) {
      if (uniq.length >= n) break;
      const q = `Siapakah ${kata(t.jenis)} yang ${f[1]}?`;
      if (!seen.has(q)) uniq.push({ k: 'pilih', q, a: t.nama, o: pengganggu(t, f[3] || [], L === 0 ? 2 : 3), ref: f[2] });
    }
  }
  return shuffle(uniq.slice(0, n));
}

export const bintangDari = (pct: number) => (pct >= 100 ? 3 : pct >= 75 ? 2 : pct >= 50 ? 1 : 0);
