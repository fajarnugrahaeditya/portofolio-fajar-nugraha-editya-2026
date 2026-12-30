// Semua isi konten ada di sini. Teks tidak memakai tanda hubung.
export const meta = {
  title: 'Fajar Nugraha Editya | Web Developer | Mobile Developer | UI/UX Designer',
  description: 'Portofolio Fajar Nugraha Editya, web developer, mobile developer, dan UI/UX designer: web Laravel, aplikasi Flutter, dan desain Figma. Politeknik Negeri Padang.',
};

// id dipakai sebagai anchor (#id), label untuk tooltip bar kanan, short untuk menu navigasi
export const sections = [
  { id: 'beranda', label: 'Beranda', short: 'Beranda' },
  { id: 'tentang', label: 'Tentang', short: 'Tentang' },
  { id: 'keahlian', label: 'Keahlian', short: 'Keahlian' },
  { id: 'daftar-proyek', label: 'Daftar Proyek', short: 'Proyek' },
  { id: 'salsync', label: 'SalSync', short: 'SalSync' },
  { id: 'remind-point', label: 'Remind Point', short: 'Remind' },
  { id: 'litera', label: 'Litera Commerce', short: 'Litera' },
  { id: 'fasilitra', label: 'Fasilitra', short: 'Fasilitra' },
  { id: 'qa', label: 'Quality Assurance', short: 'QA' },
  { id: 'sertifikat', label: 'Sertifikat', short: 'Sertifikat' },
  { id: 'kontak', label: 'Kontak', short: 'Kontak' },
];

export const hero = {
  period: 'Portofolio 2024–2026',
  eyebrow: 'Web Developer · Mobile Developer · UI/UX Designer',
  line1: 'Membangun web dan aplikasi mobile,',
  line2: 'dengan desain yang dipikirkan.',
  sub: 'Mahasiswa D3 Manajemen Informatika di Politeknik Negeri Padang. Saya merancang di Figma, membangun web dengan Laravel dan aplikasi mobile dengan Flutter, lalu menguji hasilnya.',
  cta: 'Lihat proyek saya',
};

export const about = {
  name: 'Fajar Nugraha Editya',
  text: 'Saya mahasiswa D3 Manajemen Informatika di Politeknik Negeri Padang. Minat saya ada di web development, mobile development, dan UI/UX design. Di proyek kelompok SalSync, saya memegang sekitar 80% desain UI/UX, ikut membangun fitur kasir, dan menguji fitur rekan satu tim.',
  photo: 'fotoporto1.webp',
  interests: ['Web Development', 'Mobile Development', 'UI/UX Design'],
};

export const roles = ['Web Development', 'Mobile Development', 'UI/UX Design'];

export const tagline = 'Tidak ada versi pertama yang sempurna. Saya merancang, membangun, menguji, lalu melakukan testing, fixing, dan improvement untuk menghasilkan interface yang lebih baik, functionality yang optimal, dan user experience yang lebih nyaman.';

// Urutan objek ini menentukan urutan kartu di halaman (3 kolom di layar lebar).
export const skills = {
  'Web Development': ['Laravel', 'PHP', 'Vue.js', 'Tailwind CSS'],
  'Mobile Development': ['Flutter', 'Dart', 'Riverpod', 'Integrasi REST API'],
  'UI/UX Design': ['Figma', 'User Interface Design', 'Prototyping', 'Interface Layout Design'],
  'Quality Assurance': ['Manual Testing', 'Functional Testing', 'Black Box Testing', 'Test Case Design'],
  'Database dan tools': ['MariaDB / MySQL', 'Git dan GitHub', 'Postman'],
  'Soft skills': ['Problem Solving', 'Analytical Thinking', 'Teamwork', 'Communication', 'Attention to Detail'],
};

