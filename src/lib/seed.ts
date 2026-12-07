import type {
  SiteContactSettings,
  SiteProfileSettings,
  SiteRishlahSettings,
} from "./types";

export const DEFAULT_PROFILE_SETTINGS: SiteProfileSettings = {
  orgName: "Masjid Al-Ishlah Soreang Indah",
  shortName: "Masjid Al-Ishlah",
  tagline: "Pusat Pendidikan, Dakwah, Sosial, dan Pemberdayaan Umat",
  heroHeadline: "Membangun Umat, Menguatkan Peradaban.",
  heroSubheadline:
    "Masjid bukan sekadar tempat beribadah, tetapi pusat pendidikan, dakwah, kepedulian sosial, dan tumbuhnya generasi Islami.",
  identitySummary:
    "Berlokasi di jantung Komplek Soreang Indah, Kabupaten Bandung, Masjid Al-Ishlah hadir sebagai institusi umat modern yang memadukan kekhusyukan ubudiyah, pembinaan Al-Qur'an lintas usia, pengelolaan ZIS yang amanah, serta jaring pengaman sosial masyarakat.",
  historyText: "",
  vision:
    "Menjadi pusat dakwah dan pendidikan serta mengabdi kepada jamaah - umat.",
  missions: [
    "Masjid menjadi bagian dari solusi bagi jemaah/umat.",
    "Masjid menjadi tempat yang nyaman untuk menimba dan meningkatkan kebutuhan ubudiyah.",
    "Masjid menjadi tempat rujukan persoalan sosial/kemasyarakatan.",
  ],
  values: [
    {
      title: "Amanah & Transparan",
      description:
        "Mengelola dana zakat, infaq, shodaqoh, dan amanah sosial umat dengan pencatatan yang jelas dan dapat dipertanggungjawabkan.",
    },
    {
      title: "Kenyamanan Ubudiyah",
      description:
        "Menghadirkan ruang ibadah bersih, teduh, terbuka 24 jam, dan kondusif bagi kekhusyukan shalat berjamaah maupun iktikaf.",
    },
    {
      title: "Pendidikan Berkelanjutan",
      description:
        "Membina generasi sejak usia dini melalui KOBER/PAUD, DTA, Maghrib Mengaji, hingga tahsin jamaah dewasa.",
    },
    {
      title: "Solusi Kemasyarakatan",
      description:
        "Menjadi rujukan nyata warga melalui Beras Perelek, santunan jemaah sakit, layanan konsultasi keluarga, hingga pengurusan jenazah.",
    },
  ],
  communityRoles: [
    {
      title: "Pusat Ubudiyah & Majelis Ilmu",
      description:
        "Menyelenggarakan shalat lima waktu berjamaah, dzikir, serta enam jadwal ta'lim rutin mingguan bagi bapak-bapak, ibu-ibu, dan umum.",
    },
    {
      title: "Lumbung Ketahanan Pangan Warga",
      description:
        "Menggerakkan solidaritas tetangga lewat program Beras Perelek, beras bersubsidi, beras gratis dhuafa, dan sembako bagi warga yang sakit.",
    },
    {
      title: "Kawah Candradimuka Generasi Muda",
      description:
        "Menaungi pendidikan formal KOBER/PAUD, DTA, halaqah Al-Qur'an, serta kepemimpinan pemuda melalui Rishlah Corps.",
    },
    {
      title: "Pendampingan Sosial & Layanan Umat",
      description:
        "Menyediakan ruang konsultasi keluarga dan waris, Tabungan Qurban terencana, serta layanan KPJ (Pemulasaran Jenazah Husnul Khotimah).",
    },
  ],
  arabicQuote: "إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ",
  quoteTranslation:
    "Sesungguhnya yang memakmurkan masjid-masjid Allah hanyalah orang-orang yang beriman kepada Allah dan hari kemudian.",
  quoteSource: "QS. At-Taubah: 18",
};

