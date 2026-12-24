import type { ResourceConfig } from './ResourceManager';
import { AnnouncementCard, KATEGORI_PENGUMUMAN } from '../components/AnnouncementCard';
import { KATEGORI_AKTIVITI } from '../pages/Kalendar';
import { KATEGORI_FIQH } from '../data/fiqh';
import { KATEGORI_KUIZ } from '../data/kuiz';
import { KATEGORI_ZIKIR } from '../data/zikirDoa';
import type { Announcement } from '../types';
import { formatTarikh } from '../utils/date';
import { Arabic, Pill } from '../components/ui';
import { youtubeId } from '../utils/misc';

const FIQH_CATS = KATEGORI_FIQH.map((k) => k.label);
const LEVEL_OPTS = [
  { v: 'all', l: 'Semua tahap' },
  { v: 'junior', l: 'Junior (5–8)' },
  { v: 'intermediate', l: 'Intermediate (9–12)' },
  { v: 'advanced', l: 'Advanced (13+ & dewasa)' }
];
const s = (v: unknown) => (v == null ? '' : String(v));

export const ANNOUNCEMENTS: ResourceConfig = {
  table: 'announcements',
  title: 'Pengumuman',
  singular: 'pengumuman',
  workflow: 'simple',
  order: { column: 'created_at' },
  searchKeys: ['title', 'body', 'category'],
  defaults: { title: '', body: '', category: KATEGORI_PENGUMUMAN[0], pinned: false, is_emergency: false, status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk', type: 'text', required: true, max: 200 },
    { key: 'category', label: 'Kategori', type: 'select', options: KATEGORI_PENGUMUMAN, half: true },
    { key: 'location', label: 'Lokasi', type: 'text', half: true, help: 'cth: Ruang solat utama' },
    { key: 'body', label: 'Penerangan', type: 'textarea' },
    { key: 'event_date', label: 'Tarikh program', type: 'date', half: true },
    { key: 'event_time', label: 'Masa', type: 'time', half: true },
    { key: 'poster_url', label: 'Gambar poster', type: 'image', folder: 'poster' },
    { key: 'link_url', label: 'Pautan berkaitan', type: 'url' },
    { key: 'publish_at', label: 'Mula dipaparkan (pilihan)', type: 'datetime', half: true, help: 'Kosongkan untuk papar serta-merta' },
    { key: 'expires_at', label: 'Tamat tempoh (pilihan)', type: 'datetime', half: true, help: 'Selepas tarikh ini, pengumuman dipindah ke arkib' },
    { key: 'pinned', label: 'Pin di atas', type: 'checkbox', help: 'Pengumuman penting — dipaparkan paling atas', half: true },
    { key: 'is_emergency', label: 'Makluman kecemasan', type: 'checkbox', help: 'Tanda merah kecemasan', half: true }
  ],
  primary: (r) => s(r.title),
  secondary: (r) => (
    <>
      <Pill tone="navy">{s(r.category)}</Pill>
      {!!r.pinned && <Pill tone="gold">📌 Pin</Pill>}
      {!!r.is_emergency && <Pill tone="red">Kecemasan</Pill>}
    </>
  ),
  preview: (r) => <AnnouncementCard a={{ ...(r as unknown as Announcement), title: s(r.title) || 'Tajuk pengumuman' }} full />
};

