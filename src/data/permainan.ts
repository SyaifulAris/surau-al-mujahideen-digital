import type { Level } from '../types';

// Kandungan permainan. STATUS: MENUNGGU SEMAKAN ustaz/ustazah surau.

export const LEVELS: { id: Level; label: string; umur: string; emoji: string }[] = [
  { id: 'junior', label: 'Junior', umur: '5–8 tahun', emoji: '🌱' },
  { id: 'intermediate', label: 'Intermediate', umur: '9–12 tahun', emoji: '🌿' },
  { id: 'advanced', label: 'Advanced', umur: '13 tahun & dewasa', emoji: '🌳' }
];

// ─────────────────── GAME 1: JOM BETULKAN SAF ───────────────────
export type Piece = 'lelaki' | 'wanita' | 'kanak' | 'baru';
export type Verdict = 'afdal' | 'sah' | 'tidak-sah';

export interface SafSlot {
  id: string;
  x: number; // -2..2 (kiri ke kanan dari pandangan belakang jemaah, kiblat di atas)
  y: number; // 0 = baris imam; nilai positif = ke belakang
  label: string;
}

export interface SafScenario {
  id: string;
  level: Level;
  tajuk: string;
  situasi: string;
  pieces: { id: string; type: Piece; label: string }[];
  fixed?: { id: string; type: Piece | 'imam'; label: string; slot: string }[];
  slots: SafSlot[];
  // penilaian bagi setiap kepingan pada setiap slot (slot yang tidak disenaraikan = 'sah' dengan nota umum)
  rules: Record<string, Record<string, { v: Verdict; nota: string }>>;
  jawapan: Record<string, string>;
  huraian: string;
  sumber: string;
}

const S = {
  depan: { id: 'depan', x: 0, y: -1, label: 'Di hadapan imam' },
  kananSebaris: { id: 'kananSebaris', x: 1, y: 0, label: 'Kanan imam, sebaris' },
  kananUndur: { id: 'kananUndur', x: 1, y: 0.45, label: 'Kanan imam, undur sedikit' },
  kiriUndur: { id: 'kiriUndur', x: -1, y: 0.45, label: 'Kiri imam, undur sedikit' },
  kiriSebaris: { id: 'kiriSebaris', x: -1, y: 0, label: 'Kiri imam, sebaris' },
  b1tengah: { id: 'b1tengah', x: 0, y: 1.2, label: 'Saf 1, belakang imam' },
  b1kanan: { id: 'b1kanan', x: 0.8, y: 1.2, label: 'Saf 1, kanan' },
  b1kiri: { id: 'b1kiri', x: -0.8, y: 1.2, label: 'Saf 1, kiri' },
  b1kanan2: { id: 'b1kanan2', x: 1.6, y: 1.2, label: 'Saf 1, hujung kanan' },
  b2tengah: { id: 'b2tengah', x: 0, y: 2.3, label: 'Saf 2, tengah' },
  b2kanan: { id: 'b2kanan', x: 0.8, y: 2.3, label: 'Saf 2, kanan' },
  b2kiri: { id: 'b2kiri', x: -0.8, y: 2.3, label: 'Saf 2, kiri' },
  b3kanan: { id: 'b3kanan', x: 0.4, y: 3.4, label: 'Saf 3, kanan' },
  b3kiri: { id: 'b3kiri', x: -0.4, y: 3.4, label: 'Saf 3, kiri' }
} satisfies Record<string, SafSlot>;

export const SAF_SLOTS: Record<string, SafSlot> = { ...S, imam: { id: 'imam', x: 0, y: 0, label: 'Imam' } };

const imamFixed = { id: 'imam', type: 'imam' as const, label: 'Imam', slot: 'imam' };
const DEPAN_TIDAK_SAH = { v: 'tidak-sah' as Verdict, nota: 'Makmum tidak boleh berada di hadapan imam (tumit mendahului tumit imam). Solat makmum tidak sah dalam Mazhab Syafie.' };