export const DEFAULT_CONTACT_SETTINGS: SiteContactSettings = {
  address:
    "Komplek Soreang Indah Blok J1, Cingcin, Soreang, Kabupaten Bandung, Jawa Barat 40921",
  phoneDkm: "+62 823-8538-7709",
  phoneAdmin: "+62 821-2100-0429",
  phoneRishlah: "+62 812-2407-9173",
  emailDkm: "alislahsorin.sekre@gmail.com",
  emailRishlah: "rishlahorganizingofficial@gmail.com",
  instagramMasjid: "",
  instagramRishlah: "",
  googleMapsUrl: "https://maps.app.goo.gl/sudBtZGk1jifMwMQA",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.839201019071!2d107.53726117442147!3d-7.028179068853127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68ec3a19fd2d63%3A0xc728ef3ee5aadc99!2sAl%20-%20Ishlah!5e0!3m2!1sid!2sid!4v1765711925347!5m2!1sid!2sid",
  driveArchiveUrl:
    "https://drive.google.com/drive/folders/1cPsgmGjMnOB11jceCYJ0ZrRA-DyF6B9X",
  operationalHours: "Senin - Minggu: 24 Jam (Layanan Sekretariat Ba'da Shalat)",
  latitude: -7.028179,
  longitude: 107.537261,
};

export const DEFAULT_RISHLAH_SETTINGS: SiteRishlahSettings = {
  name: "Rishlah Corps",
  fullName: "Remaja Islam Masjid Al-Ishlah (Rishlah Corps)",
  motto: "Growing Together, Serving with Purpose.",
  intro:
    "Komunitas kepemudaan resmi Masjid Al-Ishlah Soreang Indah yang menjadi ruang tumbuh, berkarya, berjejaring, dan mengabdi bagi remaja muslim dengan pendekatan kreatif dan relevan.",
  vision:
    "Menjadi komunitas remaja masjid Al-Ishlah yang aktif, kreatif, dan berakhlak mulia dalam membangun generasi muda yang beriman, berilmu, dan bermanfaat bagi masyarakat.",
  missions: [
    "Menguatkan keimanan dan ketakwaan melalui kajian mendidik.",
    "Mengembangkan kreativitas dan keterampilan secara optimal.",
    "Meningkatkan kepedulian sosial melalui kegiatan bakti nyata.",
    "Membangun kebersamaan dan ukhuwah Islamiyah yang harmonis.",
  ],
  ageRange: "16 sampai 20 Tahun",
  recruitmentOpen: true,
  collaborationNote:
    "Terbuka untuk kolaborasi bersama komunitas pemuda, sekolah, kampus, ROHIS, serta lembaga sosial di kawasan Bandung Raya.",
  programs: [
    {
      id: "rishlah-youth-day",
      title: "Rishlah Youth Day",
      category: "Pengembangan Skill & Kreativitas",
      description:
        "Sesi berbagi dan pelatihan keremajaan dwi-bulanan untuk memotivasi, mengasah kepemimpinan, komunikasi publik, media kreatif, serta potensi diri anggota melalui diskusi interaktif.",
      schedule: "Dua bulan sekali (Akhir pekan)",
    },
    {
      id: "go-green",
      title: "Go Green Al-Ishlah",
      category: "Program Sosial & Lingkungan",
      description:
        "Gerakan peduli lingkungan yang mengajak remaja melestarikan kawasan Soreang Indah melalui penghijauan halaman masjid, kebersihan lingkungan, dan edukasi ekologi berkelanjutan.",
      schedule: "Program berkala bulanan",
    },
    {
      id: "sirah-nabawiyah",
      title: "Halaqah Sirah Nabawiyah",
      category: "Kajian Kepemudaan",
      description:
        "Pembelajaran sejarah perjalanan hidup Nabi Muhammad SAW secara kontekstual untuk menanamkan keteladanan akhlak, visi kepemimpinan, dan ketangguhan mental generasi muda.",
      schedule: "Rutin mingguan / dwi-mingguan",
    },
    {
      id: "cahaya-ramadhan",
      title: "Cahaya Ramadhan & Imam Muda",
      category: "Syiar & Kepemimpinan",
      description:
        "Rangkaian syiar khusus bulan suci Ramadhan yang digerakkan pemuda: pesantren kilat, berbagi takjil, tadarus pemuda, buka bersama, hingga pembinaan Program Imam Muda.",
      schedule: "Sepanjang bulan suci Ramadhan",
    },
  ],
};

