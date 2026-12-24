export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/** Kocok deterministik (seed) — supaya susunan pilihan stabil dalam satu sesi */
export function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function shuffle<T>(arr: T[]): T[] {
  return seededShuffle(arr, Math.floor(Math.random() * 1e9));
}

export function hashStr(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Kocok pilihan jawapan dan kembalikan indeks jawapan baharu */
export function shuffleOptions(
  options: string[],
  answer: number,
  seed: number,
) {
  const idx = seededShuffle(
    options.map((_, i) => i),
    seed,
  );
  return { options: idx.map((i) => options[i]), answer: idx.indexOf(answer) };
}

export const BASE = import.meta.env.BASE_URL;
export const asset = (p: string) =>
  p.startsWith("http") ? p : `${BASE}${p.replace(/^\//, "")}`;

export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]{6,})/);
      if (m) return m[2];
    }
  } catch {
    /* bukan URL sah */
  }
  return null;
}

export const ytThumb = (id: string) =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export function safeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url, window.location.href);
    return u.protocol === "https:" ||
      u.protocol === "http:" ||
      u.protocol === "mailto:" ||
      u.protocol === "tel:"
      ? u.href
      : null;
  } catch {
    return null;
  }
}

export function vibrate(ms: number | number[]) {
  try {
    if ("vibrate" in navigator) navigator.vibrate(ms);
  } catch {
    /* tidak disokong (contoh: iPhone) */
  }
}

/** Laluan aset dalam aplikasi (cth. "images/ajk/a.jpg") atau URL penuh (https://…) → URL selamat */
export function assetUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return safeUrl(path);
  if (/^[\w./-]+$/.test(path) && !path.includes(".."))
    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
  return null;
}

/** Halaman Facebook rasmi Surau Al-Mujahideen, Residensi Desa Satumas */
export const FB_SURAU =
  "https://www.facebook.com/profile.php?id=61577579201283";
export const isFacebook = (url: string | null | undefined) =>
  !!url && /^https:\/\/(www\.|web\.|m\.)?facebook\.com\//i.test(url);
