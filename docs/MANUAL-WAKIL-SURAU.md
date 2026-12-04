# Manual Wakil Surau — Login Pendaftar

Aplikasi sentiasa dibuka di paparan awam. Untuk masuk portal, tekan butang **Login Pendaftar** di halaman Utama, Surau Kita, **Lagi**, serta butang **Kemas kini** di halaman Pengumuman dan Jadual Imam.

## Daftar sebagai pendaftar (kali pertama)
1. **Login Pendaftar → Daftar** → isi nama penuh, jawatan di surau, emel dan kata laluan (≥ 10 aksara, huruf + nombor).
2. Skrin **"Menunggu kelulusan"** dipaparkan. Maklumkan kepada pentadbir surau.
3. Selepas diluluskan, tekan **Semak semula** (atau log masuk semula) — menu pendaftar akan dibuka.

**Pendaftar** boleh mengurus: Pengumuman, Jadual imam & senarai imam, Kalendar aktiviti (termasuk muat naik poster). Bahagian lain (kandungan agama, infak, maklumat surau, tetapan) hanya untuk pentadbir.

## Log masuk & kata laluan
- Log masuk dengan emel dan kata laluan anda.
- **Lupa kata laluan?** → masukkan emel → buka pautan dalam emel **menggunakan pelayar yang sama** → tetapkan kata laluan baharu (≥ 10 aksara, huruf + nombor).
- Tekan **Log keluar** selepas selesai, terutama pada komputer awam.

## Status kandungan
| Status | Maksud |
|---|---|
| Draf | Hanya pentadbir boleh lihat |
| Menunggu semakan | Menunggu semakan ustaz/AJK agama |
| Disemak | Telah disemak, belum diterbitkan |
| Diterbitkan | **Dilihat oleh semua jemaah** |
| Arkib | Disimpan, tidak dipaparkan (pengumuman arkib boleh dilihat di tab Arkib) |

Butang **Terbit** menerbitkan serta-merta. Semua peranti jemaah dikemas kini secara automatik.

## Pengumuman
1. **Pengumuman → Tambah pengumuman**. Isi tajuk, kategori, penerangan, tarikh/masa/lokasi, muat naik poster (dimampatkan automatik, maks 5 MB).
2. **Pin di atas** untuk pengumuman penting; **Makluman kecemasan** untuk tanda merah.
3. **Mula dipaparkan** (jadualkan) dan **Tamat tempoh** (selepas tarikh ini pengumuman tidak lagi dipaparkan; tekan *Arkibkan pengumuman tamat tempoh* di Papan Pemuka untuk memindahkannya ke arkib).
4. Lihat **Pratonton** sebelum *Simpan & Terbitkan*.

## Jadual Imam
1. Tambah nama imam di bahagian **Senarai imam** (klik nama untuk aktif/nyahaktif).
2. Pilih imam bagi setiap waktu. Hari Jumaat lajur Zohor menjadi **Jumaat** secara automatik. Pilih *Lain-lain…* untuk imam jemputan.
3. **Simpan draf** (kuning) → **Pratonton** → **Terbitkan minggu ini** (hijau).
4. **Salin minggu lepas** — salin jadual minggu sebelumnya. **Ulang corak** — salin minggu ini ke 1–12 minggu seterusnya (sebagai draf).
5. **Perubahan saat akhir:** tukar imam, isi *Catatan perubahan* (cth. "Imam asal bermusafir"), tekan *Terbitkan*.
6. **Import CSV (sebulan sekali gus):** tekan **Templat CSV** → isi dalam Excel/Google Sheets → simpan sebagai CSV → **Import CSV** → semak → **Import & terbitkan** (atau *Import sebagai draf*).
   - Format jadual: `TARIKH,SUBUH,ZOHOR,ASAR,MAGHRIB,ISYAK` — satu baris sehari. Lajur `JUMAAT` pilihan; Zohor pada hari Jumaat disimpan sebagai solat Jumaat.
   - Tarikh: `2026-12-01` atau `01/12/2026` (hari/bulan/tahun). Pemisah koma, titik koma atau tab diterima.
   - Sel kosong = tiada perubahan. Nama imam baharu ditambah ke senarai secara automatik (ejaan dikekalkan).
   - Format senarai `tarikh,waktu,imam,catatan` juga masih diterima. **Eksport CSV** menghasilkan format jadual yang sama untuk backup/cetak.

## Kalendar Aktiviti
Tambah aktiviti dengan tarikh, masa, lokasi, poster dan pautan. Jemaah boleh menyimpan ke kalendar telefon (.ics).

## Kandungan agama
- **Hadis pilihan:** jadualkan hadis yang telah disemak untuk tarikh tertentu. Jika tiada, aplikasi memaparkan Hadis 40 secara bergilir.
- **Semakan Hadis 40:** masukkan terjemahan/pengajaran yang telah disemak ustaz bagi nombor hadis 1–42. Apabila *Diterbitkan*, ia menggantikan draf terbina dalam dan dilabel "Disemak surau".
- **Video ilmu / Artikel fiqh:** tampal pautan YouTube atau artikel Mufti WP yang telah anda buka dan sahkan sendiri. Tanda *Pautan disahkan*.
- **Soalan kuiz / Senario / Zikir & Doa tambahan:** ditambah ke dalam permainan & modul secara automatik selepas diterbitkan.
- Jangan sekali-kali mencipta hadis, nombor hadis atau terjemahan tanpa sumber.

## Video interaktif
1. Muat naik video ke YouTube (boleh *Unlisted*) atau storan lain, tampal pautan.
2. Tanda **Kebenaran penerbitan** — sistem **tidak membenarkan** video diterbitkan tanpa pengesahan kebenaran jemaah/ibu bapa.
3. **Tetapkan soalan & cap masa:** bagi fail MP4, jeda video lalu tekan *Guna masa semasa*; bagi YouTube, masukkan saat secara manual.

## Jom Infak
Muat naik **kod QR rasmi** (PNG dikekalkan tajam), isi nama penerima, bank dan tujuan. Maklumat hanya dipaparkan selepas kotak **Disahkan** ditanda. Aplikasi tidak menjana kod QR atau nombor akaun.

## Maklumat Surau
Sejarah, visi, misi, jawatankuasa, kemudahan, aktiviti tetap, galeri, telefon, emel dan pautan Google Maps. Ruang kosong dipaparkan sebagai "belum dibekalkan".

## Pendaftar & kelulusan (pentadbir)
1. Portal → **Pendaftar & kelulusan** → senarai *Menunggu kelulusan* (nama, jawatan, emel, tarikh daftar).
2. Sahkan identiti orang tersebut (cth. AJK yang dikenali) → **Luluskan** (peranan Pendaftar) atau **Tolak**.
3. **Tarik balik** untuk membuang akses pendaftar yang tidak lagi bertugas.
4. Superadmin sahaja boleh **Jadikan pentadbir** atau menarik balik pentadbir. Tiada sesiapa boleh mengubah peranan sendiri.

## Rekod perubahan
Setiap tambah/ubah/padam direkod bersama emel pentadbir dan masa. Rekod tidak boleh dipadam.

## Papan pemuka
Ringkasan pengumuman aktif & akan datang, jadual imam hari ini, program 30 hari, jumlah kandungan dan video, perubahan terakhir. Butang *Simpan sandaran waktu solat (JAKIM)* menyimpan takwim ke pangkalan data sebagai sandaran tambahan.