export const INITIAL_ORG_STRUCTURE = [
  { role_title: "Ketua DKM", division: "Pimpinan Harian DKM", person_name: "", photo_url: "", sort_order: 1 },
  { role_title: "Sekretaris DKM", division: "Kesekretariatan & Tata Kelola", person_name: "", photo_url: "", sort_order: 2 },
  { role_title: "Bendahara DKM", division: "Keuangan & Perbendaharaan", person_name: "", photo_url: "", sort_order: 3 },
  { role_title: "Koordinator Bidang ZIS", division: "Bidang Zakat, Infaq & Shodaqoh", person_name: "", photo_url: "", sort_order: 4 },
  { role_title: "Koordinator Sosial Keumatan", division: "Bidang Sosial, Beras Perelek & KPJ", person_name: "", photo_url: "", sort_order: 5 },
  { role_title: "Koordinator Pendidikan", division: "Bidang Pendidikan (KOBER/PAUD, DTA & Al-Qur'an)", person_name: "", photo_url: "", sort_order: 6 },
  { role_title: "Koordinator Dakwah & Ubudiyah", division: "Bidang Majelis Ta'lim & Imarah", person_name: "", photo_url: "", sort_order: 7 },
  { role_title: "Ketua Rishlah Corps", division: "Kepemudaan & Remaja Masjid", person_name: "", photo_url: "", sort_order: 8 },
];

