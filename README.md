# 🕌 Surau Al-Mujahideen Digital

**Mengimarahkan Surau, Menyuburkan Ilmu, Membina Ummah.**
Residensi Desa Satumas, Kuala Lumpur, Malaysia.

Aplikasi web progresif (PWA) rasmi komuniti Surau Al-Mujahideen — boleh dipasang pada iPhone, Android, tablet dan komputer melalui *Add to Home Screen*. Jemaah tidak perlu mendaftar atau log masuk.

| Modul | Ringkasan |
|---|---|
| Utama | Logo, salam, tarikh Masihi & Hijrah (takwim JAKIM), waktu solat WLY01 + kiraan detik, hadis harian, pengumuman, imam bertugas, menu pintas |
| Ilmu | Panduan Solat (28 topik, Mazhab Syafie), Maksud Bacaan Solat (12 bacaan, ayat demi ayat + audio al-Fatihah), Fiqh Harian & Video Ilmu (Mufti WP), Hadis 40 Imam Nawawi (42 hadis), Zikir & Doa (17 kategori), Tasbih digital |
| Permainan | 10 permainan (3 tahap): Jom Betulkan Saf (seret/ketik), Susun Wuduk, Susun Solat, Apa Perlu Saya Buat?, Padan Bacaan, Teka Hadis, Kuiz Harian + Cabaran Harian, Detektif Kesilapan, Memori 3D, Misi Anak Soleh — serta **Kuiz Video Interaktif** daripada video sebenar surau |
| Surau | Pengumuman (pin, kecemasan, arkib automatik), Jadual Imam (mingguan/bulanan), Kalendar Aktiviti (eksport .ics, WhatsApp), Tentang Surau |
| Lagi | Jom Infak (QR rasmi), Aduan & Cadangan (mailto), Tetapan (tema gelap, saiz tulisan), Panduan Pemasangan, Login Pentadbir |
| Portal Pentadbir `/#/admin` | Supabase Auth, peranan di pelayan + RLS, aliran semakan kandungan agama, jadual imam (salin minggu, ulang corak, CSV), muat naik poster/QR, rekod audit |

**Teknologi:** React 19 + Vite + TypeScript, Tailwind CSS 4, Lucide Icons, vite-plugin-pwa (Workbox), Supabase (Postgres, Auth, Storage, Realtime), GitHub Pages + GitHub Actions.

---

## 📘 Panduan Pemasangan & Deployment (untuk bukan pengaturcara)

> Anggaran masa: 30–45 minit. Semua perkhidmatan menggunakan **pelan percuma**.

