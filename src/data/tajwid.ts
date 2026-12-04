// Tajwid — Hukum Mad (riwayat Hafs 'an 'Asim, toriq al-Syatibiyyah: amalan mushaf di Malaysia)
// Teks ayat Uthmani & audio: lihat tajwid-ayat.json (diambil daripada Quran.com API dan EveryAyah.com,
// URL audio disahkan wujud semasa pembinaan). Huraian hukum: MENUNGGU SEMAKAN guru Al-Quran bertauliah.
import AYAT from './tajwid-ayat.json';
import type { SourceRef } from '../types';

export type KumpulanMad = 'asli' | 'hamzah' | 'sukun' | 'lain';

export const KUMPULAN: Record<KumpulanMad, { t: string; d: string; c: [string, string] }> = {
  asli: { t: 'Mad Asli', d: 'Panjang semula jadi 2 harakat, tiada sebab hamzah atau sukun', c: ['#86efac', '#15803d'] },
  hamzah: { t: "Mad Far'i — sebab hamzah", d: 'Huruf mad bertemu hamzah (sebelum atau selepasnya)', c: ['#fca5a5', '#b91c1c'] },
  sukun: { t: "Mad Far'i — sebab sukun", d: 'Huruf mad atau lin bertemu huruf sukun / tasydid', c: ['#c4b5fd', '#6d28d9'] },
  lain: { t: "Mad Far'i — lain-lain", d: "Ha' dhamir, tanwin ketika waqaf, dua ya dan hamzah istifham", c: ['#fde68a', '#b45309'] }
};

export interface ContohAyat {
  key: string; // surah:ayat
  hl: number; // indeks perkataan yang disorot
  words: string[];
  wordAudio: string;
  ayahAudio: string;
  translit?: string | null;
  nota?: string;
}

export interface HukumMad {
  id: string;
  nama: string;
  ar: string;
  kumpulan: KumpulanMad;
  harakat: number[]; // pilihan panjang yang dibenarkan
  harakatLabel: string;
  ringkas: string;
  takrif: string;
  kenal: string[]; // cara kenal dalam mushaf
  caraBaca: string[];
  nota?: string[];
  contoh: ContohAyat[];
}

type AyatJson = { surah: Record<string, string>; examples: Record<string, Omit<ContohAyat, 'nota'>[]>; source: Record<string, string> };
const A = AYAT as AyatJson;
export const NAMA_SURAH = A.surah;
export const SUMBER_AYAT = A.source;