export const EVENTS: ResourceConfig = {
  table: 'events',
  title: 'Kalendar Aktiviti',
  singular: 'aktiviti',
  workflow: 'simple',
  order: { column: 'start_date' },
  searchKeys: ['title', 'description', 'category', 'location'],
  defaults: { title: '', category: KATEGORI_AKTIVITI[0], status: 'draft', location: 'Surau Al-Mujahideen', photos: [] },
  fields: [
    { key: 'title', label: 'Tajuk aktiviti', type: 'text', required: true },
    { key: 'category', label: 'Kategori', type: 'select', options: KATEGORI_AKTIVITI, half: true },
    { key: 'location', label: 'Lokasi', type: 'text', half: true },
    { key: 'start_date', label: 'Tarikh mula', type: 'date', required: true, half: true },
    { key: 'end_date', label: 'Tarikh tamat (pilihan)', type: 'date', half: true },
    { key: 'start_time', label: 'Masa mula', type: 'time', half: true },
    { key: 'end_time', label: 'Masa tamat', type: 'time', half: true },
    { key: 'description', label: 'Penerangan', type: 'textarea' },
    { key: 'poster_url', label: 'Poster', type: 'image', folder: 'aktiviti' },
    { key: 'photos', label: 'Album gambar aktiviti', type: 'gallery', folder: 'aktiviti' },
    { key: 'link_url', label: 'Pautan', type: 'url' }
  ],
  primary: (r) => s(r.title),
  secondary: (r) => <Pill tone="gold">{r.start_date ? formatTarikh(s(r.start_date), { pendek: true }) : '—'}</Pill>,
  validate: (r) => (r.end_date && r.start_date && s(r.end_date) < s(r.start_date) ? 'Tarikh tamat mesti selepas tarikh mula.' : null)
};

export const DAILY_HADITH: ResourceConfig = {
  table: 'daily_hadith',
  title: 'Hadis Pilihan Harian',
  singular: 'hadis',
  workflow: 'religious',
  order: { column: 'display_date' },
  searchKeys: ['translation', 'source', 'lesson'],
  note: 'Masukkan hadis yang telah disemak sahaja. Jangan mencipta hadis, sanad, nombor atau terjemahan tanpa sumber. Jika tiada hadis dijadualkan untuk sesuatu hari, aplikasi memaparkan Hadis 40 secara bergilir.',
  defaults: { status: 'draft' },
  fields: [
    { key: 'display_date', label: 'Tarikh dipaparkan', type: 'date', half: true },
    { key: 'hadith_number', label: 'Nombor hadis (jika disahkan)', type: 'text', half: true },
    { key: 'arabic_text', label: 'Teks Arab', type: 'arabic', required: true },
    { key: 'translation', label: 'Terjemahan Bahasa Melayu', type: 'textarea', required: true },
    { key: 'source', label: 'Sumber (cth: Riwayat Muslim)', type: 'text', required: true },
    { key: 'lesson', label: 'Pengajaran ringkas', type: 'textarea' },
    { key: 'read_more_url', label: 'Pautan baca selanjutnya', type: 'url' },
    { key: 'reviewed_by', label: 'Disemak oleh', type: 'text', half: true },
    { key: 'reviewed_at', label: 'Tarikh semakan', type: 'date', half: true }
  ],
  primary: (r) => s(r.translation).slice(0, 90),
  secondary: (r) => <Pill tone="gold">{r.display_date ? formatTarikh(s(r.display_date), { pendek: true }) : 'Tiada tarikh'}</Pill>,
  preview: (r) => (
    <div className="clay p-4">
      <Arabic>{s(r.arabic_text)}</Arabic>
      <p className="mt-2">{s(r.translation)}</p>
      <p className="mt-1 text-xs text-navy-400">📚 {s(r.source)}</p>
    </div>
  )
};

