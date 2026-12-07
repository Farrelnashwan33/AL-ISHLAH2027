# DESIGN.md: Masjid Al-Ishlah Soreang Indah

## Design Read
Reading this as: platform institusi Islam modern dan pusat pemberdayaan umat untuk jamaah Soreang Indah, donatur, dan generasi muda (Rishlah Corps), dalam bahasa visual Contemporary Islamic Architecture & Premium Editorial, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

## 1. Identitas & Karakter Arsitektural
Masjid Al-Ishlah Soreang Indah memiliki karakter bangunan nyata yang khas (bukan masjid berkubah generik):
- Volume kubistis modern beratap datar dengan parapet tegas dan proporsi bersih.
- Pilar sudut dan portal utama berlapis batu granit abu-abu tua dengan ceruk celah vertikal gelap yang bermahkota bukaan belah ketupat (diamond slit).
- Dinding fasad kerawang (roster GRC geometris Islami) berwarna putih keabu-abuan yang diapit bilah vertikal (mullion) gelap.
- Menara ramping vertikal di sisi kiri belakang dengan garis gelap memanjang, balkon adzan, dan puncak bulan sabit modern.
- Deretan tanaman hijau asri di sepanjang kaki fasad.

Motif identitas berulang (*Identity Motif*): **Celah Vertikal Bermahkota Belah Ketupat (Diamond-Crowned Slit)** dan **Kisi Geometris Roster Al-Ishlah** yang disarikan langsung dari fasad asli bangunan.

## 2. Sistem Warna (2-3 Core + Neutrals + 1 Deliberate Accent)
- **Deep Green (`#065F46`)**: Warna struktural utama untuk hero arsitektural, penanda bagian institusional penting, dan kontras otoritas lembaga.
- **Emerald Green (`#059669`) & Primary Green (`#10B981`)**: Warna aksi interaktif, status waktu shalat aktif, dan indikator progres nyata.
- **Muted Gold (`#C8A96B`)**: Satu-satunya aksen eksklusif (*deliberate accent*) untuk kutipan Al-Qur'an/Hadits, ornamen belah ketupat tipis, dan penanda sorotan utama (digunakan hemat, tidak disebar di seluruh elemen).
- **Neutrals**:
  - Soft Ivory (`#F8FAF5`) & White (`#FFFFFF`): Latar editorial utama pada mode terang untuk keterbacaan tinggi dan nuansa bersih seperti cahaya alami pada roster putih masjid.
  - Charcoal (`#171C1A`) & Slate Stone (`#252C29`): Warna teks utama pada mode terang serta latar arsitektural malam (*Qiyam Dark Mode*) yang menjaga kontras minimum WCAG AA (4.5:1 teks normal, 3:1 teks besar).

## 3. Tipografi & Alasan Pemilihan
- **Heading (`Plus Jakarta Sans`)**: Dipilih karena proporsi geometris humanis modern yang berwibawa untuk tajuk editorial Bahasa Indonesia dan selaras dengan garis arsitektur tegas Masjid Al-Ishlah.
- **Body (`Inter`)**: Dipilih untuk keterbacaan optimal pada jadwal shalat, tabel transparansi, artikel dakwah panjang, dan antarmuka CMS admin di ukuran layar kecil hingga besar.
- **Islamic Quotation & Editorial Serif (`Amiri` / `Cormorant Garamond`)**: Dipilih khusus untuk kutipan ayat/hadits dan aksen kaligrafi agar memisahkan suara sakral dari teks informasional.

