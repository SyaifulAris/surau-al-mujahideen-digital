// Modul Fiqh Harian & Video Ilmu.
// Pautan video khusus TIDAK direka. Kad di bawah menggunakan pautan carian rasmi saluran YouTube
// Jabatan Mufti Wilayah Persekutuan dan carian laman muftiwp.gov.my (dilabel dengan jelas).
// Video yang telah disahkan boleh ditambah oleh pentadbir melalui Portal Pentadbir (jadual video_library).

export const MUFTIWP_YT = 'https://www.youtube.com/@JabatanMuftiWilayahPersekutuan';
export const MUFTIWP_WEB = 'https://www.muftiwp.gov.my/';

export const ytSearch = (q: string) => `${MUFTIWP_YT}/search?query=${encodeURIComponent(q)}`;
export const webSearch = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(`site:muftiwp.gov.my ${q}`)}`;

export const MUFTIWP_SEKSYEN = [
  { label: 'Irsyad Hukum', url: 'https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum' },
  { label: 'Al-Kafi li al-Fatawi', url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi' },
  { label: 'Bayan Linnas', url: 'https://www.muftiwp.gov.my/ms/artikel/bayan-linnas' },
  { label: 'Waktu Solat (Mufti WP)', url: 'https://www.muftiwp.gov.my/ms/perkhidmatan/taqwim/waktu-solat' }
];

export const KATEGORI_FIQH = [
  { id: 'taharah', label: 'Taharah & kebersihan', icon: 'droplets', query: 'taharah najis bersuci', c: ['#67e8f9', '#0891b2'] },
  { id: 'wuduk', label: 'Wuduk', icon: 'hand', query: 'wuduk', c: ['#7dd3fc', '#0369a1'] },
  { id: 'solat', label: 'Solat', icon: 'landmark', query: 'solat', c: ['#6ee7b7', '#145A46'] },
  { id: 'puasa', label: 'Puasa', icon: 'moon', query: 'puasa', c: ['#a5b4fc', '#4338ca'] },
  { id: 'zakat', label: 'Zakat & sedekah', icon: 'hand-coins', query: 'zakat sedekah', c: ['#fde68a', '#b45309'] },
  { id: 'wanita', label: 'Fiqh wanita', icon: 'flower-2', query: 'fiqh wanita haid', c: ['#f9a8d4', '#be185d'] },
  { id: 'keluarga', label: 'Kekeluargaan', icon: 'home', query: 'kekeluargaan', c: ['#fdba74', '#c2410c'] },
  { id: 'muamalat', label: 'Muamalat', icon: 'briefcase', query: 'muamalat jual beli', c: ['#cbd5e1', '#334155'] },
  { id: 'halal', label: 'Halal & haram', icon: 'shield-check', query: 'halal haram', c: ['#86efac', '#15803d'] },
  { id: 'adab', label: 'Adab & akhlak', icon: 'heart', query: 'adab akhlak', c: ['#fca5a5', '#b91c1c'] },
  { id: 'harian', label: 'Kehidupan seharian', icon: 'sun', query: 'kehidupan seharian', c: ['#fcd34d', '#a16207'] },
  { id: 'semasa', label: 'Isu agama semasa', icon: 'newspaper', query: 'isu semasa', c: ['#c4b5fd', '#6d28d9'] }
] as const;

export const SOALAN_CONTOH = [
  { q: 'Apa hukum tertinggal qunut?', topik: 'sujud-sahwi' },
  { q: 'Bagaimana solat jika sakit?', topik: 'solat-sakit' },
  { q: 'Adakah bersentuhan membatalkan wuduk?', topik: 'wuduk' },
  { q: 'Bagaimana menjadi makmum masbuk?', topik: 'masbuk' },
  { q: 'Bagaimana membetulkan saf?', topik: 'imam-makmum-tiga' }
];