export const INITIAL_PROGRAMS = [
  {
    slug: "pengelolaan-zakat-infaq-shodaqoh",
    title: "Layanan Zakat, Infaq, dan Shodaqoh (ZIS)",
    category: "zis",
    summary:
      "Pengelolaan zakat fitrah, zakat penghasilan/maal, infaq operasional, dan shodaqoh umat secara amanah, terukur, serta tepat sasaran bagi mustahiq.",
    description:
      "Unit ZIS Masjid Al-Ishlah melayani penghimpunan dan pendistribusian Zakat Fitrah, Zakat Penghasilan, Infaq Rutin, serta Shodaqoh jamaah di lingkungan Soreang Indah dan sekitarnya. Setiap amanah dicatat berdasarkan peruntukan asnaf dan kemaslahatan umat dengan mengutamakan ketepatan sasaran serta keterbukaan laporan kepada jamaah.",
    execution_info:
      "Layanan penerimaan dibuka sepanjang tahun (Zakat Penghasilan, Infaq, Donatur Rutin) dan posko intensif pada bulan Ramadhan untuk Zakat Fitrah.",
    cover_image: "/images/masjid-eksterior.jpg",
    subprograms: [
      "Zakat Fitrah Ramadhan",
      "Zakat Penghasilan & Maal",
      "Infaq Operasional & Kemakmuran Masjid",
      "Shodaqoh & Program Donatur Rutin",
      "Transparansi Pencatatan Dana Umat",
    ],
    is_featured: 1,
    sort_order: 1,
  },
  {
    slug: "beras-perelek-dan-ketahanan-pangan",
    title: "Beras Perelek & Lumbung Pangan Jamaah",
    category: "sosial",
    summary:
      "Gerakan kearifan lokal Sunda di lingkungan Soreang Indah untuk menghimpun dan menyalurkan beras bagi keluarga membutuhkan, beras bersubsidi, dan beras gratis.",
    description:
      "Mengangkat tradisi gotong royong Beras Perelek ke dalam tata kelola masjid modern, program ini mengumpulkan partisipasi pangan warga secara berkala untuk disalurkan kembali dalam bentuk bantuan beras gratis bagi keluarga membutuhkan serta program beras bersubsidi yang meringankan beban kebutuhan pokok masyarakat sekitar masjid.",
    execution_info:
      "Penghimpunan dan pendistribusian rutin setiap bulan kepada warga dan jemaah penerima manfaat di lingkungan Masjid Al-Ishlah.",
    cover_image: "",
    subprograms: [
      "Penyaluran Beras Perelek Bulanan",
      "Program Beras Bersubsidi Warga",
      "Distribusi Beras Gratis Dhuafa",
    ],
    is_featured: 1,
    sort_order: 2,
  },
  {
    slug: "sembako-jemaah-sakit-dan-rujukan-sosial",
    title: "Santunan Jemaah Sakit & Rujukan Sosial Umat",
    category: "sosial",
    summary:
      "Kepedulian langsung berupa paket sembako dan kunjungan doa bagi jemaah yang sedang sakit, disertai layanan konsultasi keluarga, waris, Tabungan Qurban, dan KPJ.",
    description:
      "Masjid Al-Ishlah hadir mendampingi jemaah dalam situasi suka maupun duka. Melalui bidang sosial dan layanan umat, pengurus menyalurkan paket sembako dan perhatian bagi jemaah yang sedang diuji sakit, membuka ruang konsultasi keluarga dan hukum waris Islam, memfasilitasi Tabungan Qurban terencana, serta mengelola KPJ (Komunitas Pemulasaran Jenazah Husnul Khotimah).",
    execution_info:
      "Tanggap berjalan sesuai laporan warga/RT setempat; layanan Sekretariat Sosial & KPJ siaga setiap hari.",
    cover_image: "/images/dokumentasi-kajian.jpg",
    subprograms: [
      "Sembako & Silaturahmi Jemaah Sakit",
      "Konsultasi Keluarga & Konsultasi Waris",
      "Tabungan Qurban Terencana",
      "KPJ (Pemulasaran Jenazah & Santunan Husnul Khotimah)",
    ],
    is_featured: 1,
    sort_order: 3,
  },
  {
    slug: "pendidikan-formal-kober-paud-dan-dta",
    title: "Pendidikan Formal: KOBER/PAUD & DTA Al-Ishlah",
    category: "pendidikan",
    summary:
      "Pembinaan fondasi akhlak, adab harian, dan dasar-dasar keislaman bagi anak usia dini hingga sekolah dasar di lingkungan Masjid Al-Ishlah.",
    description:
      "Masjid Al-Ishlah menyelenggarakan pendidikan terstruktur melalui Kelompok Bermain (KOBER/PAUD) Al-Ishlah dan Madrasah Diniyah Takmiliyah Awaliyah (DTA). Kurikulum dirancang agar anak-anak mengenal huruf hijaiyah, hafalan surat pendek, praktik ibadah harian, serta akhlak karimah dalam suasana belajar yang hangat dan ramah anak.",
    execution_info:
      "Kegiatan belajar mengajar berlangsung pada hari efektif sekolah di ruang kelas dan serambi pendidikan Masjid Al-Ishlah.",
    cover_image: "/images/dokumentasi-tahfidz.jpg",
    subprograms: [
      "KOBER / PAUD Al-Ishlah",
      "DTA (Diniyah Takmiliyah Awaliyah)",
      "Pembinaan Akhlaq & Praktik Ibadah Anak",
    ],
    is_featured: 1,
    sort_order: 4,
  },
  {
    slug: "maghrib-mengaji-dan-tahsin-jamaah",
    title: "Maghrib Mengaji, Tahfidz & Tahsin Jamaah",
    category: "pendidikan",
    summary:
      "Program pendidikan Al-Qur'an non-formal mulai dari Metode Iqra anak-anak, halaqah tahfidz remaja, hingga perbaikan bacaan (tahsin) bagi jamaah dewasa.",
    description:
      "Menghidupkan waktu antara Maghrib dan Isya serta jadwal halaqah khusus dengan lantunan ayat suci Al-Qur'an. Program ini mencakup pembelajaran dasar dengan Metode Iqra, setoran hafalan (tahfidz) bagi anak dan remaja, serta bimbingan tahsin makharijul huruf dan tajwid bagi jamaah dewasa agar bacaan Al-Qur'an semakin tartil.",
    execution_info:
      "Setiap ba'da Maghrib di ruang utama Masjid Al-Ishlah serta kelas tahsin terjadwal per kelompok.",
    cover_image: "/images/dokumentasi-tahfidz.jpg",
    subprograms: [
      "Maghrib Mengaji Anak & Remaja",
      "Halaqah Tahfidz Al-Qur'an",
      "Tahsin Bacaan Al-Qur'an Jamaah Dewasa",
      "Pembelajaran Metode Iqra & Tajwid",
    ],
    is_featured: 1,
    sort_order: 5,
  },
];