### 1. Repository GitHub
Repository ini sudah wujud: **`surau-al-mujahideen-digital`**. Jika anda mahu membuat salinan sendiri:
1. Log masuk ke [github.com](https://github.com) → butang **+** → **New repository**.
2. Nama: `surau-al-mujahideen-digital` → pilih **Public** → **Create repository**.

### 2. Memasukkan source code
Cara paling mudah (tanpa arahan terminal): dalam repository → **Add file → Upload files** → seret semua fail & folder projek ini (kecuali `node_modules` dan `dist`) → **Commit changes**.

Atau dengan Git:
```bash
git clone https://github.com/USERNAME/surau-al-mujahideen-digital.git
cd surau-al-mujahideen-digital
# salin fail projek ke sini
git add . && git commit -m "Muat naik aplikasi" && git push
```

### 3. Sediakan projek Supabase (pangkalan data percuma)
1. Daftar di [supabase.com](https://supabase.com) → **New project**.
2. Nama: `surau-al-mujahideen` · Region: **Southeast Asia (Singapore)** · simpan kata laluan pangkalan data di tempat selamat.
3. Tunggu ±2 minit sehingga projek siap.

### 4. Jalankan SQL migration
1. Supabase → **SQL Editor** → **New query**.
2. Jalankan **tiga** fail berikut **satu demi satu, mengikut turutan** (salin semua kandungan → tampal → **Run** → pastikan "Success" → *New query* untuk fail seterusnya):
   1. [`20261203000000_init.sql`](supabase/migrations/20261203000000_init.sql) — 23 jadual, RLS, fungsi peranan, storan `media`, rekod audit
   2. [`20261203100000_pendaftar_role.sql`](supabase/migrations/20261203100000_pendaftar_role.sql) — peranan `pendaftar`
   3. [`20261203100100_pendaftar.sql`](supabase/migrations/20261203100100_pendaftar.sql) — Login Pendaftar: pendaftaran kendiri + kelulusan

### 5. Tetapan log masuk & akaun pertama
1. Supabase → **Authentication → Sign In / Providers → Email**: biarkan **"Allow new users to sign up" HIDUP** (untuk Login Pendaftar) dan **matikan "Confirm email"** (perkhidmatan emel percuma Supabase hanya menghantar kepada ahli pasukan projek). Akaun baharu **tiada sebarang akses** sehingga diluluskan, jadi ini selamat. Tetapkan *Minimum password length* = 10.
2. **Authentication → URL Configuration**: *Site URL* = `https://USERNAME.github.io/surau-al-mujahideen-digital/` dan tambah URL yang sama dalam *Redirect URLs*.
3. Buka aplikasi → **Lagi → Login Pendaftar → Daftar** → isi nama, emel dan kata laluan anda sendiri (≥ 10 aksara, huruf + nombor).

### 6. Beri peranan superadmin dengan selamat
Di **SQL Editor**, jalankan (ganti emel):
```sql
insert into public.admin_roles (user_id, role)
select id, 'superadmin' from auth.users where email = 'EMEL_WAKIL_SURAU@gmail.com';
```
Peranan **tidak boleh** diberi melalui aplikasi kepada diri sendiri. Selepas ini:
- AJK / wakil surau mendaftar sendiri melalui **Login Pendaftar → Daftar**;
- superadmin/pentadbir meluluskan mereka di **Portal → Pendaftar & kelulusan** → *Luluskan*.

| Peranan | Boleh mengurus |
|---|---|
| **Pendaftar** | Pengumuman, jadual imam & senarai imam, kalendar aktiviti, poster |
| **Pentadbir** | Semua kandungan + meluluskan/menarik balik pendaftar |
| **Superadmin** | Semua + melantik/menarik balik pentadbir |

### 7. Masukkan environment variables (GitHub Secrets)
1. Supabase → **Project Settings → API**: salin **Project URL** dan kunci **anon public** (atau *publishable key*).
2. GitHub repository → **Settings → Secrets and variables → Actions → New repository secret**:
   - `VITE_SUPABASE_URL` = Project URL
   - `VITE_SUPABASE_ANON_KEY` = anon / publishable key
3. ⚠️ **JANGAN** sekali-kali masukkan `service_role` / *secret key* — kunci itu memintas semua keselamatan.
4. Supabase → **Authentication → URL Configuration**: tetapkan **Site URL** dan tambah **Redirect URL** `https://USERNAME.github.io/surau-al-mujahideen-digital/` (diperlukan untuk reset kata laluan).

### 8. GitHub Actions
Fail [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) sudah disediakan. Ia akan:
- memasang kebergantungan & membina aplikasi;
- memuat turun takwim **waktu solat rasmi JAKIM e-Solat (zon WLY01)** ke `data/waktu-solat.json`;
- menerbitkan ke GitHub Pages pada setiap `push` ke `main`, dan setiap minggu (kemas kini takwim).

### 9. Aktifkan GitHub Pages
Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### 10. Deployment pertama
Repository → **Actions → "Deploy ke GitHub Pages" → Run workflow**. Tunggu tanda ✅ hijau (±2 minit).
URL aplikasi: **`https://USERNAME.github.io/surau-al-mujahideen-digital/`** (ganti `USERNAME`).
> Selepas menambah Secrets Supabase, jalankan semula workflow supaya aplikasi bersambung ke pangkalan data.

### 11. Pasang pada iPhone
Safari → buka URL aplikasi → butang **Kongsi** ⬆️ → **Add to Home Screen / Tambah ke Skrin Utama** → **Add**.

### 12. Pasang pada Android
Chrome → buka URL aplikasi → menu **⋮** → **Install app / Pasang aplikasi** (atau butang *Pasang Sekarang* di halaman *Lagi → Panduan Pemasangan*).

### 13. Mengemas kini aplikasi pada masa hadapan
- **Kandungan harian** (pengumuman, jadual imam, aktiviti, video, kuiz, QR infak): melalui **Portal Pentadbir** — tiada perubahan kod diperlukan; semua peranti dikemas kini serta-merta (Realtime).
- **Kod/kandungan terbina dalam**: edit fail di GitHub (ikon pensel) → *Commit* → deployment automatik. Pengguna menerima versi baharu secara automatik apabila membuka aplikasi.

### 14. Backup data
- Supabase → **Database → Backups** (pelan percuma: backup harian disimpan beberapa hari).
- Backup manual: **SQL Editor** → `select * from announcements` (dsb.) → **Export → CSV**, atau gunakan `pg_dump` dengan *connection string* dari **Project Settings → Database**.
- Jadual imam boleh dieksport ke CSV terus dari Portal Pentadbir.
- Simpan salinan fail QR & poster asal di Google Drive surau.

---

## 💻 Pembangunan di komputer sendiri
```bash
npm install
cp .env.example .env.local   # isi URL & anon key Supabase
npm run dev                  # http://localhost:5173
npm run build                # semakan jenis + bina ke dist/
npm run prayer:fetch         # muat turun takwim JAKIM ke public/data/
```

## 🗂️ Struktur projek
```
src/
  components/   UI 3D (kad clay, ikon 3D, ilustrasi masjid, watak saf), kad waktu solat, hadis, pengumuman
  pages/        Utama, Ilmu, Panduan Solat, Bacaan, Fiqh, Hadis 40, Zikir, Tasbih, Surau, Jadual Imam, Kalendar, Infak, Aduan, Tetapan…
  games/        10 permainan + Kuiz Video Interaktif
  admin/        Portal Pentadbir (log masuk, papan pemuka, pengurus kandungan generik, jadual imam, QR infak, audit)
  layouts/      Navigasi bawah (telefon) & sidebar (desktop)
  services/     Supabase, waktu solat (JAKIM), cache luar talian
  hooks/        tetapan, kemajuan pembelajaran (localStorage), auth, data masa nyata
  data/         kandungan agama terbina dalam (dengan sumber) — lihat docs/SEMAKAN-AGAMA.md
  utils/        tarikh Asia/Kuala_Lumpur, ICS, CSV, kongsi WhatsApp
public/         ikon PWA, logo rasmi (dipisahkan), video sebenar surau
supabase/migrations/   SQL lengkap + RLS
docs/           manual pengguna, manual wakil surau, senarai semakan agama, aset belum dibekalkan, laporan ujian
```

## 🔐 Keselamatan
- Pengguna awam hanya boleh **membaca kandungan berstatus "Diterbitkan"** (RLS di pelayan).
- Hanya akaun dalam `admin_roles` boleh menulis. **Pendaftar** terhad kepada pengumuman, jadual imam, kalendar dan poster; kandungan agama, infak, maklumat surau dan tetapan untuk **pentadbir** sahaja. Akaun yang mendaftar sendiri tiada akses sehingga diluluskan; tiada sesiapa boleh mengubah peranan sendiri.
- Rekod audit dicipta oleh *trigger* dan **tidak boleh diubah atau dipadam**.
- Muat naik fail: imej sahaja, maks 5 MB; pendaftar hanya ke folder `poster/` dan `aktiviti/`.
- Tiada kata laluan atau *service key* dalam kod. Lihat [docs/LAPORAN-UJIAN.md](docs/LAPORAN-UJIAN.md) untuk 65 ujian keselamatan yang telah lulus.

## 📄 Dokumentasi
- [Manual Pengguna Awam](docs/MANUAL-PENGGUNA.md)
- [Manual Wakil Surau](docs/MANUAL-WAKIL-SURAU.md)
- [Senarai Kandungan untuk Semakan Agama](docs/SEMAKAN-AGAMA.md)
- [Maklumat & Aset Belum Dibekalkan](docs/ASET-BELUM-DIBEKALKAN.md)
- [Laporan Ujian](docs/LAPORAN-UJIAN.md)
- [Had Pelan Percuma](docs/HAD-PELAN-PERCUMA.md)

## Penghargaan sumber
Waktu solat: JAKIM e-Solat (zon WLY01). Teks Hadis 40: [hadith-api](https://github.com/fawazahmed0/hadith-api). Teks & terjemahan al-Quran: Tanzil (Quran Simple) dan Tafsir Pimpinan ar-Rahman (Basmeih) melalui [quran-api](https://github.com/fawazahmed0/quran-api). Audio al-Fatihah: Mishary Rashid Alafasy, [EveryAyah.com](https://everyayah.com). Rujukan fiqh: Pejabat Mufti Wilayah Persekutuan. Fon: Plus Jakarta Sans & Amiri (SIL OFL).