## 4. Alasan Satu Baris untuk Setiap Keputusan Desain Utama (R-31)
- **Kanvas 3D Fullscreen (100vw x 100vh) & Lapisan Transparan Global**: Menempatkan arsitektur asli Masjid Al-Ishlah dan lingkungan 3D kontekstual sebagai panggung `fixed inset-0` di seluruh halaman publik, sementara navbar, panel informasi, CTA, dan footer memakai permukaan `rgba(...)` transparan tanpa blok solid agar adegan 3D tetap hidup dari atas hingga bawah halaman.
- **Warna (Emerald, Ivory, Charcoal, Gold)**: Memadukan identitas hijau karpet ruang shalat & tanaman asri dengan warna granit abu-abu-putih fasad asli serta emas logo resmi Al-Ishlah.
- **Layout & Ritme (RHYTHM 3)**: Beranda memakai komposisi fullscreen scrollytelling 7 adegan dengan tipografi asimetris di tepi layar agar bangunan masjid tetap utuh terlihat, sedangkan halaman informasi memakai struktur editorial bervariasi.
- **Tipografi**: Memisahkan hierarki institusional (`Plus Jakarta Sans`), teks data padat (`Inter`), dan kutipan keislaman (`Amiri`) agar pembaca langsung mengenali konteks informasi.
- **Spasi**: Ruang kosong (*whitespace*) besar berbasis kelipatan 8px dipakai sebagai jeda arsitektural antar-bagian, meniru ritme antara bidang granit masif dan panel roster terbuka.
- **Kartu & Sudut (`border-radius`)**: Menggunakan variasi radius terukur (`6px` pada elemen data/badge fungsional, `14px` pada kartu program, `20px` pada panel utama), menghindari bentuk serba kapsul (*pill*) agar tetap berkarakter arsitektural.
- **Glassmorphism (R-10 Dose Cap)**: Efek `backdrop-filter: blur()` dibatasi ketat hanya pada 1-2 elemen (kapsul navigasi melayang `.floating-nav-top` / `.floating-nav-scrolled` dan menu navigasi mobile), sementara kartu konten, CTA, dan footer memakai tinta `rgba(...)` transparan murni tanpa blur agar kontras WCAG AA terjaga sekaligus mematuhi batas R-10.
- **Bayangan & Cahaya (R-12 & R-13)**: Pencahayaan 3D memakai *directional sun*, *ambient occlusion contact shadows*, *PMREM environment reflections*, dan pendar hangat dari dalam jendela roster saat senja/Maghrib.
- **Ikon & Visual 3D (R-04 & R-22)**: Menggunakan ikon SVG geometris arsitektural yang relevan serta model 3D prosedural detail tinggi (tekstur PBR granit berurat, roster kerawang GRC, menara ramping, dan halaman Soreang) yang direkonstruksi dari foto asli.
- **The Grand Entrance Experience (Sambutan Pintu 3D)**: Menghadirkan pembukaan 4 adegan berbasis CSS 3D perspective (`rotateY(-84deg)` / `rotateY(84deg)`) yang merekonstruksi pintu kaca berbingkai gelap, jendela *transom* 4 kolom, lampu plafon *soffit*, emblem kaca Al-Ishlah, dan undakan granit asli Masjid Al-Ishlah pada kunjungan pertama sesi (`sessionStorage`), dilengkapi transisi cahaya langsung menuju beranda 3D tanpa membebani GPU perangkat mobile.
- **ILSHA AI (Islamic Digital Assistant)**: Menyediakan panel tanya jawab Islami dan informasi resmi Masjid Al-Ishlah Soreang Indah di kanan bawah (bebas tabrakan dengan HUD 3D kiri bawah maupun panel adegan), dengan permukaan `#081c16` kontras tinggi tanpa tambahan `backdrop-blur` agar batas R-10 tetap terjaga.
- **Panah Tombol (R-08 Purpose-Gate)**: Tanda panah `→` hanya dipasang secara tunggal dan proporsional pada kontrol `LEWATI INTRO →` untuk menandakan aksi melewati urutan pembuka langsung ke ruang utama, sedangkan seluruh tombol CTA lain bebas dari panah dekoratif.
- **Animasi & Gerak (R-19, MOTION 3)**: GSAP ScrollTrigger menggerakkan *camera dolly*, *orbit*, *tilt*, dan pencahayaan siang ke Maghrib secara kontinu di seluruh halaman publik (7 keyframe pada Beranda dan 4 keyframe kontekstual pada setiap sub-halaman), dipadukan dengan paralaks tajuk hero, reveal bagian bolak-balik (*reversible*), paralaks kedalaman foto, kontrol OrbitControls 360 derajat, jeda render otomatis saat tab tidak aktif, serta kepatuhan penuh pada `prefers-reduced-motion`.