export const HADITH_COLLECTION: ResourceConfig = {
  table: 'hadith_collection',
  title: 'Semakan Hadis 40',
  singular: 'hadis disemak',
  workflow: 'religious',
  order: { column: 'number', ascending: true },
  searchKeys: ['title', 'translation', 'number'],
  note: 'Gunakan modul ini untuk menggantikan terjemahan/pengajaran Hadis 40 dengan versi yang telah DISEMAK oleh ustaz surau. Rekod berstatus "Diterbitkan" akan menggantikan draf terbina dalam aplikasi dan dilabel "Disemak surau".',
  defaults: { collection: 'Hadis 40 Imam Nawawi', status: 'pending_review' },
  fields: [
    { key: 'number', label: 'Nombor hadis (1–42)', type: 'number', required: true, half: true },
    { key: 'title', label: 'Tema', type: 'text', half: true },
    { key: 'translation', label: 'Terjemahan disemak', type: 'textarea', required: true },
    { key: 'lessons', label: 'Pengajaran (satu setiap baris)', type: 'textarea' },
    { key: 'application', label: 'Contoh aplikasi harian', type: 'textarea' },
    { key: 'narrator', label: 'Perawi', type: 'text', half: true },
    { key: 'source', label: 'Sumber', type: 'text', half: true },
    { key: 'video_url', label: 'Pautan video syarah (disahkan)', type: 'url' },
    { key: 'reviewed_by', label: 'Disemak oleh', type: 'text', half: true },
    { key: 'reviewed_at', label: 'Tarikh semakan', type: 'date', half: true }
  ],
  primary: (r) => `Hadis ${s(r.number)} — ${s(r.title)}`
};

export const VIDEOS: ResourceConfig = {
  table: 'video_library',
  title: 'Video Ilmu',
  singular: 'video',
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['title', 'category', 'description'],
  note: 'Tambah pautan video YouTube yang telah anda buka dan sahkan sendiri. Tandakan "Pautan disahkan" hanya selepas semakan.',
  defaults: { category: FIQH_CATS[2], source_name: 'Jabatan Mufti Wilayah Persekutuan', verified: false, status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk video', type: 'text', required: true },
    { key: 'youtube_url', label: 'Pautan YouTube', type: 'url', required: true, help: 'cth: https://www.youtube.com/watch?v=…' },
    { key: 'category', label: 'Kategori', type: 'select', options: FIQH_CATS, half: true },
    { key: 'source_name', label: 'Nama sumber', type: 'text', half: true },
    { key: 'description', label: 'Penerangan ringkas', type: 'textarea' },
    { key: 'thumbnail_url', label: 'Thumbnail tersuai (pilihan)', type: 'image', folder: 'thumbnail' },
    { key: 'verified', label: 'Pautan disahkan', type: 'checkbox', help: 'Saya telah membuka pautan ini dan mengesahkan ia video yang betul' }
  ],
  primary: (r) => s(r.title),
  secondary: (r) => (
    <>
      <Pill tone="navy">{s(r.category)}</Pill>
      {r.verified ? <Pill>✔ Disahkan</Pill> : <Pill tone="gold">Belum disahkan</Pill>}
    </>
  ),
  validate: (r) => (youtubeId(s(r.youtube_url)) ? null : 'Pautan YouTube tidak sah.')
};

export const ARTICLES: ResourceConfig = {
  table: 'religious_articles',
  title: 'Artikel Fiqh',
  singular: 'artikel',
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['title', 'summary', 'category'],
  defaults: { category: FIQH_CATS[2], source_name: 'Pejabat Mufti Wilayah Persekutuan', status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk artikel', type: 'text', required: true },
    { key: 'url', label: 'Pautan artikel', type: 'url', required: true },
    { key: 'category', label: 'Kategori', type: 'select', options: FIQH_CATS, half: true },
    { key: 'source_name', label: 'Sumber', type: 'text', half: true },
    { key: 'summary', label: 'Ringkasan', type: 'textarea' },
    { key: 'reviewed_at', label: 'Tarikh semakan', type: 'date', half: true }
  ],
  primary: (r) => s(r.title),
  secondary: (r) => <Pill tone="navy">{s(r.category)}</Pill>
};

