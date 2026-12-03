# Laporan Ujian — 3 Disember 2026

## ✅ Telah diuji (automatik, dalam persekitaran pembangunan)
| Bahagian | Kaedah | Keputusan |
|---|---|---|
| Production build + semakan jenis TypeScript | `npm run build` | Lulus, tiada ralat |
| Paparan telefon (390×844) — 27 halaman | Chrome tanpa kepala + tangkapan skrin | Lulus, tiada ralat JavaScript |
| Paparan desktop (1366×900) + mod gelap | Tangkapan skrin | Lulus (sidebar desktop, bottom nav telefon) |
| Waktu solat, solat seterusnya, kiraan detik, "SEKARANG" | Data takwim JAKIM Disember 2026 (zon WLY01) | Lulus (cth. 12:49 → Syuruk semasa, Zohor 1:06 tengah hari, baki 16 minit) |
| Tarikh Hijrah | Takwim JAKIM → "23 Jamadilakhir 1448H"; tanpa JAKIM → label "(anggaran)" | Lulus |
| Sandaran luar talian waktu solat | Sumber gagal → mesej "data sah terakhir" | Lulus |
| Jom Betulkan Saf — **seret & lepas** (tetikus/sentuhan) | Seret "Ahmad" ke kanan imam → "Tepat sekali / Afdal" | Lulus |
| Jom Betulkan Saf — **ketik-untuk-letak** | Letak makmum di hadapan imam → "Menjejaskan kesahan solat" | Lulus |
| Kuiz Video Interaktif | Video berhenti pada 1.21 s & 3.41 s, soalan muncul, sambung semula | Lulus |
| Susun Wuduk, Memori (flip 3D), Tasbih (kiraan), pengiraan skor & XP, lencana | Interaksi automatik | Lulus |
| Borang aduan | Pengesahan medan wajib; butang "Buka dan Hantar Emel" (mailto) | Lulus |
| Tetapan tema gelap & saiz tulisan | Kelas `dark` + saiz fon 22px | Lulus |
| **SQL migration** | PGlite (Postgres 16 WASM), dijalankan 2× | Lulus, idempotent |
| **65 ujian keselamatan RLS** (`supabase/tests/rls.test.mjs`) | anon / pengguna biasa / pendaftar / admin / superadmin | **65/65 lulus** — awam hanya baca kandungan diterbitkan; anon tidak boleh tambah/ubah/padam; tidak boleh beri peranan kepada diri sendiri; audit tidak boleh diubah/dipadam; video tidak boleh diterbitkan tanpa kebenaran |
| **Login Pendaftar** (migration 2a/2b) | Pendaftaran kendiri → kelulusan → tarik balik | Akaun baharu tiada akses; pendaftar boleh urus pengumuman, jadual imam, imam, kalendar & poster; **tidak boleh** urus hadis, infak, maklumat surau, audit, atau meluluskan orang lain; pentadbir biasa tidak boleh melantik pentadbir |
| PWA: manifest, service worker, ikon 192/512/maskable, apple-touch-icon | Output build (111 fail precache) | Dijana |

## ⚙️ Memerlukan konfigurasi pengguna sebelum boleh diuji sepenuhnya
| Bahagian | Keperluan |
|---|---|
| Log masuk pentadbir, reset kata laluan, CRUD kandungan, muat naik poster/QR | Projek Supabase + GitHub Secrets (README langkah 3–7) |
| Penyegerakan masa nyata antara peranti | Supabase Realtime (diaktifkan oleh migration) |
| Takwim JAKIM statik `data/waktu-solat.json` | Dijana oleh GitHub Actions semasa deployment |
| Pemasangan PWA sebenar pada iPhone & Android | Uji pada peranti sebenar selepas deployment |
| Paparan QR infak | Kod QR rasmi daripada pihak surau |
| Audio al-Fatihah (EveryAyah.com) & thumbnail YouTube | Sambungan internet peranti pengguna |