export const INITIAL_ARTICLES = [
  {
    slug: "pembukaan-program-pendidikan-tahfidz-dan-tahsin-al-ishlah",
    title: "Program Pendidikan Tahfidz Al-Qur'an & Tahsin Masjid Al-Ishlah",
    category: "Pendidikan",
    excerpt:
      "Program pembinaan bacaan dan hafalan Al-Qur'an bagi anak-anak, remaja, dan jamaah dewasa kembali dibuka secara berkelanjutan di ruang utama Masjid Al-Ishlah.",
    content: `Masjid Al-Ishlah Soreang Indah terus berkomitmen menempatkan pendidikan Al-Qur'an sebagai jantung pergerakan masjid. Melalui sinergi antara pengajar DTA, pembimbing halaqah, dan pengurus bidang pendidikan, program Tahfidz dan Tahsin dibuka bagi berbagai jenjang usia.\n\nBagi anak-anak dan remaja, kegiatan terpusat pada halaqah Maghrib Mengaji yang menekankan ketepatan makharijul huruf sejak dini melalui Metode Iqra sebelum melangkah ke tahap tahsin dan setoran hafalan juz 30 maupun surat-surat pilihan. Pendampingan dilakukan secara bertahap dalam kelompok kecil di ruang utama masjid agar setiap santri memperoleh perhatian langsung dari ustadz pembimbing.\n\nSementara itu, bagi jamaah bapak-bapak dan ibu-ibu, kelas Tahsin Jamaah difokuskan pada perbaikan hukum tajwid dalam bacaan shalat dan tilawah harian. Pendaftaran peserta baru dapat dilakukan langsung melalui Sekretariat DKM Masjid Al-Ishlah selepas waktu shalat berjamaah atau menghubungi kontak resmi admin masjid.`,
    author: "Bidang Pendidikan DKM Al-Ishlah",
    cover_image: "/images/dokumentasi-tahfidz.jpg",
    published_at: "2026-01-15",
    is_featured: 1,
  },
  {
    slug: "kajian-rutin-menjaga-ukhuwah-islamiyah-di-tengah-masyarakat",
    title: "Kajian Rutin Majelis Ta'lim: Merawat Ukhuwah Islamiyah & Kepedulian Tetangga",
    category: "Kajian",
    excerpt:
      "Rangkaian majelis ilmu di Masjid Al-Ishlah menekankan pentingnya persaudaraan sesama muslim dan kepekaan terhadap kondisi sosial warga sekitar.",
    content: `Majelis Ta'lim Masjid Al-Ishlah menyelenggarakan rangkaian kajian rutin yang terbuka bagi seluruh jamaah Soreang Indah dan masyarakat umum. Salah satu poros utama pembahasan adalah bagaimana ilmu syar'i melahirkan ketenangan batin sekaligus kepedulian nyata kepada tetangga.\n\nDalam tradisi keilmuan Islam, kemakmuran masjid tidak hanya diukur dari megahnya fisik bangunan, melainkan dari hidupnya majelis ilmu dan eratnya ukhuwah antar-jamaah. Oleh sebab itu, jadwal kajian di Masjid Al-Ishlah disusun merata sepanjang pekan: mulai dari Kajian Gerakan Subuh, Ta'lim Al-Fadilah hari Senin, Majelis Selasa Sore, pengajian Malam Kamis Bapak-bapak, Dzikir Malam Jumat, hingga Kajian Hadits pada Malam Ahad.\n\nSeluruh jamaah diundang hadir memakmurkan majelis ilmu bersama keluarga. Materi kajian disampaikan secara sejuk, ilmiah, dan relevan dengan persoalan keseharian rumah tangga serta kehidupan bermasyarakat.`,
    author: "Bidang Dakwah & Majelis Ta'lim",
    cover_image: "/images/dokumentasi-kajian.jpg",
    published_at: "2026-01-10",
    is_featured: 1,
  },
  {
    slug: "gerakan-beras-perelek-wujud-solidaritas-sosial-jamaah",
    title: "Gerakan Beras Perelek: Menghidupkan Solidaritas Pangan Berbasis Masjid",
    category: "Sosial",
    excerpt:
      "Melalui program Beras Perelek, beras bersubsidi, dan santunan jemaah sakit, Masjid Al-Ishlah berikhtiar menjadi solusi nyata bagi ketahanan sosial warga.",
    content: `Sejalan dengan misi pertama dan ketiga Masjid Al-Ishlah, yaitu menjadi bagian dari solusi bagi umat serta tempat rujukan persoalan kemasyarakatan, Bidang Sosial Keumatan menjalankan program Beras Perelek secara berkesinambungan.\n\nBeras Perelek berakar dari budaya luhur masyarakat Sunda dalam menyisihkan sebagian kecil beras secara rutin untuk membantu sesama tetangga. Di Masjid Al-Ishlah Soreang Indah, gerakan ini dikelola secara rapi dan dipadukan dengan program Beras Bersubsidi, distribusi beras gratis untuk keluarga yang membutuhkan, serta kunjungan sembako bagi jemaah yang sedang sakit.\n\nJamaah yang ingin berpartisipasi sebagai donatur pangan maupun menyampaikan informasi warga sekitar yang membutuhkan pendampingan sosial dapat menghubungi pengurus Bidang Sosial Keumatan melalui Sekretariat DKM.`,
    author: "Bidang Sosial Keumatan DKM",
    cover_image: "/images/masjid-eksterior.jpg",
    published_at: "2026-01-05",
    is_featured: 0,
  },
  {
    slug: "semarak-gema-ramadhan-dan-pembinaan-imam-muda",
    title: "Rangkaian Gema Ramadhan Masjid Al-Ishlah: Dari Tarawih hingga Program Imam Muda",
    category: "Ramadhan",
    excerpt:
      "Delapan agenda terpadu bulan suci Ramadhan di Masjid Al-Ishlah menghadirkan suasana ibadah khusyuk, berbagi takjil, pesantren kilat, dan iktikaf 10 malam terakhir.",
    content: `Setiap menyambut bulan suci Ramadhan, DKM Masjid Al-Ishlah bersama Rishlah Corps menyiapkan rangkaian terpadu Gema Ramadhan agar seluruh lapisan usia merasakan hangatnya keberkahan bulan Al-Qur'an.\n\nDelapan program utama Gema Ramadhan di Masjid Al-Ishlah meliputi pelaksanaan Shalat Tarawih berjamaah yang tertib dan tuma'ninah, halaqah Tadarus Al-Qur'an, penyaluran Berbagi Takjil bagi musafir dan jamaah, Pesantren Kilat anak dan remaja, pembinaan Program Imam Muda untuk menyiapkan kader pemimpin shalat dari kalangan pemuda, Kajian Subuh tematik, I'tikaf 10 Hari Terakhir Ramadhan, hingga penyelenggaraan Shalat Idul Fitri.\n\nDukungan infaq kegiatan Ramadhan dari jamaah dikelola khusus untuk menunjang hidangan buka puasa, operasional syiar, dan pelayanan tamu-tamu Allah selama sebulan penuh.`,
    author: "Panitia Gema Ramadhan & Rishlah Corps",
    cover_image: "/images/masjid-eksterior.jpg",
    published_at: "2026-02-01",
    is_featured: 0,
  },
];