// Ornamen pixel oranye glow di sisi kanan tiap kartu keahlian: [kelas bentuk, kelas posisi], 2 spot per kartu
export const skillGlows = [
  [['pxg-a', 'right-6 top-6'], ['pxg-c', 'right-10 top-[54%]']],
  [['pxg-b', 'right-8 top-[38%]'], ['pxg-e', 'right-6 bottom-6']],
  [['pxg-d', 'right-10 top-8'], ['pxg-a', 'right-6 bottom-7']],
  [['pxg-e', 'right-8 top-[32%]'], ['pxg-b', 'right-10 bottom-8']],
  [['pxg-c', 'right-10 top-[42%]'], ['pxg-d', 'right-6 bottom-8']],
  [['pxg-a', 'right-8 top-10'], ['pxg-e', 'right-6 bottom-10']],
];

export const overview = {
  intro: 'Empat proyek dengan cakupan kerja yang berbeda. Gulir ke bawah untuk detail tiap proyek.',
  items: [
    {
      id: 'salsync', kind: 'Proyek web', title: 'SalSync',
      type: 'Sistem informasi POS dan inventory management',
      summary: 'Aplikasi web ERP & Point of Sale (POS) terintegrasi untuk pengelolaan kasir, stok barang jadi, produksi harian, penjualan marketplace, pembelian bahan baku, penggajian karyawan, dan laporan arus kas dalam satu platform.',
      scope: ['Desain UI/UX', 'Coding web', 'Perancangan database', 'Black Box Testing'],
      tech: 'Peran saya: ikut menyusun 28 user story dari wawancara dengan pemilik toko, mengerjakan sekitar 80% desain UI/UX di Figma, dan ikut mengimplementasikan fitur POS di sisi frontend dan backend: state keranjang dan kalkulasi tagihan di Vue 3, riwayat transaksi dengan filter tanggal dan pagination, cetak nota, pencatatan biaya operasional, serta penyimpanan dan validasi pilihan bank transfer. Saya juga menyusun test case Black Box untuk fitur rekan tim.',
    },
    {
      id: 'remind-point', kind: 'Proyek desain aplikasi mobile', title: 'Remind Point',
      type: 'Prototype aplikasi reminder dengan interval pengulangan',
      summary: 'Aplikasi reminder untuk aktivitas rutin seperti servis kendaraan atau pemeriksaan kesehatan. Pengguna mengatur interval pengulangan, lalu aplikasi menampilkan jadwal berikutnya.',
      scope: ['Desain UI/UX', 'Prototype interaktif'],
      tech: 'Cakupannya desain tanpa coding. Saya merancang empat layar di Figma dengan fokus pada kemudahan pengguna. Padding, gap, dan ukuran komponen memakai kelipatan 4 dan 8, dan radius mengikuti aturan nested radius: radius luar dikurangi padding menghasilkan radius lapisan dalam. Elemen berulang saya susun sebagai component variants, lalu saya rangkai menjadi prototype. Setiap layar punya tampilan Light dan Dark yang mudah diganti.',
    },
    {
      id: 'litera', kind: 'Proyek web', title: 'Litera Commerce',
      type: 'Marketplace buku digital dan penerbitan mandiri',
      summary: 'Platform tempat penulis indie menerbitkan dan menjual bukunya sendiri, dan tempat pembaca membeli, mengunduh, serta mengulas buku digital. Buku bisa gratis atau berbayar. Admin meninjau buku berbayar sebelum tayang, dan pembayaran berjalan lewat Midtrans. Setelah lunas, buku masuk Pustaka Saya dan royalti penulis tercatat.',
      scope: ['Desain UI', 'Coding web', 'Integrasi pembayaran', 'Perancangan database'],
      tech: 'Mencakup desain, coding, dan perancangan sistem. Di sisi desain: antarmuka glassmorphism dengan header, card, dan navbar yang sama di semua peran, responsif di HP dan desktop, dengan menu yang menyesuaikan peran. Di sisi coding: Laravel 13, MariaDB, Tailwind CSS, dan Alpine.js dengan tiga peran (pembaca, penulis, admin) berikut dashboard masing masing. Pembayaran memakai Midtrans Snap (sandbox) dengan webhook yang memverifikasi signature dan mengabaikan notifikasi ganda. Royalti 90% penulis tercatat per transaksi dan tampil di halaman pendapatan penulis. Pembaca yang memiliki buku bisa memberi rating dan ulasan. Rancangan basis datanya berupa ERD 18 tabel, dilengkapi Use Case Diagram dan Process Flow.',
    },
    {
      id: 'fasilitra', kind: 'Proyek aplikasi mobile', title: 'Fasilitra',
      type: 'Aplikasi pengelolaan fasilitas dan pelaporan kerusakan berbasis organisasi',
      summary: "Fasilitra merupakan aplikasi mobile yang membantu organisasi mengelola lokasi dan fasilitas serta menangani laporan kerusakan secara terstruktur. Anggota dapat bergabung ke organisasi melalui kode undangan, melihat data fasilitas, dan mengirim laporan masalah lengkap dengan kategori, tingkat prioritas, lokasi, serta lampiran bukti. Pengelola dapat mengatur anggota, memantau status laporan, dan meninjau riwayat aktivitas untuk mendukung proses penanganan fasilitas.",
      scope: ['Pengembangan mobile', 'REST API', 'Perancangan database', 'Integrasi backend'],
      tech: "Dikembangkan menggunakan Flutter dan Dart dengan Riverpod untuk pengelolaan state, serta GoRouter dan Dio untuk navigasi dan komunikasi API. Backend dibangun menggunakan Laravel 13 dengan Laravel Sanctum sebagai autentikasi berbasis token dan MySQL sebagai basis data.",
    },
  ],
};

