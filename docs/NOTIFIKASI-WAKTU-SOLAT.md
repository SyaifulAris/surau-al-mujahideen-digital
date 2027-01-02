# Notifikasi & peringatan waktu solat

## 1. Notifikasi dalam apps (Web Push) — untuk semua jemaah

Jemaah menekan **Aktifkan notifikasi** di halaman *Jadual Waktu Solat* atau *Tetapan*. Tepat masuk waktu
Subuh, Zohor, Asar, Maghrib dan Isyak (zon WLY01, Kuala Lumpur), telefon mereka menerima notifikasi —
walaupun apps ditutup.

| Bahagian | Lokasi |
|---|---|
| Pengendali push (service worker) | `public/sw-push.js` (diimport melalui `workbox.importScripts` dalam `vite.config.ts`) |
| Langgan / batal / ujian (apps) | `src/services/notifikasi.ts`, kad `src/components/NotifikasiSolat.tsx` |
| Jadual & fungsi pangkalan data | `supabase/migrations/20270102100000_notifikasi_waktu_solat.sql` |
| Penghantar | Edge Function `supabase/functions/notifikasi-waktu-solat/index.ts` (Web Push RFC 8291/8292 dengan WebCrypto) |
| Penjadual | `pg_cron` job `notifikasi-waktu-solat` — setiap minit memanggil Edge Function melalui `pg_net` |

Aliran: pg_cron (setiap minit) → Edge Function semak jadual hari ini (`prayer_times_cache`, diisi daripada
fail waktu solat apps / JAKIM) → jika sesuatu waktu baru masuk (≤ 10 minit) dan belum direkod dalam `push_log`,
hantar kepada semua `push_langganan` yang memilih waktu itu. Langganan yang mati (404/410) dibuang automatik.

**Rahsia** (tidak disimpan dalam repo):
- Edge Function secrets: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_JWK`, `VAPID_SUBJECT`, `CRON_SECRET`
- Supabase Vault: `notifikasi_cron_secret` (mesti sama dengan `CRON_SECRET`)
- Kunci awam VAPID juga ada dalam `src/services/notifikasi.ts` (bukan rahsia). Jika kunci VAPID ditukar,
  semua jemaah perlu mengaktifkan semula notifikasi.

**iPhone:** notifikasi hanya berfungsi jika apps dipasang ke Skrin Utama (iOS 16.4+) dan dibuka dari ikon itu.

**Semakan AJK (SQL):** `select * from push_log order by masa desc limit 20;` — bilangan dihantar/gagal bagi setiap waktu.

## 2. Peringatan WhatsApp di laptop (separuh automatik)

Folder `tools/whatsapp-waktu-solat/` — salinan skrip yang dipasang di laptop (Documents → Surau Waktu Solat).
Tepat masuk waktu, WhatsApp dibuka dengan mesej siap ditaip; pengguna memilih group dan menekan Hantar sendiri.
Lihat `BACA-SAYA.txt` dalam folder itu.