export const INITIAL_KAJIAN_EVENTS = [
  {
    title: "Kajian Gerakan Subuh",
    speaker: "Asatidz Majelis Ta'lim Al-Ishlah",
    category: "Kajian Rutin",
    schedule_day: " Akhir Pekan / Terjadwal",
    schedule_time: "Ba'da Shalat Subuh - Selesai",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Kajian ba'da Subuh berjamaah membahas tazkiyatun nafs, tafsir ayat pilihan, dan penguatan semangat ibadah pagi.",
    is_active: 1,
  },
  {
    title: "Ta'lim Al-Fadilah",
    speaker: "Pembimbing Majelis Ibu-Ibu / Asatidz",
    category: "Kajian Rutin",
    schedule_day: "Setiap Hari Senin",
    schedule_time: "Pagi / Siang Terjadwal",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Majelis ilmu rutin hari Senin untuk memperdalam fiqih ibadah harian, adab keluarga muslimah, dan tadabbur Al-Qur'an.",
    is_active: 1,
  },
  {
    title: "Majelis Selasa Sore",
    speaker: "Asatidz Pembina Al-Ishlah",
    category: "Kajian Rutin",
    schedule_day: "Setiap Hari Selasa",
    schedule_time: "Ba'da Ashar / Sore",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Pembinaan ilmu keislaman rutin Selasa sore bagi jamaah di lingkungan Soreang Indah.",
    is_active: 1,
  },
  {
    title: "Pengajian Malam Kamis Bapak-Bapak",
    speaker: "Asatidz & Pengurus Dakwah",
    category: "Kajian Rutin",
    schedule_day: "Setiap Rabu Malam (Malam Kamis)",
    schedule_time: "Ba'da Maghrib - Isya",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Halaqah ilmu dan silaturahmi khusus jamaah bapak-bapak membahas fiqih kemasyarakatan, kepemimpinan keluarga, dan tahsin.",
    is_active: 1,
  },
  {
    title: "Dzikir Al-Ishlah Malam Jumat",
    speaker: "Imam & Jamaah Masjid Al-Ishlah",
    category: "Kajian Rutin",
    schedule_day: "Setiap Kamis Malam (Malam Jumat)",
    schedule_time: "Ba'da Maghrib - Isya",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Dzikir berjamaah, doa bersama untuk kesehatan serta keselamatan jamaah, dan pembacaan surat Al-Kahfi.",
    is_active: 1,
  },
  {
    title: "Kajian Hadits Malam Ahad",
    speaker: "Asatidz Pemateri Hadits",
    category: "Kajian Rutin",
    schedule_day: "Setiap Sabtu Malam (Malam Ahad)",
    schedule_time: "Ba'da Maghrib - Isya",
    event_date: "",
    location: "Ruang Utama Masjid Al-Ishlah",
    description:
      "Kajian kitab hadits terbuka untuk umum guna meneladani sunnah dan akhlak Rasulullah SAW dalam kehidupan sehari-hari.",
    is_active: 1,
  },
  {
    title: "Maghrib Mengaji & Tahsin Al-Qur'an",
    speaker: "Pengajar Pendidikan Al-Qur'an Al-Ishlah",
    category: "Pendidikan Al-Quran",
    schedule_day: "Senin - Jumat",
    schedule_time: "Ba'da Maghrib - Isya",
    event_date: "",
    location: "Ruang Utama & Serambi Masjid Al-Ishlah",
    description:
      "Pembelajaran Metode Iqra, tajwid, tahsin, dan setoran hafalan Al-Qur'an bagi anak-anak serta remaja.",
    is_active: 1,
  },
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    title: "Pendaftaran Santri Maghrib Mengaji, KOBER/PAUD & DTA Al-Ishlah",
    content:
      "Sekretariat Bidang Pendidikan Masjid Al-Ishlah menerima pendaftaran peserta didik baru KOBER/PAUD, DTA, serta halaqah Maghrib Mengaji dan Tahsin Jamaah. Informasi lebih lanjut hubungi Admin Masjid (+62 821-2100-0429).",
    priority: "penting",
    published_at: "2026-11-25",
    is_active: 1,
  },
  {
    title: "Layanan Konsultasi Keluarga, Waris & KPJ Husnul Khotimah",
    content:
      "Jamaah yang memerlukan layanan konsultasi keluarga/waris atau pendaftaran anggota KPJ (Pemulasaran Jenazah) dapat menghubungi DKM Masjid Al-Ishlah di nomor +62 823-8538-7709.",
    priority: "informasi",
    published_at: "2026-11-20",
    is_active: 1,
  },
  {
    title: "Open Recruitment Anggota Muda Rishlah Corps (Usia 16-20 Tahun)",
    content:
      "Remaja muslim di lingkungan Soreang Indah berusia 16 sampai 20 tahun diundang bergabung dalam Rishlah Corps untuk bertumbuh bersama dalam kegiatan kepemudaan, kreatif, dan sosial.",
    priority: "agenda",
    published_at: "2026-11-18",
    is_active: 1,
  },
];