// Detail proyek. orientation 'portrait' = foto layar HP (3 kolom). galleries = beberapa kelompok foto berjudul.
// pointsTitle = judul untuk daftar points (kosongkan kalau tidak mau ada judul).
// flow = daftar langkah berurutan (opsional), judulnya lewat flowTitle.
export const projects = {
  salsync: {
    diagrams: [
      ['ERD', 'erd_salsync.webp'],
      // lebih dari satu gambar: [judul, file], tampil sebagai grid
      ['Use Case', [
        ['Main System Use Case', 'usecase_salsync.webp'],
        ['Finance, HR & User Management Use Case', 'usecase_salsync_finance.webp'],
        ['Inventory & Production Use Case', 'usecase_salsync_inventory.webp'],
        ['Sales Management Use Case', 'usecase_salsync_sales.webp'],
      ]],
      ['Process Flow', [
        ['Main System Process Flow', 'processflow_salsync.webp'],
        ['Sales Process Flow', 'processflow_salsync_sales.webp'],
        ['Online Sales Process Flow', 'processflow_salsync_online.webp'],
        ['Inventory Process Flow', 'processflow_salsync_inventory.webp'],
      ]],
    ],
    eyebrow: 'Proyek kelompok · Mitra: Kripik Balado Salsabila',
    title: 'SalSync',
    status: 'On progress 70%, deployment planned, team project',

    summary: 'Aplikasi web ERP & Point of Sale (POS) terintegrasi untuk pengelolaan kasir, stok barang jadi, produksi harian, penjualan marketplace, pembelian bahan baku, penggajian karyawan, dan laporan arus kas, dengan POS dan manajemen inventaris dalam satu platform. Desain responsif untuk layar tablet dan perangkat menengah.\n\nSebelum SalSync, toko mencatat transaksi kasir, pesanan Shopee dan TikTok Shop, pembelian bahan baku, gaji karyawan, dan biaya operasional di tempat yang berbeda. Pemilik harus menggabungkan catatan itu dengan tangan untuk membuat rekap keuangan, dan stok barang jadi tidak berkurang otomatis setiap ada penjualan. SalSync memindahkan semuanya ke satu aplikasi web. Kasir melayani pembeli lewat tablet di meja kasir. Pemilik memantau stok, memproses resi penjualan online, mencatat pengeluaran, dan mengunduh laporan dari browser.',

    pointsTitle: 'Cakupan Sistem',
    points: [
      'Akun dan hak akses: login username dan password dengan peran Owner dan Kasir, akses dibatasi di sisi server (Kasir yang membuka halaman Owner mendapat 403).',
      'Master produk: foto, kategori, batas stok minimum, dan tiga harga per produk (offline, Shopee, TikTok Shop).',
      'Stok dan produksi: catatan produksi harian, stock opname dengan selisih otomatis, dan riwayat mutasi stok.',
      'POS kasir: antarmuka tablet, pencarian produk, validasi stok, invoice unik, cetak nota, dan void transaksi dengan password Owner.',
      'Penjualan online: unggah resi PDF Shopee atau TikTok Shop, ekstraksi data pesanan, pencegahan duplikat, dan pemetaan produk marketplace ke produk lokal.',
      'Bahan baku dan pemasok: pembelian tercatat otomatis sebagai kas keluar.',
      'Karyawan dan payroll: gaji bulanan dengan konfirmasi ganda untuk mencegah pembayaran ganda.',
      'Biaya operasional, dashboard, dan laporan: grafik arus kas, peringatan stok minimum, serta laporan penjualan, stok, dan laba rugi dengan ekspor PDF dan Excel.',
    ],

    teamProcess: 'Sebagian modul telah berjalan dan sisanya dikembangkan pada sprint berikutnya.\n\nTim bekerja dalam empat sprint menggunakan backlog di GitHub Projects (issue berlabel Backend, Frontend, dan Database). Setiap fitur melalui review oleh rekan satu tim, sedangkan hasil pekerjaan setiap sprint dipresentasikan dan ditinjau bersama mitra, yaitu pemilik toko.',

    contributions: [
      'Analisis kebutuhan: wawancara mitra, penyusunan 28 user story beserta acceptance criteria di GitHub Projects, dan tindak lanjut masukan saat sprint review.',
      'Desain UI/UX: sekitar 80% kontribusi desain di Figma, mencakup layout, user flow, prototype interaktif, dan tampilan responsif tablet.',
      'Development (Frontend & Backend):',
      'US1006 – POS: katalog, pencarian, keranjang, validasi kuantitas, dan kalkulasi tagihan dengan Vue 3.',
      'US2002 – Transaksi: riwayat, filter tanggal, pagination, detail transaksi, serta cetak dan cetak ulang nota.',
      'US2009 – Biaya operasional: halaman, form, integrasi backend, penyimpanan data, dan normalisasi nominal rupiah.',
      'US3006 – Pembayaran transfer: penyimpanan dan validasi bank pengirim serta tampilannya pada detail transaksi dan nota. Koneksi printer Bluetooth masih tahap persiapan.',
      'Pengujian dan perancangan: test case Black Box untuk fitur rekan tim (equivalence partitioning dan boundary value analysis), ERD, dan Use Case Diagram.',
    ],

    stack: ['Laravel', 'PHP', 'Vue.js', 'Inertia.js', 'MariaDB', 'Tailwind CSS'],

    links: [
      ['Figma', 'https://www.figma.com/design/1jW4Uc0VHQx0Wto7oBWRnk/SalSync'],
      ['GitHub', 'https://github.com/RegaCode4/mi3a-k01-salsync']
    ],

    galleries: [
      ['Dokumentasi Figma', ['figmabalado1.webp', 'figmabalado2.webp', 'figmabalado3.webp', 'figmabalado4.webp']],
      ['Dokumentasi Web', ['balado1.webp', 'balado2.webp', 'balado3.webp', 'balado4.webp', 'balado5.webp', 'balado6.webp']],
    ],
  },

  'remind-point': {
    eyebrow: 'Proyek desain UI/UX',
    title: 'Remind Point',
    orientation: 'portrait',
    status: 'Prototype Figma',
    summary: 'Aplikasi reminder untuk aktivitas rutin yang berulang, misalnya servis kendaraan setiap enam bulan. Pengguna mengelompokkan aktivitas per kategori, mencatat tanggal terakhir dan interval pengulangan, lalu melihat jadwal berikutnya dan status tiap reminder dari layar Home. Saya merancang dengan fokus pada user experience dan interface, dengan tujuan aplikasi mudah dipakai. Alur dibuat pendek, informasi penting langsung terlihat di layar Home, dan komponen tampil konsisten di semua layar, jadi pengguna tidak perlu mempelajari ulang tiap halaman.',
    pointsTitle: 'Cakupan Desain',
    points: [
      'Empat layar utama (Home, Calendar, Add Reminder, Profile) dengan navigasi bawah yang tetap, sehingga pengguna menjangkau tiap fitur utama dengan satu ketukan',
      'Padding, gap, dan ukuran komponen memakai kelipatan 4 dan 8, dan radius mengikuti aturan nested radius: radius luar dikurangi padding menghasilkan radius lapisan dalam',
      'Component dengan variants dan properties untuk card reminder dan card kategori',
      'Prototype interaktif, termasuk scroll horizontal pada daftar kategori',
      'Tampilan Light dan Dark untuk keempat layar, mudah diganti',
    ],
    stack: ['Figma', 'Prototyping'],
    links: [['Figma', 'https://www.figma.com/design/OQPTwmqydafjJ9CMrQkWLv/Fajar-Nugraha-Editya']],
    images: ['figmaremind1.webp', 'figmaremind2.webp', 'figmaremind3.webp', 'figmaremind4.webp', 'figmaremind5.webp', 'figmaremind6.webp'],
  },

  litera: {
    diagrams: [
      ['ERD', 'erd_litera.webp'],
      ['Use Case', 'usecase_litera.webp'],
      ['Process Flow', [
        ['Process Flow Penerbitan', 'processflow_litera_penerbitan.webp'],
        ['Process Flow Pembelian', 'processflow_litera_pembelian.webp'],
        ['Process Flow Refund', 'processflow_litera_refund.webp'],
      ]],
    ],
    eyebrow: 'Proyek web',
    title: 'Litera Commerce',
    status: 'On progress, Midtrans sandbox payment, deployment planned',
    summary: 'Platform web untuk penulis indie yang ingin menerbitkan dan menjual karyanya sendiri tanpa lewat penerbit besar, sekaligus tempat pembaca menemukan, membeli, dan mengunduh buku digital. Buku bisa gratis atau berbayar. Admin meninjau buku berbayar sebelum tayang, dan pembayaran berjalan lewat Midtrans.\n\nSetelah pembayaran lunas, buku masuk Pustaka Saya dan royalti penulis tercatat. Pembaca yang memiliki buku bisa memberi rating dan ulasan, sedangkan penulis memantau penjualan dan saldonya dari dashboard.',

    pointsTitle: 'Cakupan Sistem',
    points: [
      'Tiga peran, yaitu pembaca, penulis, dan admin, masing masing dengan dashboard dan menu sendiri.',
      'Katalog dengan pencarian judul atau penulis, filter kategori, jenis, dan rentang harga, pengurutan terbaru, termurah, dan termahal, serta pratinjau PDF untuk pengguna yang login.',
      'Penulis mengunggah buku beserta cover, sinopsis, kategori, keterangan lisensi, dan file pratinjau, lalu mengelola status bukunya dari dashboard.',
      'Admin meninjau buku berbayar sebelum terbit, dan bisa menurunkan (takedown) atau memulihkan buku yang bermasalah.',
      'Buku gratis langsung diambil ke Pustaka Saya. Buku berbayar masuk keranjang, lalu checkout menjadi pesanan yang kedaluwarsa otomatis setelah 24 jam.',
      'Pembayaran lewat Midtrans Snap (sandbox). Webhook memverifikasi signature dan nominal, mengabaikan notifikasi ganda, dan tombol cek status tersedia sebagai cadangan.',
      'Pustaka Saya dengan unduhan yang dijaga: file buku disimpan di penyimpanan privat dan hanya pemiliknya yang bisa mengunduh.',
      'Royalti 90% untuk penulis dan 10% untuk platform, tercatat per transaksi dengan persentase yang berlaku saat itu. Halaman pendapatan menampilkan saldo, pendapatan bulan ini, penjualan per buku, dan riwayat penjualan.',
      'Rating bintang 1 sampai 5 dan ulasan dari pemilik buku (satu ulasan per buku), rata rata bintang di katalog, serta profil penulis dengan fitur ikuti.',
    ],

    flowTitle: 'Alur Transaksi',
    flow: [
      'Penulis mengunggah buku dan menentukan harga.',
      'Admin meninjau buku berbayar, lalu menerbitkan atau menolaknya.',
      'Pembaca memasukkan buku ke keranjang dan checkout, lalu sistem membuat pesanan.',
      'Pembaca membayar lewat Midtrans Snap.',
      'Midtrans mengirim notifikasi ke webhook, sistem memverifikasinya dan menandai pesanan lunas.',
      'Buku masuk Pustaka Saya dan royalti penulis tercatat.',
    ],

    contributions: [
      'Perancangan sistem: ERD 18 tabel, Use Case Diagram, dan Process Flow.',
      'Desain UI: antarmuka glassmorphism dengan header, card, dan navbar yang sama di semua peran, responsif di HP dan desktop.',
      'Pengembangan frontend dan backend dengan Laravel 13, Blade, Tailwind CSS, dan Alpine.js di atas MariaDB.',
      'Integrasi pembayaran: token Midtrans Snap, webhook dengan verifikasi signature, dan pengecekan status sebagai cadangan.',
      'Pengujian: lembar Black Box Testing per user story, dan uji webhook memakai notifikasi Midtrans simulasi.',
    ],

    stack: ['Laravel 13', 'PHP', 'Blade', 'Alpine.js', 'MariaDB', 'Tailwind CSS', 'Midtrans Snap'],
    links: [['GitHub', 'https://github.com/fajarnugrahaeditya/marketplace_buku']],
    images: ['litera1.webp', 'litera2.webp', 'litera3.webp', 'litera4.webp', 'litera5.webp', 'litera6.webp'],
  },
  fasilitra: {
    eyebrow: 'Proyek aplikasi mobile',
    title: 'Fasilitra',
    orientation: 'portrait',
    status: 'Dalam pengembangan',
    summary: "Fasilitra adalah aplikasi mobile untuk pengelolaan fasilitas dan pelaporan kerusakan dalam suatu organisasi. Aplikasi ini menyediakan pengelolaan organisasi beserta anggota berdasarkan peran, struktur lokasi, kategori, dan data fasilitas. Anggota dapat membuat laporan kerusakan dengan menentukan fasilitas terkait, kategori masalah, tingkat prioritas, deskripsi, serta melampirkan foto atau dokumen pendukung. Setiap laporan dilengkapi status penanganan dan riwayat aktivitas sehingga proses tindak lanjut dapat dipantau secara lebih terorganisasi.",
    pointsTitle: 'Cakupan Sistem',
    points: [
      "Autentikasi dan hak akses: Registrasi, login, dan logout menggunakan Laravel Sanctum. Token autentikasi disimpan melalui secure storage untuk menjaga sesi pengguna.",
      "Manajemen organisasi: Membuat organisasi, bergabung melalui kode undangan, mengelola anggota, serta mengatur peran dan status keanggotaan.",
      "Pengelolaan lokasi dan fasilitas: Mengelola struktur lokasi bertingkat seperti gedung dan lantai, kategori fasilitas, data fasilitas, serta kondisi fasilitas yang dapat diperbarui atau dinonaktifkan.",
      "Pelaporan kerusakan: Membuat, melihat, dan mengelola laporan berdasarkan kategori, lokasi, fasilitas, serta tingkat prioritas. Status laporan mencakup proses menunggu, dikerjakan, ditunda, selesai, dibuka kembali, dan ditolak.",
      "Lampiran dan riwayat aktivitas: Mendukung unggahan JPG, PNG, WEBP, dan PDF hingga 5 MB per file. Setiap laporan memiliki riwayat aktivitas untuk mencatat perubahan dan proses penanganannya.",
    ],
    stack: [
      'Mobile Development: Flutter, Dart, Riverpod, GoRouter, Dio',
      'Backend Development: Laravel 13, PHP, Laravel Sanctum, REST API',
      'Database & Tools: MySQL, Docker, Git, GitHub',
    ],
    linksTitle: 'Repositori',
    links: [['GitHub', 'https://github.com/fajarnugrahaeditya/fasilitra']],
    images: ['fasilitra1.webp', 'fasilitra2.webp', 'fasilitra3.webp', 'fasilitra4.webp', 'fasilitra5.webp', 'fasilitra6.webp'],
  },
};