const NOTA: Record<string, string> = {
  'asli|2:30': 'Alif selepas huruf berbaris atas (قَا) — dipanjangkan 2 harakat.',
  'asli|2:8': 'Wau sukun selepas huruf berbaris hadapan (قُو) — 2 harakat.',
  'asli|2:11': 'Ya sukun selepas huruf berbaris bawah (قِي) — 2 harakat.',
  'tabii-harfi|20:1': 'Dibaca "Ṭā Hā" — setiap huruf dipanjangkan 2 harakat.',
  'tabii-harfi|19:1': '"Hā" dan "Yā" = mad tabi\'i harfi (2 harakat). "Kāf" dan "Ṣād" = mad lazim harfi mukhaffaf (6), "\'Ain" = 4 atau 6 harakat.',
  'wajib-muttasil|110:1': 'Alif (جَا) bertemu hamzah dalam perkataan yang sama — 4 atau 5 harakat.',
  'wajib-muttasil|2:19': 'Alif (مَا) bertemu hamzah dalam satu kalimah — 4 atau 5 harakat.',
  'jaiz-munfasil|109:2': 'Alif di hujung "لَآ" bertemu hamzah pada awal "أَعْبُدُ" — 4 atau 5 harakat ketika disambung.',
  'jaiz-munfasil|95:4': 'Ya mad di hujung "فِىٓ" bertemu hamzah pada "أَحْسَنِ".',
  'jaiz-munfasil|66:6': 'Wau mad di hujung "قُوٓا۟" bertemu hamzah pada "أَنفُسَكُمْ".',
  'badal|2:9': 'Hamzah mendahului alif (ءَا) — asalnya أَأْمَنُوا — 2 harakat.',
  'badal|106:2': 'Hamzah mendahului ya mad (إِۦ) — asalnya إِئْلَافِ — 2 harakat.',
  'silah-towilah|104:3': 'Ha\' dhamir "مَالَهُۥٓ" diikuti hamzah pada "أَخْلَدَهُۥ" — 4 atau 5 harakat.',
  'silah-towilah|2:255': 'Ha\' dhamir "عِندَهُۥٓ" diikuti hamzah pada "إِلَّا".',
  'silah-qasirah|110:3': 'Ha\' dhamir "إِنَّهُۥ" di antara dua huruf berbaris, diikuti "كَانَ" (bukan hamzah) — 2 harakat.',
  'silah-qasirah|85:13': 'Ha\' dhamir "إِنَّهُۥ" diikuti "هُوَ" — 2 harakat.',
  'arid-lissukun|1:2': 'Berhenti pada "ٱلْعَـٰلَمِينَ" — nun dimatikan kerana waqaf, ya mad sebelumnya boleh 2, 4 atau 6 harakat.',
  'arid-lissukun|1:4': 'Berhenti pada "ٱلدِّينِ" — 2, 4 atau 6 harakat.',
  'arid-lissukun|1:5': 'Berhenti pada "نَسْتَعِينُ" — 2, 4 atau 6 harakat.',
  'lin|106:1': 'Ya sukun selepas baris atas (رَيْ), berhenti pada "قُرَيْشْ" — 2, 4 atau 6 harakat.',
  'lin|106:3': 'Ya sukun selepas baris atas (بَيْ), berhenti pada "ٱلْبَيْتْ".',
  'lin|106:4': 'Wau sukun selepas baris atas (خَوْ), berhenti pada "خَوْفْ".',
  'lazim-kalimi-muthaqqal|1:7': 'Alif (ضَا) diikuti lam bertasydid dalam satu kalimah — 6 harakat.',
  'lazim-kalimi-muthaqqal|69:1': 'Alif (حَا) diikuti qaf bertasydid — 6 harakat.',
  'lazim-kalimi-muthaqqal|80:33': 'Alif (صَا) diikuti kha bertasydid — 6 harakat.',
  'lazim-kalimi-mukhaffaf|10:51': 'Alif diikuti lam sukun asli (لْ) — 6 harakat.',
  'lazim-kalimi-mukhaffaf|10:91': 'Tempat kedua dalam Al-Quran — 6 harakat.',
  'lazim-harfi-muthaqqal|2:1': '"Alif Lām Mīm": "Lām" (لاَمْ) — mim pada hujungnya diidghamkan ke "Mīm" berikutnya → muthaqqal, 6 harakat. "Mīm" terakhir = mukhaffaf, 6 harakat. "Alif" tiada mad.',
  'lazim-harfi-muthaqqal|26:1': '"Ṭā Sīn Mīm": "Sīn" — nun pada hujungnya diidghamkan ke "Mīm" → muthaqqal, 6 harakat. "Ṭā" = mad tabi\'i harfi (2).',
  'lazim-harfi-mukhaffaf|50:1': '"Qāf" (قَافْ) — huruf mad di tengah, huruf akhir sukun tanpa idgham — 6 harakat.',
  'lazim-harfi-mukhaffaf|68:1': '"Nūn" (نُونْ) — 6 harakat.',
  'lazim-harfi-mukhaffaf|38:1': '"Ṣād" (صَادْ) — 6 harakat.',
  'iwad|110:3': 'Berhenti pada "تَوَّابًۢا" — tanwin baris atas ditukar kepada alif: "tawwābā" — 2 harakat.',
  'iwad|110:2': 'Berhenti pada "أَفْوَاجًا" — dibaca "afwājā" — 2 harakat.',
  'tamkin|4:86': 'Ya bertasydid berbaris bawah (يِّ) bertemu ya sukun — 2 harakat, sebut dengan tetap dan jelas.',
  'tamkin|2:61': 'Ya bertasydid berbaris bawah (بِيِّ) bertemu ya mad (ya kecil) — 2 harakat.',
  'farqi|6:143': 'Hamzah istifham (soalan) + hamzah wasal "al" — dipanjangkan 6 harakat untuk membezakan soalan daripada pernyataan.',
  'farqi|10:59': '"ءَآللَّهُ أَذِنَ لَكُمْ" — "Adakah Allah telah mengizinkan kamu?" — 6 harakat.',
  'farqi|27:59': '"ءَآللَّهُ خَيْرٌ" — 6 harakat.'
};