export const QUIZ: ResourceConfig = {
  table: 'quiz_questions',
  title: 'Soalan Kuiz',
  singular: 'soalan',
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['question', 'category'],
  defaults: { category: KATEGORI_KUIZ[0], level: 'all', options: ['', '', '', ''], answer_index: 0, status: 'draft' },
  fields: [
    { key: 'question', label: 'Soalan', type: 'textarea', required: true, max: 500 },
    { key: 'category', label: 'Kategori', type: 'select', options: KATEGORI_KUIZ, half: true },
    { key: 'level', label: 'Tahap', type: 'select', options: LEVEL_OPTS, half: true },
    { key: 'options', label: 'Pilihan jawapan', type: 'options', answerKey: 'answer_index' },
    { key: 'explanation', label: 'Penerangan jawapan', type: 'textarea' },
    { key: 'source', label: 'Sumber rujukan', type: 'text' }
  ],
  primary: (r) => s(r.question),
  secondary: (r) => <Pill tone="navy">{s(r.category)}</Pill>,
  validate: (r) => ((r.options as string[]).length < 2 ? 'Sekurang-kurangnya dua pilihan jawapan.' : Number(r.answer_index) >= (r.options as string[]).length ? 'Pilih jawapan yang betul.' : null)
};

export const SCENARIOS: ResourceConfig = {
  table: 'game_scenarios',
  title: 'Senario Permainan',
  singular: 'senario',
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['situation', 'title'],
  note: 'Senario yang diterbitkan akan ditambah ke dalam permainan "Apa Perlu Saya Buat?".',
  defaults: { game: 'senario', level: 'all', options: ['', '', '', ''], answer_index: 0, status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk (pilihan)', type: 'text', half: true },
    { key: 'level', label: 'Tahap', type: 'select', options: LEVEL_OPTS, half: true },
    { key: 'situation', label: 'Situasi', type: 'textarea', required: true },
    { key: 'options', label: 'Pilihan tindakan', type: 'options', answerKey: 'answer_index' },
    { key: 'explanation', label: 'Penerangan agama', type: 'textarea' },
    { key: 'source', label: 'Sumber rujukan', type: 'text' }
  ],
  primary: (r) => s(r.situation),
  validate: QUIZ.validate
};

const zikirCfg = (table: string, title: string, singular: string): ResourceConfig => ({
  table,
  title,
  singular,
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['title', 'translation', 'category'],
  defaults: { category: KATEGORI_ZIKIR[0], status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk', type: 'text', required: true, half: true },
    { key: 'category', label: 'Kategori', type: 'select', options: KATEGORI_ZIKIR, half: true },
    { key: 'arabic_text', label: 'Teks Arab', type: 'arabic', required: true },
    { key: 'transliteration', label: 'Transliterasi Rumi', type: 'textarea' },
    { key: 'translation', label: 'Terjemahan', type: 'textarea', required: true },
    { key: 'count_note', label: 'Bilangan (mengikut sumber)', type: 'text', half: true },
    { key: 'source', label: 'Sumber', type: 'text', required: true, half: true },
    { key: 'notes', label: 'Nota', type: 'textarea' }
  ],
  primary: (r) => s(r.title),
  secondary: (r) => <Pill tone="navy">{s(r.category)}</Pill>
});
export const DHIKR = zikirCfg('dhikr_collection', 'Zikir Tambahan', 'zikir');
export const DUA = zikirCfg('dua_collection', 'Doa Tambahan', 'doa');

export const SETTINGS: ResourceConfig = {
  table: 'app_settings',
  title: 'Tetapan Aplikasi',
  singular: 'tetapan',
  workflow: 'none',
  pk: 'key',
  order: { column: 'key', ascending: true },
  searchKeys: ['key', 'description'],
  defaults: { key: '', value: '', is_public: true },
  note: 'Tetapan lanjutan (kunci–nilai). Contoh: kunci "ticker" dengan nilai "Selamat datang ke Surau Al-Mujahideen".',
  fields: [
    { key: 'key', label: 'Kunci (huruf kecil & garis bawah)', type: 'text', required: true },
    { key: 'value', label: 'Nilai (JSON atau teks)', type: 'json' },
    { key: 'description', label: 'Penerangan', type: 'text' },
    { key: 'is_public', label: 'Awam', type: 'checkbox', help: 'Boleh dibaca oleh aplikasi awam' }
  ],
  primary: (r) => s(r.key),
  secondary: (r) => <span className="text-xs text-navy-400">{s(r.description)}</span>
};