export const INITIAL_GALLERY = [
  {
    title: "Fasad Arsitektur Modern Masjid Al-Ishlah Soreang Indah",
    category: "Arsitektur Masjid",
    media_type: "image",
    media_url: "/images/masjid-eksterior.jpg",
    thumbnail_url: "/images/masjid-eksterior.jpg",
    description:
      "Tampak sudut eksterior bangunan asli Masjid Al-Ishlah dengan ciri khas pilar granit abu-abu bermotif celah belah ketupat, dinding kerawang roster geometris putih, menara ramping, dan tanaman hijau di sekeliling fasad.",
    event_date: "2026-11-01",
    is_featured: 1,
  },
  {
    title: "Halaqah Pendidikan Al-Qur'an, Tahfidz & Maghrib Mengaji",
    category: "Pendidikan Al-Quran",
    media_type: "image",
    media_url: "/images/dokumentasi-tahfidz.jpg",
    thumbnail_url: "/images/dokumentasi-tahfidz.jpg",
    description:
      "Suasana pembinaan bacaan dan hafalan Al-Qur'an anak-anak bersama ustadz pembimbing di ruang shalat utama Masjid Al-Ishlah.",
    event_date: "2025-06-13",
    is_featured: 1,
  },
  {
    title: "Kajian Rutin Jamaah Majelis Ta'lim Masjid Al-Ishlah",
    category: "Kajian & Dakwah",
    media_type: "image",
    media_url: "/images/dokumentasi-kajian.jpg",
    thumbnail_url: "/images/dokumentasi-kajian.jpg",
    description:
      "Dokumentasi pelaksanaan kajian ilmu bersama pemateri dan jamaah bapak-bapak serta ibu-ibu di ruang utama Masjid Al-Ishlah Soreang Indah.",
    event_date: "2024-04-01",
    is_featured: 1,
  },
];

