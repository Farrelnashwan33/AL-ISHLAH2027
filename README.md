# Masjid Al-Ishlah Soreang Indah (Platform Digital & CMS v2)

Platform digital resmi **Masjid Al-Ishlah Soreang Indah** (Komplek Soreang Indah Blok J1, Cingcin, Soreang, Kabupaten Bandung, Jawa Barat 40921): Pusat Pendidikan, Dakwah, Sosial, dan Pemberdayaan Umat.

## Fitur Utama
- **Adegan Arsitektur 3D Interaktif (React Three Fiber & Three.js):** Rekonstruksi bentuk asli bangunan Masjid Al-Ishlah (fasad granit abu-abu, motif celah belah ketupat sudut, panel roster geometris putih, menara ramping, dan tanaman hijau) dengan kontrol sudut kamera, mode pencahayaan Siang/Maghrib, dan tombol jeda gerak 3D.
- **Profil & Struktur Organisasi DKM:** Visi-misi resmi, nilai pengelolaan, peran kemasyarakatan, slot sejarah resmi, dan struktur bidang DKM.
- **Program Unggulan Interaktif:** Bidang ZIS, Program Sosial Keumatan (Beras Perelek, Sembako Jemaah Sakit, Beras Bersubsidi, KPJ), dan Program Pendidikan (KOBER/PAUD, DTA, Maghrib Mengaji, Tahsin Jamaah).
- **Majalah Digital Dakwah:** Pencarian instan, filter rubrik, halaman baca artikel lengkap (`/dakwah/[slug]`), jadwal kajian Majelis Ta'lim, Gema Ramadhan, dan pengumuman.
- **Rishlah Corps (`Growing Together, Serving with Purpose.`):** Identitas komunitas remaja masjid lengkap dengan formulir rekrutmen anggota (16-20 tahun) dan pengajuan kolaborasi komunitas.
- **Galeri 3D & Lightbox Dokumentasi:** Masonry grid foto/video kegiatan asli organisasi tanpa foto stok.
- **Jadwal Shalat Akurat Wilayah Soreang:** Integrasi API Kementerian Agama RI (`Method 20`) sesuai koordinat `-7.028179, 107.537261` dilengkapi hitung mundur waktu shalat berikutnya.
- **Donasi & Transparansi:** Informasi rekening resmi DKM, progres program, tabel laporan transparansi kas, dan formulir konfirmasi transfer donasi.
- **Dashboard Admin CMS (`/admin`):** Autentikasi JWT HttpOnly cookie, validasi Zod, unggah gambar media, dan CRUD penuh seluruh konten.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Atau mode produksi:

```bash
npm run build
npx next start -p 3100
```

## Akses Dashboard Admin CMS (`/admin`)
- **URL:** `http://localhost:3100/admin` (atau `http://localhost:3000/admin`)
- **Username bawaan:** `admin`
- **Password bawaan:** `AlIshlah2027!Admin` *(Dapat diganti langsung di menu Keamanan dalam CMS atau melalui variabel environment)*

## Deployment ke Cloudflare Pages / Workers & Vercel
1. **Cloudflare Pages / Workers (`@opennextjs/cloudflare` / Edge Compatible):**
   - Seluruh aset 3D prosedural, tekstur PBR, dan foto di `public/images/*` disajikan statis dengan aturan caching optimal di `public/_headers`.
   - Tidak memerlukan server Node.js permanen atau filesystem runtime: koneksi database menggunakan `@libsql/client/web` (HTTPS Web Fetch standar) dengan fallback otomatis ke penyimpanan memori Edge bila variabel Turso belum disetel.
   - Autentikasi menggunakan Web Crypto API (`crypto.subtle` + `jose`) yang berjalan native di Cloudflare Workers.
2. **Variabel Environment Produksi (Cloudflare Pages / Workers atau Vercel):**
   - `TURSO_DATABASE_URL="libsql://nama-db-anda.turso.io"`
   - `TURSO_AUTH_TOKEN="token-turso-anda"`
   - `ADMIN_JWT_SECRET="string-acak-minimal-32-karakter"`
   - `ADMIN_DEFAULT_USERNAME="admin"`
   - `ADMIN_DEFAULT_PASSWORD="password-kuat-dkm"`
3. Pada pengembangan lokal tanpa variabel Turso, aplikasi otomatis menggunakan database SQLite lokal di `./data/alishlah.db` secara dinamis dan menginisialisasi data awal secara otomatis.