export const SAF_SCENARIOS: SafScenario[] = [
  {
    id: 'saf-1',
    level: 'junior',
    tajuk: 'Imam + seorang makmum lelaki',
    situasi: 'Ahmad mahu solat berjemaah bersama Pak Imam. Di manakah Ahmad patut berdiri?',
    pieces: [{ id: 'm1', type: 'lelaki', label: 'Ahmad' }],
    fixed: [imamFixed],
    slots: [S.depan, S.kiriSebaris, S.kananSebaris, S.kananUndur, S.kiriUndur, S.b1tengah],
    rules: {
      m1: {
        kananUndur: { v: 'afdal', nota: 'Tepat! Di kanan imam dan berundur sedikit — inilah yang disunatkan.' },
        kananSebaris: { v: 'sah', nota: 'Sah. Lebih baik berundur sedikit supaya tidak sebaris tepat dengan imam.' },
        kiriUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Nabi SAW memindahkan Ibn Abbas r.a. dari kiri ke kanan baginda.' },
        kiriSebaris: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Makmum seorang sepatutnya di kanan imam.' },
        b1tengah: { v: 'sah', nota: 'Sah, tetapi makruh berdiri seorang diri di belakang sedangkan ada ruang di sebelah imam.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { m1: 'kananUndur' },
    huraian: 'Apabila hanya seorang makmum lelaki, dia berdiri di sebelah kanan imam dan disunatkan berundur sedikit ke belakang.',
    sumber: 'Hadis Ibn Abbas r.a., riwayat al-Bukhari dan Muslim; Al-Fiqh al-Manhaji'
  },
  {
    id: 'saf-2',
    level: 'junior',
    tajuk: 'Imam + dua makmum lelaki',
    situasi: 'Ali dan Hasan mahu solat Maghrib bersama Pak Imam. Susun kedudukan mereka.',
    pieces: [
      { id: 'm1', type: 'lelaki', label: 'Ali' },
      { id: 'm2', type: 'lelaki', label: 'Hasan' }
    ],
    fixed: [imamFixed],
    slots: [S.depan, S.kiriSebaris, S.kananSebaris, S.b1kiri, S.b1kanan, S.b2tengah],
    rules: {
      m1: {
        b1kiri: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        b1kanan: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        kananSebaris: { v: 'sah', nota: 'Sah, tetapi bagi dua makmum, yang afdal ialah berdiri di belakang imam.' },
        kiriSebaris: { v: 'sah', nota: 'Sah, tetapi bagi dua makmum, yang afdal ialah berdiri di belakang imam.' },
        b2tengah: { v: 'sah', nota: 'Sah, tetapi saf pertama perlu dipenuhkan dahulu.' },
        depan: DEPAN_TIDAK_SAH
      },
      m2: {
        b1kiri: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        b1kanan: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        kananSebaris: { v: 'sah', nota: 'Sah, tetapi bagi dua makmum, yang afdal ialah berdiri di belakang imam.' },
        kiriSebaris: { v: 'sah', nota: 'Sah, tetapi bagi dua makmum, yang afdal ialah berdiri di belakang imam.' },
        b2tengah: { v: 'sah', nota: 'Sah, tetapi saf pertama perlu dipenuhkan dahulu.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { m1: 'b1kanan', m2: 'b1kiri' },
    huraian: 'Dua makmum lelaki atau lebih berdiri dalam satu saf di belakang imam; imam berada di tengah-tengah saf.',
    sumber: 'Hadis Jabir r.a., riwayat Muslim; Al-Fiqh al-Manhaji'
  },
  {
    id: 'saf-3',
    level: 'intermediate',
    tajuk: 'Imam + seorang makmum wanita',
    situasi: 'Encik Rahman mengimamkan isterinya, Puan Siti, di rumah. Di manakah Puan Siti berdiri?',
    pieces: [{ id: 'w1', type: 'wanita', label: 'Puan Siti' }],
    fixed: [{ id: 'imam', type: 'imam', label: 'Encik Rahman (imam)', slot: 'imam' }],
    slots: [S.depan, S.kananSebaris, S.kananUndur, S.kiriUndur, S.b1tengah],
    rules: {
      w1: {
        b1tengah: { v: 'afdal', nota: 'Tepat! Makmum wanita berdiri di belakang imam lelaki walaupun seorang.' },
        kananUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Makmum wanita sepatutnya di belakang imam.' },
        kananSebaris: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Makmum wanita sepatutnya di belakang imam.' },
        kiriUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Makmum wanita sepatutnya di belakang imam.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { w1: 'b1tengah' },
    huraian: 'Makmum wanita berdiri di belakang imam lelaki, bukan di sebelahnya.',
    sumber: 'Hadis Anas r.a., riwayat Muslim; Al-Fiqh al-Manhaji'
  },
  {
    id: 'saf-4',
    level: 'intermediate',
    tajuk: 'Imam + makmum lelaki + makmum wanita',
    situasi: 'Pak Imam, Umar dan Kak Aisyah solat berjemaah. Susun kedudukan Umar dan Kak Aisyah.',
    pieces: [
      { id: 'm1', type: 'lelaki', label: 'Umar' },
      { id: 'w1', type: 'wanita', label: 'Kak Aisyah' }
    ],
    fixed: [imamFixed],
    slots: [S.depan, S.kananUndur, S.kiriUndur, S.b1tengah, S.b2tengah],
    rules: {
      m1: {
        kananUndur: { v: 'afdal', nota: 'Tepat! Makmum lelaki seorang berdiri di kanan imam.' },
        kiriUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah; makmum lelaki seorang di kanan imam.' },
        b1tengah: { v: 'sah', nota: 'Sah, tetapi makmum lelaki seorang lebih baik di kanan imam.' },
        b2tengah: { v: 'sah', nota: 'Sah, tetapi kedudukan ini untuk makmum wanita.' },
        depan: DEPAN_TIDAK_SAH
      },
      w1: {
        b1tengah: { v: 'afdal', nota: 'Bagus! Wanita berdiri di belakang.' },
        b2tengah: { v: 'afdal', nota: 'Bagus! Wanita berdiri di belakang.' },
        kananUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Wanita berdiri di belakang.' },
        kiriUndur: { v: 'sah', nota: 'Sah tetapi menyalahi sunnah. Wanita berdiri di belakang.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { m1: 'kananUndur', w1: 'b1tengah' },
    huraian: 'Makmum lelaki berdiri di kanan imam, dan makmum wanita di belakang mereka. Anas r.a. berkata: Nabi SAW solat bersamaku dan seorang wanita daripada keluargaku; baginda meletakkanku di kanannya dan wanita itu di belakang kami.',
    sumber: 'Hadis Anas r.a., riwayat Muslim'
  },
  {
    id: 'saf-5a',
    level: 'advanced',
    tajuk: 'Makmum baharu tiba (Langkah 1)',
    situasi: 'Zaid sedang solat di kanan imam. Bilal baru tiba dan mahu menyertai jemaah. Di manakah Bilal berdiri ketika mula-mula masuk?',
    pieces: [{ id: 'n1', type: 'baru', label: 'Bilal (baru tiba)' }],
    fixed: [imamFixed, { id: 'z', type: 'lelaki', label: 'Zaid', slot: 'kananUndur' }],
    slots: [S.depan, S.kiriUndur, S.b1tengah, S.b2tengah],
    rules: {
      n1: {
        kiriUndur: { v: 'afdal', nota: 'Tepat! Bilal mula berdiri di kiri imam, kemudian kedua-dua makmum berundur ke belakang (atau imam maju ke hadapan).' },
        b1tengah: { v: 'sah', nota: 'Sah. Ada ulama membenarkan terus ke belakang dan menarik makmum pertama dengan lembut, tetapi cara yang disebut dalam hadis ialah berdiri di kiri imam dahulu.' },
        b2tengah: { v: 'sah', nota: 'Sah tetapi makruh berdiri seorang diri jauh di belakang.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { n1: 'kiriUndur' },
    huraian: 'Makmum baharu berdiri di kiri imam, kemudian kedua-dua makmum berundur membentuk saf di belakang imam — sebagaimana Jabir dan Jabbar r.a. dipindahkan oleh Nabi SAW ke belakang baginda.',
    sumber: 'Hadis Jabir r.a., riwayat Muslim'
  },
  {
    id: 'saf-5b',
    level: 'advanced',
    tajuk: 'Makmum baharu tiba (Langkah 2)',
    situasi: 'Kini ada dua makmum lelaki: Zaid dan Bilal. Selepas bergerak dengan tenang, di manakah kedudukan akhir mereka?',
    pieces: [
      { id: 'z', type: 'lelaki', label: 'Zaid' },
      { id: 'n1', type: 'baru', label: 'Bilal' }
    ],
    fixed: [imamFixed],
    slots: [S.depan, S.kiriUndur, S.kananUndur, S.b1kiri, S.b1kanan],
    rules: {
      z: {
        b1kanan: { v: 'afdal', nota: 'Bagus! Zaid berundur ke saf belakang imam.' },
        b1kiri: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        kananUndur: { v: 'sah', nota: 'Sah, tetapi apabila makmum sudah dua orang, yang afdal ialah berundur ke belakang imam.' },
        kiriUndur: { v: 'sah', nota: 'Sah, tetapi yang afdal ialah berundur ke belakang imam.' },
        depan: DEPAN_TIDAK_SAH
      },
      n1: {
        b1kiri: { v: 'afdal', nota: 'Bagus! Bilal berundur ke saf belakang imam.' },
        b1kanan: { v: 'afdal', nota: 'Bagus! Berada di saf belakang imam.' },
        kiriUndur: { v: 'sah', nota: 'Sah, tetapi yang afdal ialah berundur ke belakang imam.' },
        kananUndur: { v: 'sah', nota: 'Sah, tetapi yang afdal ialah berundur ke belakang imam.' },
        depan: DEPAN_TIDAK_SAH
      }
    },
    jawapan: { z: 'b1kanan', n1: 'b1kiri' },
    huraian: 'Kedua-dua makmum berundur dengan pergerakan yang sedikit dan tenang untuk membentuk saf di belakang imam. Pergerakan kecil kerana menyempurnakan saf tidak membatalkan solat.',
    sumber: 'Hadis Jabir r.a., riwayat Muslim; Al-Fiqh al-Manhaji'
  },
  {
    id: 'saf-6',
    level: 'advanced',
    tajuk: 'Saf lengkap: lelaki, kanak-kanak, wanita',
    situasi: 'Jemaah Isyak: dua lelaki dewasa, dua kanak-kanak lelaki dan dua wanita. Susun saf mengikut sunnah.',
    pieces: [
      { id: 'm1', type: 'lelaki', label: 'Pak Hamid' },
      { id: 'm2', type: 'lelaki', label: 'Abang Faiz' },
      { id: 'k1', type: 'kanak', label: 'Adik Amir' },
      { id: 'k2', type: 'kanak', label: 'Adik Irfan' },
      { id: 'w1', type: 'wanita', label: 'Mak Cik Ros' },
      { id: 'w2', type: 'wanita', label: 'Kak Nur' }
    ],
    fixed: [imamFixed],
    slots: [S.depan, S.b1kiri, S.b1kanan, S.b2kiri, S.b2kanan, S.b3kiri, S.b3kanan],
    rules: Object.fromEntries(
      (['m1', 'm2', 'k1', 'k2', 'w1', 'w2'] as const).map((id) => {
        const t = id[0];
        const r: Record<string, { v: Verdict; nota: string }> = { depan: DEPAN_TIDAK_SAH };
        for (const s of ['b1kiri', 'b1kanan']) r[s] = t === 'm' ? { v: 'afdal', nota: 'Lelaki dewasa di saf pertama — tepat.' } : t === 'k' ? { v: 'sah', nota: 'Sah dan harus, terutama jika saf hadapan belum penuh. Namun susunan sunat: lelaki dewasa dahulu.' } : { v: 'sah', nota: 'Sah (tidak membatalkan solat dalam Mazhab Syafie), tetapi makruh; wanita sepatutnya di saf belakang.' };
        for (const s of ['b2kiri', 'b2kanan']) r[s] = t === 'k' ? { v: 'afdal', nota: 'Kanak-kanak lelaki di saf kedua — tepat.' } : t === 'm' ? { v: 'sah', nota: 'Sah, tetapi lelaki dewasa sepatutnya memenuhkan saf pertama.' } : { v: 'sah', nota: 'Sah, tetapi wanita lebih afdal di saf paling belakang.' };
        for (const s of ['b3kiri', 'b3kanan']) r[s] = t === 'w' ? { v: 'afdal', nota: 'Wanita di saf paling belakang — tepat.' } : { v: 'sah', nota: 'Sah, tetapi kedudukan ini sepatutnya untuk saf wanita.' };
        return [id, r];
      })
    ),
    jawapan: { m1: 'b1kanan', m2: 'b1kiri', k1: 'b2kanan', k2: 'b2kiri', w1: 'b3kanan', w2: 'b3kiri' },
    huraian: 'Susunan yang disunatkan: lelaki dewasa, kanak-kanak lelaki, kemudian wanita. Jika saf hadapan tidak penuh, kanak-kanak boleh melengkapkannya. Perbezaan ini melibatkan kesempurnaan (afdal), bukan kesahan solat.',
    sumber: 'Al-Fiqh al-Manhaji; Sahih Muslim — hadis saf terbaik bagi lelaki dan wanita'
  }
];

// ─────────────────── GAME 2: SUSUN LANGKAH WUDUK ───────────────────
export interface StepItem {
  id: string;
  label: string;
  jenis: 'fardu' | 'sunat';
}
export const WUDUK_STEPS: Record<Level, StepItem[]> = {
  junior: [
    { id: 'w-muka', label: 'Niat dan basuh muka', jenis: 'fardu' },
    { id: 'w-tangan', label: 'Basuh tangan hingga siku', jenis: 'fardu' },
    { id: 'w-kepala', label: 'Sapu sebahagian kepala', jenis: 'fardu' },
    { id: 'w-kaki', label: 'Basuh kaki hingga buku lali', jenis: 'fardu' }
  ],
  intermediate: [
    { id: 'w-bismillah', label: 'Baca Bismillah', jenis: 'sunat' },
    { id: 'w-tapak', label: 'Basuh kedua tapak tangan', jenis: 'sunat' },
    { id: 'w-kumur', label: 'Berkumur-kumur', jenis: 'sunat' },
    { id: 'w-muka', label: 'Niat dan basuh muka', jenis: 'fardu' },
    { id: 'w-tangan', label: 'Basuh tangan hingga siku', jenis: 'fardu' },
    { id: 'w-kepala', label: 'Sapu sebahagian kepala', jenis: 'fardu' },
    { id: 'w-kaki', label: 'Basuh kaki hingga buku lali', jenis: 'fardu' }
  ],
  advanced: [
    { id: 'w-bismillah', label: 'Baca Bismillah', jenis: 'sunat' },
    { id: 'w-tapak', label: 'Basuh kedua tapak tangan', jenis: 'sunat' },
    { id: 'w-kumur', label: 'Berkumur-kumur', jenis: 'sunat' },
    { id: 'w-hidung', label: 'Masukkan air ke hidung (istinsyaq)', jenis: 'sunat' },
    { id: 'w-muka', label: 'Niat dan basuh muka', jenis: 'fardu' },
    { id: 'w-tangan', label: 'Basuh tangan hingga siku (kanan dahulu)', jenis: 'fardu' },
    { id: 'w-kepala', label: 'Sapu sebahagian kepala', jenis: 'fardu' },
    { id: 'w-telinga', label: 'Sapu kedua telinga', jenis: 'sunat' },
    { id: 'w-kaki', label: 'Basuh kaki hingga buku lali (kanan dahulu)', jenis: 'fardu' },
    { id: 'w-doa', label: 'Doa selepas wuduk', jenis: 'sunat' }
  ]
};

// ─────────────────── GAME 3: SUSUN PERGERAKAN SOLAT ───────────────────
export const SOLAT_SEQUENCES: Record<Level, { tajuk: string; steps: StepItem[] }> = {
  junior: {
    tajuk: 'Satu rakaat solat',
    steps: [
      { id: 's-berdiri', label: 'Berdiri & takbir', jenis: 'fardu' },
      { id: 's-rukuk', label: 'Rukuk', jenis: 'fardu' },
      { id: 's-iktidal', label: 'Iktidal', jenis: 'fardu' },
      { id: 's-sujud1', label: 'Sujud', jenis: 'fardu' },
      { id: 's-duduk', label: 'Duduk antara dua sujud', jenis: 'fardu' },
      { id: 's-sujud2', label: 'Sujud kali kedua', jenis: 'fardu' }
    ]
  },
  intermediate: {
    tajuk: 'Rakaat kedua solat Subuh hingga salam',
    steps: [
      { id: 's-fatihah', label: 'Baca al-Fatihah', jenis: 'fardu' },
      { id: 's-surah', label: 'Baca surah', jenis: 'sunat' },
      { id: 's-rukuk', label: 'Rukuk', jenis: 'fardu' },
      { id: 's-iktidal-qunut', label: 'Iktidal & doa qunut', jenis: 'fardu' },
      { id: 's-sujud1', label: 'Sujud', jenis: 'fardu' },
      { id: 's-duduk', label: 'Duduk antara dua sujud', jenis: 'fardu' },
      { id: 's-sujud2', label: 'Sujud kali kedua', jenis: 'fardu' },
      { id: 's-tahiyat-akhir', label: 'Tahiyat akhir', jenis: 'fardu' },
      { id: 's-salam', label: 'Salam', jenis: 'fardu' }
    ]
  },
  advanced: {
    tajuk: 'Rangka solat Zohor (4 rakaat)',
    steps: [
      { id: 'z-niat', label: 'Niat & takbiratul ihram', jenis: 'fardu' },
      { id: 'z-iftitah', label: 'Doa iftitah', jenis: 'sunat' },
      { id: 'z-r1', label: 'Rakaat 1: al-Fatihah, surah, rukuk, iktidal, dua sujud', jenis: 'fardu' },
      { id: 'z-r2', label: 'Rakaat 2: al-Fatihah, surah, rukuk, iktidal, dua sujud', jenis: 'fardu' },
      { id: 'z-tahiyat-awal', label: 'Tahiyat awal', jenis: 'sunat' },
      { id: 'z-r3', label: 'Rakaat 3: al-Fatihah, rukuk, iktidal, dua sujud', jenis: 'fardu' },
      { id: 'z-r4', label: 'Rakaat 4: al-Fatihah, rukuk, iktidal, dua sujud', jenis: 'fardu' },
      { id: 'z-tahiyat-akhir', label: 'Tahiyat akhir & selawat', jenis: 'fardu' },
      { id: 'z-salam', label: 'Salam', jenis: 'fardu' }
    ]
  }
};

// ─────────────────── GAME 4: APA PERLU SAYA BUAT? ───────────────────
export interface Senario {
  id: string;
  level: Level;
  situasi: string;
  pilihan: string[];
  jawapan: number;
  huraian: string;
  sumber: string;
}
export const SENARIO: Senario[] = [
  { id: 'sn1', level: 'junior', situasi: 'Anda ingin solat berjemaah bersama seorang rakan lelaki. Di manakah kedudukan makmum?', pilihan: ['Di sebelah kanan imam, sedikit ke belakang', 'Di sebelah kiri imam', 'Di hadapan imam', 'Jauh di belakang'], jawapan: 0, huraian: 'Makmum seorang berdiri di kanan imam dan berundur sedikit.', sumber: 'Hadis Ibn Abbas r.a., riwayat al-Bukhari dan Muslim' },
  { id: 'sn2', level: 'junior', situasi: 'Telefon anda berbunyi ketika solat. Apakah tindakan terbaik?', pilihan: ['Matikan dengan pergerakan yang sedikit, dan senyapkan sebelum solat selepas ini', 'Jawab panggilan', 'Biarkan berbunyi lama', 'Berhenti solat dan berbual'], jawapan: 0, huraian: 'Pergerakan sedikit tidak membatalkan solat. Sebaiknya senyapkan telefon sebelum solat.', sumber: 'Al-Fiqh al-Manhaji — pergerakan dalam solat' },
  { id: 'sn3', level: 'junior', situasi: 'Anda melihat sampah di ruang solat surau. Apa yang patut dilakukan?', pilihan: ['Kutip dan buang ke dalam tong sampah', 'Biarkan sahaja', 'Tolak ke bawah sejadah', 'Ambil gambar dan pergi'], jawapan: 0, huraian: 'Bersuci dan kebersihan sebahagian daripada iman.', sumber: 'Hadis 40 Imam Nawawi, no. 23 (riwayat Muslim)' },
  { id: 'sn4', level: 'intermediate', situasi: 'Anda tiba di surau ketika imam sedang rukuk. Apakah tindakan anda?', pilihan: ['Takbiratul ihram sambil berdiri, kemudian rukuk mengikut imam', 'Terus rukuk tanpa takbir', 'Tunggu imam berdiri rakaat seterusnya', 'Berlari supaya sempat'], jawapan: 0, huraian: 'Takbiratul ihram mesti dalam keadaan berdiri. Jika sempat tomakninah dalam rukuk bersama imam, rakaat itu dikira.', sumber: 'Al-Fiqh al-Manhaji — makmum masbuk' },
  { id: 'sn5', level: 'intermediate', situasi: 'Anda terlupa tahiyat awal dan sudah berdiri tegak untuk rakaat ketiga. Apakah tindakan seterusnya?', pilihan: ['Teruskan solat dan sujud sahwi sebelum salam', 'Duduk semula untuk tahiyat awal', 'Batalkan solat', 'Ulang rakaat kedua'], jawapan: 0, huraian: 'Tahiyat awal ialah sunat ab‘adh. Jika sudah berdiri tegak, teruskan dan sujud sahwi.', sumber: 'Al-Fiqh al-Manhaji — sujud sahwi' },
  { id: 'sn6', level: 'intermediate', situasi: 'Anda tidak pasti sama ada sudah solat tiga atau empat rakaat. Apakah tindakan yang sesuai?', pilihan: ['Ambil tiga (yang yakin), tambah satu rakaat, sujud sahwi', 'Ambil empat dan terus salam', 'Tanya jemaah di sebelah', 'Tinggalkan solat'], jawapan: 0, huraian: 'Bina atas yang yakin iaitu bilangan paling sedikit.', sumber: 'Hadis Abu Sa‘id al-Khudri r.a., riwayat Muslim' },
  { id: 'sn7', level: 'intermediate', situasi: 'Ketika solat, anda ragu-ragu sama ada wuduk sudah terbatal, tetapi tidak yakin.', pilihan: ['Teruskan solat kerana asalnya anda dalam keadaan suci', 'Terus keluar ambil wuduk', 'Ulang solat tiga kali', 'Berhenti solat dan tidur'], jawapan: 0, huraian: 'Keyakinan tidak hilang dengan keraguan. Nabi SAW menyuruh tidak berpaling sehingga mendengar bunyi atau mencium bau.', sumber: 'Riwayat al-Bukhari dan Muslim' },
  { id: 'sn8', level: 'advanced', situasi: 'Imam bangun untuk rakaat kelima ketika solat Isyak. Anda yakin itu rakaat tambahan.', pilihan: ['Tegur dengan "Subhanallah" dan jangan ikut; tunggu atau mufaraqah', 'Ikut sahaja imam', 'Bercakap kepada imam', 'Keluar dari surau'], jawapan: 0, huraian: 'Makmum tidak boleh mengikut rakaat tambahan yang diyakini. Tegur dengan tasbih (lelaki) atau tepuk (wanita).', sumber: 'Riwayat al-Bukhari dan Muslim; Al-Fiqh al-Manhaji' },
  { id: 'sn9', level: 'advanced', situasi: 'Wuduk imam terbatal ketika rakaat kedua. Anda berada betul-betul di belakangnya.', pilihan: ['Imam boleh menarik anda menggantikannya; anda meneruskan dari rakaat kedua', 'Semua makmum perlu mengulang solat', 'Tunggu imam ambil wuduk', 'Solat makmum batal'], jawapan: 0, huraian: 'Disunatkan istikhlaf: imam melantik pengganti. Solat makmum tidak batal.', sumber: 'Al-Fiqh al-Manhaji — istikhlaf' },
  { id: 'sn10', level: 'advanced', situasi: 'Anda dalam perjalanan 200 km dari Kuala Lumpur untuk ziarah keluarga selama dua hari. Bagaimana solat Zohor dan Asar?', pilihan: ['Boleh jamak dan qasar kerana memenuhi syarat musafir', 'Wajib solat penuh setiap waktu', 'Tidak perlu solat', 'Hanya boleh qasar Maghrib'], jawapan: 0, huraian: 'Jarak melebihi dua marhalah dan tidak berniat menetap empat hari — harus jamak dan qasar.', sumber: 'Al-Fiqh al-Manhaji — solat musafir' },
  { id: 'sn11', level: 'junior', situasi: 'Seseorang sedang solat di hadapan anda dan anda mahu ke rak al-Quran.', pilihan: ['Tunggu atau lalu di belakangnya, jangan melintas di hadapannya', 'Lalu cepat-cepat di hadapannya', 'Tolak dia ke tepi', 'Panggil namanya'], jawapan: 0, huraian: 'Dilarang melintas di hadapan orang yang sedang solat.', sumber: 'Riwayat al-Bukhari dan Muslim' },
  { id: 'sn12', level: 'advanced', situasi: 'Tiada air dan waktu Asar hampir habis di kawasan pembinaan.', pilihan: ['Bertayammum dengan debu tanah yang suci, kemudian solat', 'Tinggalkan solat', 'Qada selepas Maghrib tanpa sebab', 'Solat tanpa bersuci'], jawapan: 0, huraian: 'Tayammum diharuskan apabila tiada air selepas berusaha mencarinya.', sumber: 'Al-Fiqh al-Manhaji — tayammum' }
];

// ─────────────────── GAME 8: DETEKTIF KESILAPAN ───────────────────
export type DetektifKategori = 'batal' | 'betulkan' | 'bukan-salah';
export interface DetektifItem {
  id: string;
  x: number; // peratus
  y: number;
  icon: string;
  label: string;
  kategori: DetektifKategori;
  huraian: string;
}
export interface DetektifScene {
  id: string;
  tajuk: string;
  level: Level;
  arahan: string;
  jenis: 'saf' | 'ruang';
  items: DetektifItem[];
}
export const DETEKTIF: DetektifScene[] = [
  {
    id: 'det-saf',
    tajuk: 'Saf Solat Maghrib',
    level: 'intermediate',
    jenis: 'saf',
    arahan: 'Ketik setiap perkara yang PERLU DIPERBETULKAN. Hati-hati: ada perkara yang bukan kesalahan!',
    items: [
      { id: 'd1', x: 62, y: 15, icon: 'user', label: 'Makmum di hadapan imam', kategori: 'batal', huraian: 'Makmum yang berada di hadapan imam — solatnya tidak sah dalam Mazhab Syafie. Dia perlu berundur ke saf.' },
      { id: 'd2', x: 50, y: 52, icon: 'gap', label: 'Ruang kosong dalam saf', kategori: 'betulkan', huraian: 'Saf perlu dirapatkan. Ia sunat yang sangat dituntut, tetapi saf yang renggang tidak membatalkan solat.' },
      { id: 'd3', x: 30, y: 78, icon: 'user', label: 'Saf kedua dimulakan sedangkan saf pertama belum penuh', kategori: 'betulkan', huraian: 'Penuhkan saf hadapan dahulu. Ia menyalahi sunnah tetapi solat tetap sah.' },
      { id: 'd4', x: 70, y: 52, icon: 'kopiah', label: 'Jemaah tidak memakai kopiah', kategori: 'bukan-salah', huraian: 'Bukan kesalahan. Menutup kepala ialah adab yang baik, tetapi tidak menjejaskan sah solat lelaki.' },
      { id: 'd5', x: 88, y: 52, icon: 'child', label: 'Kanak-kanak di hujung saf lelaki', kategori: 'bukan-salah', huraian: 'Bukan kesalahan. Kanak-kanak boleh melengkapkan saf, dan ramai ulama berpandangan dia tidak perlu dialihkan.' },
      { id: 'd6', x: 15, y: 52, icon: 'phone', label: 'Telefon berbunyi', kategori: 'betulkan', huraian: 'Senyapkan telefon sebelum solat supaya tidak mengganggu khusyuk jemaah.' }
    ]
  },
  {
    id: 'det-ruang',
    tajuk: 'Ruang Surau Selepas Isyak',
    level: 'junior',
    jenis: 'ruang',
    arahan: 'Ketik perkara yang perlu diperbetulkan di ruang surau ini.',
    items: [
      { id: 'r1', x: 18, y: 70, icon: 'footprints', label: 'Kasut di atas karpet', kategori: 'betulkan', huraian: 'Kasut disusun di rak luar supaya karpet ruang solat sentiasa bersih.' },
      { id: 'r2', x: 48, y: 82, icon: 'trash', label: 'Sampah di lantai', kategori: 'betulkan', huraian: 'Buang sampah ke dalam tong. Kebersihan sebahagian daripada iman (Hadis 40, no. 23).' },
      { id: 'r3', x: 82, y: 14, icon: 'fan', label: 'Kipas, lampu dan aircond terpasang di ruang kosong', kategori: 'betulkan', huraian: 'Notis di pintu surau: "Sila matikan suis aircond, lampu dan kipas selepas digunakan." Elakkan pembaziran.' },
      { id: 'r4', x: 75, y: 55, icon: 'book', label: 'Jemaah membaca al-Quran dengan suara perlahan', kategori: 'bukan-salah', huraian: 'Bukan kesalahan. Membaca al-Quran dengan suara yang tidak mengganggu orang lain ialah amalan yang baik.' },
      { id: 'r5', x: 40, y: 40, icon: 'walk', label: 'Orang melintas di hadapan orang yang sedang solat', kategori: 'betulkan', huraian: 'Dilarang melintas di hadapan orang yang sedang solat (riwayat al-Bukhari dan Muslim).' },
      { id: 'r6', x: 20, y: 22, icon: 'mats', label: 'Sejadah tersusun kemas', kategori: 'bukan-salah', huraian: 'Bagus! Sejadah yang tersusun memudahkan jemaah lain.' }
    ]
  }
];

// ─────────────────── GAME 9: MEMORI ISLAM ───────────────────
export const MEMORI_SETS: { id: string; tajuk: string; pairs: [string, string][] }[] = [
  { id: 'rukun-islam', tajuk: 'Rukun Islam', pairs: [['Syahadah', 'Dua kalimah'], ['Solat', '5 waktu sehari'], ['Puasa', 'Bulan Ramadan'], ['Zakat', 'Membersihkan harta'], ['Haji', 'Ke Baitullah']] },
  { id: 'nama-solat', tajuk: 'Nama Solat', pairs: [['Subuh', '2 rakaat'], ['Maghrib', '3 rakaat'], ['Zohor', 'Tengah hari'], ['Asar', 'Petang'], ['Isyak', 'Malam']] },
  { id: 'istilah', tajuk: 'Istilah Agama', pairs: [['Tomakninah', 'Tenang seketika'], ['Masbuk', 'Makmum yang ketinggalan'], ['Iktidal', 'Bangun dari rukuk'], ['Saf', 'Barisan solat'], ['Kiblat', 'Arah Kaabah'], ['Wuduk', 'Bersuci sebelum solat']] },
  { id: 'adab', tajuk: 'Adab', pairs: [['Masuk surau', 'Kaki kanan'], ['Keluar surau', 'Kaki kiri'], ['Makan', 'Tangan kanan'], ['Bertemu rakan', 'Beri salam'], ['Selepas bersin', 'Alhamdulillah']] },
  { id: 'maksud-doa', tajuk: 'Maksud Doa', pairs: [['Rabbi zidnī ‘ilmā', 'Tambahkan ilmuku'], ['Bismillāh', 'Dengan nama Allah'], ['Ghufrānak', 'Aku mohon keampunan-Mu'], ['Allāhummaftaḥ lī…', 'Bukakan pintu rahmat-Mu']] },
  { id: 'zikir', tajuk: 'Zikir', pairs: [['Subḥānallāh', 'Maha Suci Allah'], ['Alḥamdulillāh', 'Segala puji bagi Allah'], ['Allāhu akbar', 'Allah Maha Besar'], ['Astaghfirullāh', 'Aku mohon ampun kepada Allah'], ['Lā ilāha illallāh', 'Tiada tuhan melainkan Allah']] }
];

// ─────────────────── GAME 10: MISI ANAK SOLEH ───────────────────
export const MISI = [
  { id: 'bersih', label: 'Menjaga kebersihan diri', detail: 'Gosok gigi, mandi dan pakai pakaian bersih.', icon: 'sparkles' },
  { id: 'bantu', label: 'Membantu ibu bapa', detail: 'Contoh: kemas meja makan atau sidai kain.', icon: 'heart-handshake' },
  { id: 'hormat', label: 'Menghormati orang tua', detail: 'Beri salam dan bercakap dengan sopan.', icon: 'hand-heart' },
  { id: 'adab-surau', label: 'Menjaga adab di surau', detail: 'Masuk kaki kanan, baca doa, tidak bising.', icon: 'landmark' },
  { id: 'sejadah', label: 'Mengemas sejadah', detail: 'Lipat dan susun sejadah selepas solat.', icon: 'layers' },
  { id: 'kongsi', label: 'Berkongsi dengan rakan', detail: 'Kongsi makanan, alat tulis atau ilmu.', icon: 'gift' },
  { id: 'hafal', label: 'Menghafal doa harian', detail: 'Pilih satu doa daripada modul Zikir & Doa.', icon: 'book-heart' }
] as const;

// ─────────────────── GAMIFIKASI ───────────────────
export const BADGES = [
  { id: 'jom-belajar', nama: 'Jom Belajar Islam', syarat: 'Main permainan pertama', icon: '🎒', warna: ['#34d399', '#059669'] },
  { id: 'bintang-wuduk', nama: 'Bintang Wuduk', syarat: 'Susun langkah wuduk dengan betul', icon: '💧', warna: ['#7dd3fc', '#0284c7'] },
  { id: 'bijak-solat', nama: 'Bijak Solat', syarat: 'Susun pergerakan solat dengan betul', icon: '🕌', warna: ['#fcd34d', '#d97706'] },
  { id: 'pakar-saf', nama: 'Pakar Saf', syarat: 'Selesaikan semua senario saf dengan kedudukan afdal', icon: '🧍', warna: ['#6ee7b7', '#145A46'] },
  { id: 'sahabat-hadis', nama: 'Sahabat Hadis', syarat: 'Baca 10 hadis atau skor ≥80% Teka Hadis', icon: '📜', warna: ['#fde68a', '#b45309'] },
  { id: 'anak-beradab', nama: 'Anak Beradab', syarat: 'Lengkapkan 10 Misi Anak Soleh', icon: '🌟', warna: ['#f9a8d4', '#db2777'] },
  { id: 'pencinta-ilmu', nama: 'Pencinta Ilmu', syarat: 'Kumpul 500 XP pembelajaran', icon: '📚', warna: ['#c4b5fd', '#6d28d9'] },
  { id: 'detektif', nama: 'Detektif Cilik', syarat: 'Selesaikan satu babak Detektif Kesilapan', icon: '🔍', warna: ['#93c5fd', '#1d4ed8'] },
  { id: 'ahli-sirah', nama: 'Ahli Sirah', syarat: 'Buka & lepasi semua 6 tahap Jejak Sirah dalam satu peringkat', icon: '🧭', warna: ['#fde68a', '#b45309'] }
] as const;
export type BadgeId = (typeof BADGES)[number]['id'];

export const LEVEL_NAMES = ['Tunas Ilmu', 'Pelajar Cilik', 'Sahabat Surau', 'Penuntut Ilmu', 'Bintang Surau', 'Pencinta Ilmu', 'Mujahid Ilmu'];
export const LEVEL_XP = [0, 80, 200, 380, 620, 920, 1300];
export const DAILY_XP_CAP = 300;