const ex = (id: string): ContohAyat[] => (A.examples[id] || []).map((e) => ({ ...e, nota: NOTA[`${id}|${e.key}`] }));

export const HUKUM_MAD: HukumMad[] = [
  {
    id: 'asli',
    nama: "Mad Asli (Mad Tabi'i)",
    ar: 'المد الأصلي / الطبيعي',
    kumpulan: 'asli',
    harakat: [2],
    harakatLabel: '2 harakat',
    ringkas: 'Huruf mad yang tidak diikuti hamzah atau sukun.',
    takrif:
      'Mad asli ialah panjang semula jadi huruf mad yang tidak disebabkan oleh hamzah atau sukun. Huruf mad ada tiga: alif yang didahului baris atas, wau sukun yang didahului baris hadapan, dan ya sukun yang didahului baris bawah.',
    kenal: ['Alif selepas baris atas — قَا', 'Wau sukun selepas baris hadapan — قُو', 'Ya sukun selepas baris bawah — قِي', "Alif kecil berdiri (alif khanjariah), cth. مَـٰلِكِ, juga mad asli", 'Tiada tanda mad (ـٓ) di atas huruf mad'],
    caraBaca: ['Panjangkan suara 2 harakat (1 alif) sahaja.', 'Jangan dipendekkan (menjadi 1 harakat) dan jangan dilebihkan.', 'Kekalkan sebutan huruf sebelum huruf mad dengan jelas.'],
    nota: ['Mad asli ialah asas kepada semua mad far\'i. Jika mad far\'i kehilangan sebabnya (cth. tidak waqaf), ia kembali dibaca 2 harakat.'],
    contoh: ex('asli')
  },
  {
    id: 'tabii-harfi',
    nama: "Mad Tabi'i Harfi",
    ar: 'المد الطبيعي الحرفي',
    kumpulan: 'asli',
    harakat: [2],
    harakatLabel: '2 harakat',
    ringkas: 'Huruf pembuka surah yang ejaannya dua huruf: ح ي ط ه ر.',
    takrif:
      'Berlaku pada huruf-huruf pembuka surah (huruf muqatta\'ah) yang apabila dieja terdiri daripada dua huruf dengan huruf mad di hujungnya, iaitu lima huruf yang dihimpun dalam ungkapan "حَيٌّ طَهُرَ": Ḥā, Yā, Ṭā, Hā dan Rā.',
    kenal: ['Huruf pembuka surah seperti طه, يسٓ (Yā), حمٓ (Ḥā), الٓر (Rā)', 'Tiada tanda mad (ـٓ) di atas huruf tersebut'],
    caraBaca: ['Sebut nama huruf: Ḥā, Yā, Ṭā, Hā, Rā.', 'Panjangkan 2 harakat bagi setiap huruf.'],
    nota: ['Huruf alif dalam الٓمٓ tidak dipanjangkan kerana ejaannya (أَلِفْ) tiada huruf mad di tengah.'],
    contoh: ex('tabii-harfi')
  },
  {
    id: 'wajib-muttasil',
    nama: 'Mad Wajib Muttasil',
    ar: 'المد الواجب المتصل',
    kumpulan: 'hamzah',
    harakat: [4, 5, 6],
    harakatLabel: '4 atau 5 harakat (6 jika waqaf pada hamzah)',
    ringkas: 'Huruf mad bertemu hamzah dalam satu kalimah.',
    takrif:
      'Huruf mad diikuti oleh hamzah dalam satu perkataan. Dinamakan "wajib" kerana para qurra\' sepakat memanjangkannya melebihi 2 harakat, dan "muttasil" (bersambung) kerana huruf mad dan hamzah berada dalam kalimah yang sama.',
    kenal: ['Tanda mad (ـٓ) di atas huruf mad', 'Hamzah (ء) selepas huruf mad dalam perkataan yang sama — cth. جَآءَ, ٱلسَّمَآءِ, سُوٓءَ'],
    caraBaca: ['Panjangkan 4 atau 5 harakat.', 'Jika berhenti (waqaf) pada hamzah di hujung kalimah, boleh dipanjangkan sehingga 6 harakat.', 'Pastikan sebutan hamzah selepasnya jelas (tidak hilang).'],
    nota: ['Panjang yang dipilih hendaklah konsisten sepanjang bacaan, dan mad jaiz munfasil tidak dibaca lebih panjang daripada mad wajib muttasil.'],
    contoh: ex('wajib-muttasil')
  },
  {
    id: 'jaiz-munfasil',
    nama: 'Mad Jaiz Munfasil',
    ar: 'المد الجائز المنفصل',
    kumpulan: 'hamzah',
    harakat: [4, 5],
    harakatLabel: '4 atau 5 harakat',
    ringkas: 'Huruf mad di hujung kalimah, hamzah di awal kalimah berikutnya.',
    takrif:
      'Huruf mad berada di hujung sesuatu perkataan dan hamzah berada di awal perkataan selepasnya. Dinamakan "jaiz" (harus) kerana ada qurra\' yang membacanya pendek, dan "munfasil" (berpisah) kerana huruf mad dan hamzah berada dalam dua kalimah.',
    kenal: ['Tanda mad (ـٓ) di atas huruf mad di hujung perkataan', 'Perkataan seterusnya bermula dengan hamzah — cth. لَآ أَعْبُدُ, فِىٓ أَحْسَنِ, قُوٓا۟ أَنفُسَكُمْ'],
    caraBaca: ['Panjangkan 4 atau 5 harakat apabila disambung (washal) dengan perkataan berikutnya.', 'Jika berhenti pada perkataan yang mempunyai huruf mad itu, ia dibaca mad asli (2 harakat).'],
    nota: ['Panjang 4 atau 5 harakat ialah bacaan riwayat Hafs melalui toriq al-Syatibiyyah (cetakan mushaf di Malaysia). Toriq lain (cth. al-Tayyibah) ada membenarkan 2 harakat.'],
    contoh: ex('jaiz-munfasil')
  },
  {
    id: 'badal',
    nama: 'Mad Badal',
    ar: 'مد البدل',
    kumpulan: 'hamzah',
    harakat: [2],
    harakatLabel: '2 harakat',
    ringkas: 'Hamzah datang sebelum huruf mad dalam satu kalimah.',
    takrif:
      '"Badal" bermaksud ganti. Asalnya dua hamzah berturut-turut dalam satu kalimah; hamzah kedua yang sukun ditukar menjadi huruf mad yang sesuai dengan baris hamzah pertama (أَأْ → آ, إِئْ → إِي, أُؤْ → أُو).',
    kenal: ['Hamzah berbaris diikuti alif, wau atau ya mad — cth. ءَامَنُوا۟, إِيمَـٰنًا, أُوتُوا۟', 'Biasanya ditulis dengan hamzah kecil di atas alif (ءَا)'],
    caraBaca: ['Panjangkan 2 harakat sahaja (seperti mad asli).'],
    contoh: ex('badal')
  },
  {
    id: 'silah-towilah',
    nama: 'Mad Silah Towilah (Kubra)',
    ar: 'مد الصلة الطويلة',
    kumpulan: 'hamzah',
    harakat: [4, 5],
    harakatLabel: '4 atau 5 harakat',
    ringkas: "Ha' dhamir di antara dua huruf berbaris, diikuti hamzah.",
    takrif:
      "Ha' dhamir (هُ / هِ — kata ganti diri ketiga lelaki) yang terletak di antara dua huruf berbaris, dan huruf selepasnya ialah hamzah. Bunyi baris ha' disambung dengan wau atau ya kecil lalu dipanjangkan seperti mad jaiz munfasil.",
    kenal: ['Wau kecil (ۥ) atau ya kecil (ۦ) selepas ha\' dhamir bersama tanda mad — cth. مَالَهُۥٓ, عِندَهُۥٓ, بِهِۦٓ', 'Perkataan seterusnya bermula dengan hamzah'],
    caraBaca: ['Panjangkan 4 atau 5 harakat (sama dengan mad jaiz munfasil yang dipilih).', "Jika berhenti pada ha' dhamir, ha' dimatikan dan tiada mad."],
    contoh: ex('silah-towilah')
  },
  {
    id: 'arid-lissukun',
    nama: "Mad 'Arid Lissukun",
    ar: 'المد العارض للسكون',
    kumpulan: 'sukun',
    harakat: [2, 4, 6],
    harakatLabel: '2, 4 atau 6 harakat',
    ringkas: 'Huruf mad diikuti huruf yang dimatikan kerana waqaf (berhenti).',
    takrif:
      "Huruf mad diikuti oleh huruf berbaris yang menjadi sukun hanya kerana pembaca berhenti (waqaf). \"'Arid\" bermaksud mendatang — sukun itu bukan asal.",
    kenal: ['Biasa di hujung ayat — cth. ٱلْعَـٰلَمِينَ, ٱلدِّينِ, نَسْتَعِينُ', 'Berlaku apabila anda berhenti pada perkataan tersebut'],
    caraBaca: ['Matikan huruf terakhir, kemudian panjangkan huruf mad sebelumnya 2, 4 atau 6 harakat.', 'Pilih satu kadar dan kekalkan sepanjang bacaan.', 'Jika disambung (tidak berhenti), dibaca mad asli 2 harakat.'],
    contoh: ex('arid-lissukun')
  },
  {
    id: 'lin',
    nama: 'Mad Lin',
    ar: 'مد اللين',
    kumpulan: 'sukun',
    harakat: [2, 4, 6],
    harakatLabel: '2, 4 atau 6 harakat (ketika waqaf)',
    ringkas: 'Wau atau ya sukun selepas baris atas, diikuti huruf yang dimatikan kerana waqaf.',
    takrif:
      'Huruf lin ialah wau sukun atau ya sukun yang didahului huruf berbaris atas (ـَوْ / ـَيْ). Apabila huruf selepasnya dimatikan kerana waqaf, ia dipanjangkan dengan lembut ("lin" bermaksud lembut).',
    kenal: ['ـَوْ atau ـَيْ di hujung perkataan — cth. قُرَيْشٍ, ٱلْبَيْتِ, خَوْفٍ', 'Berlaku hanya ketika berhenti pada perkataan tersebut'],
    caraBaca: ['Ketika waqaf: panjangkan 2, 4 atau 6 harakat dengan lembut.', 'Ketika disambung: tiada mad (dibaca biasa).'],
    contoh: ex('lin')
  },
  {
    id: 'lazim-kalimi-muthaqqal',
    nama: 'Mad Lazim Kalimi Muthaqqal',
    ar: 'المد اللازم الكلمي المثقل',
    kumpulan: 'sukun',
    harakat: [6],
    harakatLabel: '6 harakat',
    ringkas: 'Huruf mad diikuti huruf bertasydid dalam satu kalimah.',
    takrif:
      'Huruf mad diikuti huruf bertasydid dalam perkataan yang sama. "Lazim" kerana panjangnya tetap (6 harakat), "kalimi" kerana berlaku dalam kalimah, dan "muthaqqal" (berat) kerana ada tasydid.',
    kenal: ['Tanda mad (ـٓ) di atas huruf mad', 'Huruf selepasnya bertasydid (ـّ) — cth. ٱلضَّآلِّينَ, ٱلْحَآقَّةُ, ٱلصَّآخَّةُ'],
    caraBaca: ['Panjangkan tepat 6 harakat (3 alif).', 'Kemudian sebut huruf bertasydid dengan tekanan yang jelas.'],
    contoh: ex('lazim-kalimi-muthaqqal')
  },
  {
    id: 'lazim-kalimi-mukhaffaf',
    nama: 'Mad Lazim Kalimi Mukhaffaf',
    ar: 'المد اللازم الكلمي المخفف',
    kumpulan: 'sukun',
    harakat: [6],
    harakatLabel: '6 harakat',
    ringkas: 'Huruf mad diikuti huruf sukun asli (bukan kerana waqaf) dalam satu kalimah.',
    takrif:
      'Huruf mad diikuti huruf yang sukun asli tanpa tasydid dalam satu kalimah. Dalam riwayat Hafs ia hanya terdapat pada perkataan ءَآلْـَٔـٰنَ di dua tempat dalam surah Yunus (ayat 51 dan 91).',
    kenal: ['Perkataan ءَآلْـَٔـٰنَ — tanda mad di atas alif, diikuti lam sukun'],
    caraBaca: ['Panjangkan 6 harakat, kemudian sebut lam sukun dengan jelas.', 'Riwayat Hafs juga membenarkan tashil (hamzah kedua dibaca antara hamzah dan alif); bacaan dengan mad 6 harakat lebih masyhur.'],
    contoh: ex('lazim-kalimi-mukhaffaf')
  },
  {
    id: 'lazim-harfi-muthaqqal',
    nama: 'Mad Lazim Harfi Muthaqqal',
    ar: 'المد اللازم الحرفي المثقل',
    kumpulan: 'sukun',
    harakat: [6],
    harakatLabel: '6 harakat',
    ringkas: 'Huruf pembuka surah (ejaan tiga huruf) yang huruf akhirnya diidghamkan ke huruf seterusnya.',
    takrif:
      'Berlaku pada huruf pembuka surah yang ejaannya tiga huruf dengan huruf mad di tengah, dan huruf terakhirnya diidghamkan (dimasukkan) ke huruf selepasnya sehingga terhasil sebutan bertasydid.',
    kenal: ['Huruf pembuka surah dengan tanda mad (ـٓ)', 'Huruf seterusnya menyebabkan idgham — cth. "Lām" dalam الٓمٓ, "Sīn" dalam طسٓمٓ'],
    caraBaca: ['Panjangkan 6 harakat.', 'Masukkan bunyi huruf terakhir ke huruf berikutnya (cth. "Lāāām-Mīīīm").'],
    contoh: ex('lazim-harfi-muthaqqal')
  },
  {
    id: 'lazim-harfi-mukhaffaf',
    nama: 'Mad Lazim Harfi Mukhaffaf',
    ar: 'المد اللازم الحرفي المخفف',
    kumpulan: 'sukun',
    harakat: [6],
    harakatLabel: '6 harakat (ع: 4 atau 6)',
    ringkas: 'Huruf pembuka surah (ejaan tiga huruf) tanpa idgham.',
    takrif:
      'Berlaku pada huruf pembuka surah yang ejaannya tiga huruf dengan huruf mad di tengah, dan huruf terakhirnya sukun tanpa idgham. Hurufnya dihimpun dalam ungkapan "نَقَصَ عَسَلُكُمْ": Nūn, Qāf, Ṣād, \'Ain, Sīn, Lām, Kāf, Mīm.',
    kenal: ['Huruf pembuka surah dengan tanda mad (ـٓ) — cth. قٓ, نٓ, صٓ, "Mīm" dalam الٓمٓ'],
    caraBaca: ['Panjangkan 6 harakat.', 'Huruf \'Ain (عٓ) dalam كٓهيعٓصٓ dan حمٓ عٓسٓقٓ boleh dibaca 4 atau 6 harakat (6 lebih utama) kerana ejaannya mengandungi huruf lin.'],
    contoh: ex('lazim-harfi-mukhaffaf')
  },
  {
    id: 'silah-qasirah',
    nama: 'Mad Silah Qasirah (Sughra)',
    ar: 'مد الصلة القصيرة',
    kumpulan: 'lain',
    harakat: [2],
    harakatLabel: '2 harakat',
    ringkas: "Ha' dhamir di antara dua huruf berbaris, tidak diikuti hamzah.",
    takrif:
      "Ha' dhamir yang terletak di antara dua huruf berbaris dan huruf selepasnya bukan hamzah. Baris ha' disambung dengan bunyi wau (jika baris hadapan) atau ya (jika baris bawah).",
    kenal: ["Wau kecil (ۥ) atau ya kecil (ۦ) selepas ha' dhamir, tanpa tanda mad — cth. إِنَّهُۥ كَانَ, بِهِۦ"],
    caraBaca: ['Panjangkan 2 harakat ketika disambung.', "Jika berhenti pada ha' dhamir, ha' dimatikan dan tiada mad."],
    nota: ["Pengecualian dalam riwayat Hafs: فِيهِۦ مُهَانًا (al-Furqan 25:69) dibaca dengan silah walaupun huruf sebelum ha' sukun; يَرْضَهُ لَكُمْ (az-Zumar 39:7) dibaca tanpa silah."],
    contoh: ex('silah-qasirah')
  },
  {
    id: 'iwad',
    nama: "Mad 'Iwad",
    ar: 'مد العوض',
    kumpulan: 'lain',
    harakat: [2],
    harakatLabel: '2 harakat (ketika waqaf)',
    ringkas: 'Berhenti pada tanwin baris atas — tanwin diganti dengan alif.',
    takrif:
      "\"'Iwad\" bermaksud ganti. Apabila berhenti pada huruf yang bertanwin baris atas (ـً), bunyi tanwin digugurkan dan diganti dengan alif yang dipanjangkan 2 harakat.",
    kenal: ['Tanwin baris atas di hujung perkataan, biasanya diikuti alif — cth. تَوَّابًۢا, أَفْوَاجًا, عَلِيمًا'],
    caraBaca: ['Ketika waqaf: gugurkan bunyi "n", baca dengan alif 2 harakat (cth. "tawwābā").', 'Ketika disambung: baca tanwin seperti biasa.', 'Tidak berlaku pada ta marbutah (ـةً) — ia dimatikan menjadi bunyi "h".'],
    contoh: ex('iwad')
  },
  {
    id: 'tamkin',
    nama: 'Mad Tamkin',
    ar: 'مد التمكين',
    kumpulan: 'lain',
    harakat: [2],
    harakatLabel: '2 harakat',
    ringkas: 'Ya bertasydid berbaris bawah bertemu ya sukun.',
    takrif:
      'Berhimpun dua ya dalam satu kalimah: ya pertama bertasydid dan berbaris bawah, ya kedua sukun (huruf mad). "Tamkin" bermaksud menetapkan — kedua-dua ya perlu disebut dengan tetap supaya tasydid dan mad tidak hilang.',
    kenal: ['يِّـ diikuti ya mad — cth. حُيِّيتُم, ٱلنَّبِيِّـۧنَ, عِلِّيِّينَ'],
    caraBaca: ['Tekan tasydid pada ya pertama dengan jelas.', 'Kemudian panjangkan ya mad 2 harakat.'],
    contoh: ex('tamkin')
  },
  {
    id: 'farqi',
    nama: 'Mad Farqi',
    ar: 'مد الفرق',
    kumpulan: 'lain',
    harakat: [6],
    harakatLabel: '6 harakat',
    ringkas: 'Hamzah istifham (soalan) bertemu hamzah wasal "al".',
    takrif:
      'Hamzah istifham (hamzah pertanyaan) masuk ke atas kalimah yang bermula dengan "al" (hamzah wasal), lalu hamzah wasal ditukar menjadi alif yang dipanjangkan. "Farq" bermaksud beza — panjang ini membezakan ayat soalan daripada ayat pernyataan.',
    kenal: ['Perkataan bermula ءَآلْ / ءَآللّ dengan tanda mad — hanya di empat tempat: al-An\'am 6:143 & 6:144 (ءَآلذَّكَرَيْنِ), Yunus 10:59 dan an-Naml 27:59 (ءَآللَّهُ)'],
    caraBaca: ['Panjangkan 6 harakat.', 'Riwayat Hafs juga membenarkan tashil; bacaan dengan mad 6 harakat lebih masyhur.'],
    contoh: ex('farqi')
  }
];

export const HURAIAN_HARAKAT =
  '1 harakat ialah kadar masa menyebut satu huruf berbaris — lebih kurang tempoh membuka atau menggenggam satu jari dengan sederhana. 2 harakat = 1 alif.';

export const SUMBER_TAJWID: SourceRef[] = [
  { label: 'Teks Al-Quran Rasm Uthmani — Quran.com', url: 'https://quran.com' },
  { label: 'Audio ayat — Syeikh Mahmoud Khalil Al-Husary (EveryAyah.com)', url: 'https://everyayah.com' },
  { label: 'Audio perkataan demi perkataan — Quran.com', url: 'https://quran.com' },
  { label: "Matan Tuhfat al-Atfal (Sulaiman al-Jamzuri) — bab hukum mad; riwayat Hafs 'an 'Asim, toriq al-Syatibiyyah" }
];

export const surahLabel = (key: string) => {
  const [s, a] = key.split(':');
  return `${NAMA_SURAH[s] || 'Surah ' + s} ${s}:${a}`;
};
