// Jenis data utama aplikasi Surau Al-Mujahideen Digital

export type ContentStatus = 'draft' | 'pending_review' | 'reviewed' | 'published' | 'archived';
export type Level = 'junior' | 'intermediate' | 'advanced';

export interface SourceRef {
  label: string;
  url?: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  level: Level | 'all';
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  source?: string;
}

export interface Hadith40 {
  no: number;
  tema: string;
  perawi: string;
  sumber: string;
  terjemahan: string;
  pengajaran: string[];
  aplikasi: string;
  kuiz: { soalan: string; pilihan: string[]; jawapan: number };
  nota?: string;
}

export interface Bacaan {
  id: string;
  tajuk: string;
  bila: string;
  segmen: { ar: string; rumi: string; ms: string; audio?: string }[];
  penerangan: string;
  sumber: SourceRef[];
  videoQuery: string;
  nota?: string;
}

export interface ZikirDoa {
  id: string;
  kategori: string;
  tajuk: string;
  ar: string;
  rumi: string;
  ms: string;
  bilangan?: string;
  sumber: string;
  nota?: string;
}

export interface PanduanTopic {
  id: string;
  kategori: 'asas' | 'jemaah' | 'masalah';
  tajuk: string;
  ringkasan: string;
  poin: string[];
  khilaf?: string;
  sumber: SourceRef[];
  videoQuery: string;
  kuiz: { soalan: string; pilihan: string[]; jawapan: number; huraian: string }[];
  ilustrasi?: 'saf2' | 'saf3' | 'safWanita' | 'safKanak' | 'kerusi';
}

export interface Announcement {
  id: string;
  title: string;
  body: string | null;
  category: string;
  poster_url: string | null;
  event_date: string | null;
  event_time: string | null;
  location: string | null;
  link_url: string | null;
  pinned: boolean;
  is_emergency: boolean;
  publish_at: string | null;
  expires_at: string | null;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
}

export interface ImamProfile {
  id: string;
  name: string;
  title: string | null;
  notes: string | null;
  active: boolean;
}

export type PrayerSlot = 'subuh' | 'zohor' | 'asar' | 'maghrib' | 'isyak' | 'jumaat';

export interface ImamSchedule {
  id: string;
  date: string;
  prayer: PrayerSlot;
  imam_id: string | null;
  imam_name: string | null;
  bilal_name: string | null;
  note: string | null;
  status: ContentStatus;
  updated_at?: string;
  imam_profiles?: { name: string; title: string | null } | null;
}

export interface EventItem {
  id: string;
  title: string;
  description: string | null;
  category: string;
  start_date: string;
  end_date: string | null;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  poster_url: string | null;
  link_url: string | null;
  photos?: string[] | null;
  status: ContentStatus;
}

export interface DailyHadithRow {
  id: string;
  arabic_text: string;
  translation: string;
  source: string;
  hadith_number: string | null;
  lesson: string | null;
  read_more_url: string | null;
  display_date: string | null;
  status: ContentStatus;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  source_name: string;
  description: string | null;
  youtube_url: string;
  thumbnail_url: string | null;
  verified: boolean;
  status: ContentStatus;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  summary: string | null;
  url: string;
  source_name: string;
  reviewed_at: string | null;
  status: ContentStatus;
}

export interface InteractiveQuestion {
  id: string;
  time: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  source?: string;
  /** Pilihan dipaparkan sebagai kedudukan pada pelan saf (x: -2..2, y: -1..3) */
  board?: { x: number; y: number }[];
}

export interface InteractiveVideo {
  id: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
  poster?: string;
  kind: 'mp4' | 'youtube';
  questions: InteractiveQuestion[];
  analysisNote?: string;
}

export interface DonationSettings {
  id: string;
  title: string | null;
  qr_image_url: string | null;
  recipient_name: string | null;
  bank_name: string | null;
  account_number: string | null;
  purpose: string | null;
  notes: string | null;
  verified: boolean;
  updated_at: string;
}

export interface AhliAJK {
  jawatan: string;
  nama: string;
  telefon?: string | null;
  foto?: string | null;
}

export interface MosqueInfo {
  id: string;
  name: string | null;
  address: string | null;
  history: string | null;
  vision: string | null;
  mission: string | null;
  committee: AhliAJK[] | null;
  facilities: string[] | null;
  activities: string[] | null;
  gallery: string[] | null;
  phone: string | null;
  email: string | null;
  maps_url: string | null;
  updated_at: string;
}
