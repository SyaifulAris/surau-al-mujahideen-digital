import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Kunci awam (anon / publishable) SAHAJA. Jangan sekali-kali letak service-role key di frontend.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

export const isSupabaseConfigured = Boolean(url && key && /^https:\/\//.test(url));

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, key!, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'sam-auth' }
    })
  : null;

export const MEDIA_BUCKET = 'media';

/** Muat naik fail imej ke Supabase Storage (hanya pentadbir — dikuatkuasakan oleh polisi storage) */
export async function uploadMedia(file: File, folder: string): Promise<string> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');
  const MAX = 5 * 1024 * 1024;
  if (!/^image\/(png|jpe?g|webp|gif)$/.test(file.type)) throw new Error('Hanya fail imej PNG, JPG, WEBP atau GIF dibenarkan.');
  const blob = await compressImage(file);
  if (blob.size > MAX) throw new Error('Saiz fail melebihi 5 MB selepas dimampatkan.');
  const ext = blob.type === 'image/webp' ? 'webp' : blob.type === 'image/png' ? 'png' : 'jpg';
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, blob, { contentType: blob.type, upsert: false, cacheControl: '604800' });
  if (error) throw error;
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Mampatkan imej (maks 1600px, WEBP/JPEG) sebelum muat naik bagi menjimatkan storan & bandwidth pelan percuma */
export async function compressImage(file: File, maxSide = 1600, quality = 0.82): Promise<Blob> {
  if (file.type === 'image/gif') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bmp, 0, 0, w, h);
    // Kod QR mesti kekal tajam: gunakan PNG tanpa kehilangan kualiti
    const keepPng = file.type === 'image/png' && w * h < 1600 * 1600;
    const type = keepPng ? 'image/png' : 'image/webp';
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, quality));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}