export const INITIAL_DONATION_CHANNELS = [
  {
    bank_name: "Bank BJB",
    account_number: "0000007021959",
    account_holder: "Doddy Sufri Adiat",
    category_note:
      "Rekening Kanal Donasi Resmi Masjid Al-Ishlah (ZIS, Sosial Keumatan, Pendidikan, Pembangunan & Layanan Umat). Mohon cantumkan kategori program pada berita transfer atau formulir konfirmasi.",
    qris_image_url: "",
    is_active: 1,
  },
];

export const INITIAL_DONATION_CAMPAIGNS = [
  {
    title: "Bidang ZIS (Zakat, Infaq & Shodaqoh Kemakmuran Masjid)",
    category: "Bidang ZIS",
    description:
      "Penyaluran zakat penghasilan/maal, zakat fitrah, dan infaq rutin untuk kemakmuran ibadah serta pemberdayaan asnaf mustahiq di sekitar masjid.",
    distribution_info:
      "Disalurkan kepada mustahiq yang berhak menerima serta mendukung operasional ubudiyah 24 jam Masjid Al-Ishlah.",
    has_target: 0,
    target_amount: 0,
    collected_amount: 0,
    is_active: 1,
  },
  {
    title: "Solidaritas Pangan: Beras Perelek & Sembako Jemaah Sakit",
    category: "Sosial Keumatan",
    description:
      "Dukungan pengadaan beras gratis dhuafa, beras bersubsidi warga, dan paket sembako kepedulian bagi jemaah yang sedang sakit.",
    distribution_info:
      "Didistribusikan langsung secara berkala oleh pengurus Bidang Sosial Keumatan kepada warga Soreang Indah yang membutuhkan.",
    has_target: 0,
    target_amount: 0,
    collected_amount: 0,
    is_active: 1,
  },
  {
    title: "Beasiswa & Sarana Pendidikan Al-Qur'an (KOBER/PAUD, DTA & Tahsin)",
    category: "Program Pendidikan",
    description:
      "Mendukung pengadaan mushaf, modul Iqra, fasilitas belajar santri KOBER/PAUD dan DTA, serta apresiasi pengajar Al-Qur'an.",
    distribution_info:
      "Dialokasikan melalui Bidang Pendidikan DKM untuk menunjang kegiatan belajar mengajar santri anak, remaja, dan jamaah.",
    has_target: 0,
    target_amount: 0,
    collected_amount: 0,
    is_active: 1,
  },
  {
    title: "Pembangunan & Pemeliharaan Fasilitas Masjid",
    category: "Pembangunan & Gedung",
    description:
      "Wakaf dan infaq pemeliharaan kebersihan, tata suara, pencahayaan, tempat wudhu, serta penambahan fasilitas kenyamanan ibadah jamaah.",
    distribution_info:
      "Dikelola oleh tim pembangunan & pemeliharaan fisik bangunan Masjid Al-Ishlah Soreang Indah.",
    has_target: 0,
    target_amount: 0,
    collected_amount: 0,
    is_active: 1,
  },
];