export const qa = {
  intro: 'Pengujian Black Box dengan equivalence partitioning dan boundary value analysis, dilakukan oleh anggota lain, bukan penulis kodenya.',
  items: [
    {
      code: 'US1005', title: 'Penyesuaian stok manual dan log inventaris', date: '21 Oktober 2026',
      scope: 'Validasi alasan kosong, nilai negatif, nilai batas maksimum, dan pembatalan',
      images: ['qa-us1005-1.webp', 'qa-us1005-2.webp', 'qa-us1005-3.webp'],
      desc: 'Pengujian fungsional terhadap fitur penyesuaian stok manual menggunakan metode Black Box Testing untuk memastikan perubahan jumlah stok, pencatatan riwayat koreksi, dan validasi input berjalan sesuai kebutuhan sistem.',
      list: ['Menguji tampilan daftar persediaan produk', 'Memastikan perubahan stok dan pencatatan log inventaris berjalan sesuai input', 'Menguji validasi alasan koreksi yang kosong', 'Menguji input nilai negatif dan hasil stok di bawah nol', 'Menguji nilai batas maksimum penyesuaian stok', 'Menguji fungsi pembatalan penyesuaian stok'],
    },
    {
      code: 'US2001', title: 'Pencatatan hasil produksi harian', date: '12 November 2026',
      scope: 'Produk tidak aktif, input kosong, nilai nol, nilai negatif, dan pencarian tabel',
      images: ['qa-us2001-1.webp', 'qa-us2001-2.webp', 'qa-us2001-3.webp'],
      desc: 'Pengujian fungsional terhadap fitur pencatatan hasil produksi harian menggunakan metode Black Box Testing untuk memastikan proses input produksi, penambahan stok otomatis, dan pencatatan riwayat produksi berjalan sesuai kebutuhan sistem.',
      list: ['Menguji input hasil produksi berdasarkan varian dan jumlah kemasan', 'Memastikan stok produk bertambah otomatis dan riwayat produksi tercatat', 'Menguji validasi produk tidak aktif, input kosong, nilai nol, dan nilai negatif', 'Menguji fungsi pencarian pada tabel produk'],
    },
  ],
};

