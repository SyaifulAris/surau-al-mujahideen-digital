import type { InteractiveVideo } from '../types';

// Video sebenar Surau Al-Mujahideen (dibekalkan oleh pihak surau, 3 Disember 2026, ~42 saat).
// ANALISIS VIDEO (dibuat secara visual, bingkai demi bingkai; audio tidak ditranskripsi):
//  0–2 s   : Pintu masuk dibuka; lantai jubin, karpet ruang solat kelihatan.
//  2–7 s   : Ruang solat utama — karpet biru bergaris saf (garisan selari dengan dinding hadapan),
//            dinding hadapan dengan jam & bingkai, rostrum kayu kecil.
//  8–11 s  : Sudut ruang dengan kabinet, kerusi dan tong sampah.
//  12–23 s : Langsir biru (tabir) memisahkan ruang; meja panjang di tepi dinding.
//  24–31 s : Ruang solat bersebelahan dengan sejadah bercorak dan langsir.
//  32–37 s : Pintu "KELUAR" dan notis: "SILA MATIKAN SUIS AIRCOND, LAMPU DAN KIPAS SELEPAS DIGUNAKAN".
//  38–42 s : Keluar ke koridor dengan bangku.
// Tiada wajah jemaah atau kanak-kanak dirakam dalam video ini.

export const VIDEO_SURAU: InteractiveVideo = {
  id: 'jom-kenali-surau',
  title: 'Jom Kenali Surau Kita',
  description: 'Lawatan maya ke Surau Al-Mujahideen. Video akan berhenti dan soalan muncul — jawab untuk meneruskan lawatan!',
  category: 'Adab di surau',
  videoUrl: 'videos/surau-tour.mp4',
  poster: 'videos/surau-tour-poster.jpg',
  kind: 'mp4',
  analysisNote:
    'Soalan disusun berdasarkan analisis visual video sebenar surau. Pentadbir boleh menambah video dan soalan baharu melalui Portal Pentadbir.',
  questions: [
    {
      id: 'vq1',
      time: 1.2,
      question: 'Kita sedang membuka pintu untuk masuk ke surau. Kaki manakah yang disunatkan melangkah dahulu?',
      options: ['Kaki kanan', 'Kaki kiri', 'Melompat dengan dua kaki', 'Tidak mengapa'],
      answer: 0,
      explanation: 'Disunatkan mendahulukan kaki kanan ketika masuk masjid/surau, sambil membaca: "Allāhummaftaḥ lī abwāba raḥmatik" (Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu).',
      source: 'Doa: riwayat Muslim (no. 713). Mendahulukan kanan: Sahih al-Bukhari, Kitab al-Solat, bab mendahulukan kanan ketika masuk masjid.'
    },
    {
      id: 'vq2',
      time: 3.4,
      question: 'Lihat garisan-garisan pada karpet ruang solat ini. Apakah fungsinya?',
      options: ['Membantu jemaah meluruskan dan merapatkan saf', 'Hiasan semata-mata', 'Laluan untuk berjalan', 'Tempat meletak kasut'],
      answer: 0,
      explanation: 'Garisan saf membantu jemaah berdiri lurus dan rapat. Nabi SAW bersabda: "Luruskanlah saf-saf kamu, kerana meluruskan saf itu sebahagian daripada kesempurnaan solat."',
      source: 'Riwayat al-Bukhari dan Muslim'
    },
    {
      id: 'vq3',
      time: 6.2,
      question: 'Saf disusun selari dengan dinding hadapan ini. Jika hanya ada seorang imam dan seorang makmum lelaki, di manakah makmum berdiri?',
      options: ['Di sebelah kanan imam, berundur sedikit', 'Di sebelah kiri imam', 'Di belakang imam, seorang diri', 'Di hadapan imam'],
      board: [
        { x: 1, y: 0.45 },
        { x: -1, y: 0.45 },
        { x: 0, y: 1.3 },
        { x: 0, y: -1 }
      ],
      answer: 0,
      explanation: 'Makmum seorang berdiri di kanan imam dan disunatkan berundur sedikit. Cuba permainan "Jom Betulkan Saf" untuk berlatih!',
      source: 'Hadis Ibn Abbas r.a., riwayat al-Bukhari dan Muslim'
    },
    {
      id: 'vq4',
      time: 14.5,
      question: 'Ruang solat ini mempunyai langsir yang memisahkan ruang. Bagaimanakah susunan saf yang disunatkan bagi lelaki dewasa, kanak-kanak lelaki dan wanita?',
      options: ['Lelaki dewasa → kanak-kanak lelaki → wanita', 'Wanita → kanak-kanak → lelaki', 'Kanak-kanak → lelaki → wanita', 'Tiada susunan'],
      answer: 0,
      explanation: 'Dalam Mazhab Syafie, susunan yang disunatkan ialah lelaki dewasa, kanak-kanak lelaki, kemudian wanita. Jika saf hadapan tidak penuh, kanak-kanak boleh melengkapkannya.',
      source: 'Al-Fiqh al-Manhaji; Sahih Muslim — hadis saf'
    },
    {
      id: 'vq5',
      time: 26.5,
      question: 'Sejadah di ruang ini tersusun kemas. Apakah yang patut kita lakukan selepas menggunakan sejadah?',
      options: ['Lipat dan susun semula dengan kemas', 'Tinggalkan bersepah', 'Bawa pulang ke rumah', 'Letak di tepi pintu'],
      answer: 0,
      explanation: 'Menjaga kebersihan dan kekemasan surau ialah tanggungjawab bersama. "Bersuci itu separuh daripada iman."',
      source: 'Hadis 40 Imam Nawawi, no. 23 (riwayat Muslim)'
    },
    {
      id: 'vq6',
      time: 37.4,
      question: 'Baca notis di sebelah pintu keluar. Apakah yang diminta oleh pihak surau?',
      options: ['Matikan suis aircond, lampu dan kipas selepas digunakan', 'Buka semua lampu sepanjang malam', 'Tinggalkan kasut di dalam', 'Jangan tutup pintu'],
      answer: 0,
      explanation: 'Notis surau: "Sila matikan suis aircond, lampu dan kipas selepas digunakan." Menjaga harta surau dan tidak membazir — Allah berfirman: "…dan jangan pula kamu melampau; sesungguhnya Allah tidak suka akan orang-orang yang melampaui batas" (al-A‘raf 7:31, Tafsir Pimpinan ar-Rahman).',
      source: 'Notis di Surau Al-Mujahideen; al-Quran, al-A‘raf 7:31'
    },
    {
      id: 'vq7',
      time: 40.5,
      question: 'Kita sudah keluar dari surau. Apakah doa ketika keluar dari masjid/surau?',
      options: ['Allāhumma innī as’aluka min faḍlik', 'Allāhummaftaḥ lī abwāba raḥmatik', 'Bismika Allāhumma amūtu wa aḥyā', 'Ghufrānak'],
      answer: 0,
      explanation: '"Allāhumma innī as’aluka min faḍlik" — Ya Allah, sesungguhnya aku memohon kurniaan-Mu. Keluar dengan kaki kiri.',
      source: 'Riwayat Muslim (no. 713)'
    }
  ]
};
