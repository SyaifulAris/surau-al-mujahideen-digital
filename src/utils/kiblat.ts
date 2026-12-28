// Kiraan arah kiblat (azimut bulatan agung ke Kaabah) dan jarak ke Makkah.
export const KAABAH = { lat: 21.422487, lng: 39.826206 };
// Lalai jika lokasi tidak dibenarkan: Kuala Lumpur (perbezaan arah kiblat dalam Lembah Klang kurang daripada 0.2°).
export const LOKASI_LALAI = { lat: 3.139, lng: 101.6869, label: 'Kuala Lumpur' };

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Azimut kiblat dalam darjah dari Utara benar, ikut arah jam (0–360) */
export function arahKiblat(lat: number, lng: number) {
  const f1 = rad(lat);
  const f2 = rad(KAABAH.lat);
  const dl = rad(KAABAH.lng - lng);
  const y = Math.sin(dl);
  const x = Math.cos(f1) * Math.tan(f2) - Math.sin(f1) * Math.cos(dl);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}

/** Jarak bulatan agung ke Kaabah (km) */
export function jarakKaabah(lat: number, lng: number) {
  const R = 6371.0088;
  const df = rad(KAABAH.lat - lat);
  const dl = rad(KAABAH.lng - lng);
  const a = Math.sin(df / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(KAABAH.lat)) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Beza sudut bertanda (-180..180): positif = pusing ke kanan */
export function bezaSudut(sasaran: number, semasa: number) {
  return ((sasaran - semasa + 540) % 360) - 180;
}

// Kompas 16 mata — arah kiblat Malaysia (≈ 291–293°) jatuh dalam "Barat-Barat Laut"
const MATA_ANGIN = ['Utara', 'Utara-Timur Laut', 'Timur Laut', 'Timur-Timur Laut', 'Timur', 'Timur-Tenggara', 'Tenggara', 'Selatan-Tenggara', 'Selatan', 'Selatan-Barat Daya', 'Barat Daya', 'Barat-Barat Daya', 'Barat', 'Barat-Barat Laut', 'Barat Laut', 'Utara-Barat Laut'];
export const mataAngin = (d: number) => MATA_ANGIN[Math.round((((d % 360) + 360) % 360) / 22.5) % 16];

/** Huraian mudah: berapa darjah dari Barat ke arah Utara/Selatan */
export function huraiDariBarat(d: number) {
  const b = d - 270;
  if (Math.abs(b) < 0.5) return 'tepat ke arah Barat';
  return `${Math.abs(b).toFixed(1)}° dari arah Barat, condong ke ${b > 0 ? 'Utara' : 'Selatan'}`;
}

export function darjahMinit(d: number) {
  const dd = Math.floor(d);
  const mm = Math.round((d - dd) * 60);
  return mm === 60 ? `${dd + 1}° 0′` : `${dd}° ${mm}′`;
}