// label dan list boleh null / kosong kalau tidak ada daftar kompetensi
export const certs = [
  {
    name: 'Junior Graphic Designer',
    desc: 'Vocational School Graduate Academy, Digital Talent Scholarship 2025, 24 jam',
    img: 'sertifikat1.webp',
    long: 'Pelatihan desain grafis yang diselenggarakan oleh BBLSDM Komdigi Medan pada 5 sampai 16 Juli 2025 selama 24 jam pelatihan.',
    label: 'Kompetensi yang dipelajari',
    list: ['Prinsip dasar desain dan komunikasi', 'Penyusunan design brief', 'Pengoperasian perangkat lunak desain', 'Pembuatan karya desain'],
  },
  {
    name: 'AWS Academy Cloud Foundations',
    desc: 'Diterbitkan 7 Januari 2026, 20 jam',
    img: 'sertifikat2.webp',
    long: 'Pelatihan dasar cloud computing yang memberikan pemahaman mengenai konsep, layanan, dan fundamental teknologi cloud melalui program AWS Academy.',
    label: null,
    list: [],
  },
  {
    name: 'Cloud Computing Fundamentals',
    desc: 'IBM SkillsBuild, diterbitkan 20 Desember 2026',
    img: 'sertifikat3.webp',
    long: 'Kredensial tingkat intermediate tentang dasar cloud computing dan penerapannya.',
    label: 'Materi yang dipelajari',
    list: ['Layanan cloud dan model deployment', 'Virtualisasi dan orkestrasi', 'Keamanan cloud', 'Konsep container dan deploy aplikasi web ke cloud'],
  },
  {
    name: 'Intro to Machine Learning',
    desc: 'Kaggle Learn, diterbitkan 20 Desember 2026',
    img: 'sertifikat4.webp',
    long: 'Kursus pengantar machine learning dari Kaggle.',
    label: 'Materi yang dipelajari',
    list: ['Cara kerja model dan eksplorasi data', 'Membangun dan memvalidasi model', 'Underfitting dan overfitting', 'Random forest'],
  },
];

export const contact = {
  email: 'fajarnugrahae@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fajar-nugraha-editya-72b43044b',
  github: 'https://github.com/fajarnugrahaeditya',
};