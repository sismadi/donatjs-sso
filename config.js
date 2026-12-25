/* Konfigurasi DonatJS SSO (data saja): portal satu pintu untuk aplikasi lembaga.
   appAkses = peran, menu per peran, kepemilikan data, delegasi. */
var appInfo = {
  "nama": "DonatJS SSO",
  "organisasi": "DonatJS SSO",
  "deskripsi": "Satu akun untuk semua aplikasi lembaga.",
  "prefix": "sso",
  "login": true,
  "kop": {"logo": "", "kota": "Jakarta", "alamat": ["Lembaga Contoh", "sso@example.com"]},
  "profil": {"nama": "Tamu", "jabatan": "", "peran": "Tamu", "unit": "Lembaga Contoh", "email": "", "telepon": "", "bio": ""},
  "warna": {"Aktif": "#2e9e5b", "Nonaktif": "#8a8f98", "Diajukan": "#e08a1e", "Dicabut": "#d64545", "Berhasil": "#2e9e5b", "Ditolak": "#d64545", "Belum dibaca": "#e08a1e", "Dibaca": "#8a8f98"}
};

var appAkses = {
  "tb": "pengguna", "email": "email", "peran": "peran", "bawaan": "pengguna", "admin": "admin",
  "akunDemo": [{"peran": "admin", "nama": "Admin Utama", "email": "admin@contoh.id", "password": "demo1234"}, {"peran": "operator", "nama": "Toni Operator", "email": "operator@contoh.id", "password": "demo1234"}, {"peran": "pengguna", "nama": "Budi Santoso", "email": "mahasiswa@contoh.id", "password": "demo1234"}, {"peran": "pengguna", "nama": "Rina Wijaya", "email": "dosen@contoh.id", "password": "demo1234"}, {"peran": "pengguna", "nama": "Petugas Toko", "email": "petugas@contoh.id", "password": "demo1234"}, {"peran": "pengguna", "nama": "Toko Makmur", "email": "pelanggan@contoh.id", "password": "demo1234"}],
  "bebas": ["beranda/beranda"],
  "aturan": {
    "admin": {"menu": "*"},
    "operator": {"menu": ["beranda", "dashboard", "profil", "m_portal-m_portal", "m_akses-m_akses", "m_log-m_log", "pesan"],
      "lihat": {"akses": "aplikasi_id.pengguna_id", "log": "aplikasi_id.pengguna_id"}},
    "pengguna": {"menu": ["beranda", "dashboard", "profil", "m_portal-m_portal", "m_akses-m_akses", "m_log-m_log", "pesan"],
      "lihat": {"akses": "pengguna_id", "log": "pengguna_id"}}
  },
  "delegasi": {"tb": "delegasi", "akun": "pengguna_id", "izin": "izin", "sampai": "sampai", "untuk": "operator", "peta": {
    "Pengguna": {"menu": ["m_pengguna-m_pengguna"], "tabel": ["pengguna"], "syarat": {"pengguna": {"peran": "pengguna"}}},
    "Aplikasi": {"menu": ["m_aplikasi-m_aplikasi"], "tabel": ["aplikasi"]},
    "Akses": {"menu": ["m_akses-m_akses"], "tabel": ["akses"]}
  }}
};
// Warna aksen per palet. laut = aksen asli aksen.js (navy, biru, emas, langit, hijau, indigo), maka kosong.
// Palet lain: biru dan navy ikut tema (--pColor, --pDarkColor) agar benda ilustrasi hero senada; emas (tombol, pill, penanda), langit, hijau, indigo dipilih selaras dengan palet.
var appAksenPalet = {
  laut: {},
  hutan:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2c14e", langit: "#4fb3bf", hijau: "#9bd36a", indigo: "#5b6fc9" },
  senja:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#fcd34d", langit: "#38a3c4", hijau: "#5aa469", indigo: "#7c5cbf" },
  anggur: { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f4c95d", langit: "#5bb5d9", hijau: "#58b28a", indigo: "#6366d1" },
  batu:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2b544", langit: "#4fa3d1", hijau: "#4fa57a", indigo: "#6b73c9" },
  mawar:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f6c453", langit: "#4fb0c6", hijau: "#58b08a", indigo: "#7c6bd6" },
  emas:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f7d58b", langit: "#5fb3c9", hijau: "#6a9e5b", indigo: "#6b5b95" }
};
var appAksen = {
  // lapisan: false = tanpa lapisan gelap transparan di atas hero; bulat: false = tanpa bulatan transparan besar yang menerangkan latar.
  // warna dasar hero (latar ilustrasi) mengikuti tema (appBeranda.tema.palet), sama dengan sidebar dan .lp-cta: --pColor ke --pDarkColor.
  // warna aksen mengikuti palet aktif (appBeranda.tema.palet): isinya dipilih dari appAksenPalet di bawah dan dipasang setelah appBeranda didefinisikan.
  ilustrasi: { benda: "aksen", latar: ["var(--pColor)", "var(--pDarkColor)"], lapisan: false, bulat: false, kilau: true },
  // latar dari gen.js: pada = "body" atau selector; gen = "b-xxx" (prop) atau "slug/varian/mode" (scene); gen berupa daftar = bergilir per elemen
  // manual lengkap: README-latar.md
  latar: [
    // body: donut chart besar berputar pelan di kanan atas, dan satu kecil di kanan bawah
    { pada: "body", gen: "b-don", ukuran: 380, posisi: { kanan: -120, atas: -120 }, opasitas: 0.14, putar: 160 },
    { pada: "body", gen: "b-don", ukuran: 120, posisi: { kanan: "6%", bawah: "8%" }, opasitas: 0.14 },
    // hero: cincin donut chart di sudut kanan atas dan grafik bar di kanan bawah (depan: tampil di atas slide)
    { pada: ".lp-slider", gen: "b-don", ukuran: 230, posisi: { kanan: -70, atas: -70 }, opasitas: 0.4, depan: true },
    // { pada: ".lp-slider", gen: "b-gra", ukuran: 200, posisi: { kanan: 60, bawah: 0 }, opasitas: 0.5, depan: true },
    // kartu angka: bentuk bergilir per kartu
    { pada: ".card.aksen", gen: ["b-gra", "b-don", "b-pie"], ukuran: 40, posisi: { kanan: 14, bawah: 8 }, opasitas: 0.55 }
  ]
};
var profilPublik = {
  "slug": "slug", "status": "profil", "terbuka": "Publik", "tertutup": "Privat", "bio": "bio", "tampil": ["bio"], "peserta": "id",
  "pesan": "terima_pesan",
  "kontak": [
    {"k": "email_publik", "label": "Email kontak", "jenis": "email", "contoh": "nama@domain.com"},
    {"k": "telepon", "label": "Telepon / WhatsApp", "jenis": "telepon", "contoh": "0812 3456 7890"},
    {"k": "website", "label": "Website", "jenis": "url", "contoh": "https://situsanda.com"},
    {"k": "instagram", "label": "Instagram", "jenis": "sosial", "basis": "https://instagram.com/", "contoh": "username atau tautan"},
    {"k": "facebook", "label": "Facebook", "jenis": "sosial", "basis": "https://facebook.com/", "contoh": "username atau tautan"},
    {"k": "x", "label": "X (Twitter)", "jenis": "sosial", "basis": "https://x.com/", "contoh": "username atau tautan"},
    {"k": "linkedin", "label": "LinkedIn", "jenis": "sosial", "basis": "https://linkedin.com/in/", "contoh": "username atau tautan"},
    {"k": "youtube", "label": "YouTube", "jenis": "sosial", "basis": "https://youtube.com/@", "contoh": "nama kanal atau tautan"},
    {"k": "tiktok", "label": "TikTok", "jenis": "sosial", "basis": "https://tiktok.com/@", "contoh": "username atau tautan"},
    {"k": "github", "label": "GitHub", "jenis": "sosial", "basis": "https://github.com/", "contoh": "username atau tautan"}
  ],
  "rincian": {}
};

// SSO: slug terdaftar -> aplikasi. Alamat login: ?auth/login/<slug>. app = kode di tabel aplikasi.
var appSso = {
  "klien": {
    "akademi": {"app": "LMS", "url": "https://akademi.donat.id/"},
    "niaga": {"app": "NIAGA", "url": "https://niaga.donat.id/"}
  },
  "tunggu": 600000,
  "umur": 60000
};

var appModul = {
  "m_portal": {"tb": "aplikasi", "judul": "Portal Aplikasi", "sub": "Buka aplikasi lembaga", "cols": ["nama", "kategori", "url", "uraian"],
    "kartu": {"berkas": "url", "teks": "uraian", "kelompok": "kategori", "kelola": [], "portal": true}},
  "m_aplikasi": {"tb": "aplikasi", "judul": "Aplikasi", "sub": "Daftar aplikasi yang terhubung", "cols": ["kode", "nama", "kategori", "pengguna_id", "#n_akses", "status"]},
  "m_akses": {"tb": "akses", "judul": "Hak Akses", "sub": "Siapa boleh membuka aplikasi apa", "cols": ["pengguna_id", "aplikasi_id", "tgl", "sampai", "status"], "alur": ["Diajukan", "Aktif"]},
  "m_log": {"tb": "log", "judul": "Riwayat Masuk", "sub": "Contoh catatan masuk aplikasi", "cols": ["tgl", "jam", "pengguna_id", "aplikasi_id", "hasil"]},
  "m_pengguna": {"tb": "pengguna", "judul": "Pengguna", "sub": "Akun dan peran", "cols": ["nama", "email", "peran"]},
  "m_delegasi": {"tb": "delegasi", "judul": "Delegasi", "sub": "Tugas admin yang diberikan ke operator sampai tanggal tertentu", "cols": ["pengguna_id", "izin", "sampai"]}
};

var appHitung = {
  "n_akses": {"tb": "aplikasi", "t": "Akses", "fmt": "angka", "n": "akses"}
};

var appCetak = {};

var appLaporan = {
  "bulanan": {"judul": "Masuk per Bulan", "sub": "Chip memilih hasil", "tb": "log", "per": "tgl", "pJudul": "Bulan", "kolom": [["Jumlah"]], "chip": "hasil"},
  "rekap": {"judul": "Masuk per Aplikasi", "sub": "Jumlah masuk per aplikasi", "tb": "log", "per": "aplikasi_id", "kolom": [["Jumlah"]], "chip": "hasil"}
};

var appBeranda = {
  "istilah": "Pengajuan", "tunggu": "Diajukan", "tungguTeks": "menunggu persetujuan",
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "perpustakaan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [],
  "kpi": [{"nama": "Aplikasi", "icon": "database", "tb": "aplikasi"}],
  "kpi2": [],
  "bar": {"judul": "Akses per Aplikasi", "tb": "aplikasi", "per": "nama", "jumlah": "#n_akses", "bagi": 1, "satuan": "akses"},
  "terbaru": {"tb": "akses", "tgl": "tgl", "kolom": ["tgl", "pengguna_id", "aplikasi_id", "status"]},
  "alur": {"judul": "Satu akun untuk semua aplikasi", "teks": "Masuk sekali, lalu buka aplikasi dari portal.",
    "langkah": [["Masuk", "Gunakan akun lembaga."], ["Minta", "Kirim permintaan akses lewat Pesan."], ["Disetujui", "Admin mencatat dan mengaktifkan akses."], ["Buka", "Pilih aplikasi di portal."]]},
  "peran": {
    "tamu": {"slides": [{"kelas": "v0", "gen": "perpustakaan/1/scene", "art": "check", "judul": "Satu akun, semua aplikasi", "teks": "Masuk ke portal untuk membuka layanan lembaga.", "tombol": []}],
      "kpi": [{"nama": "Aplikasi Aktif", "icon": "database", "tb": "aplikasi", "saring": {"status": "Aktif"}}]},
    "pengguna": {"slides": [{"kelas": "v1", "gen": "perpustakaan/4/scene", "art": "edu", "judul": "Aplikasi Anda", "teks": "Buka portal atau periksa status akses.", "tombol": [["Portal", "m_portal-m_portal"], ["Akses saya", "m_akses-m_akses"]]}],
      "kpi": [{"nama": "Akses Aktif", "icon": "check", "tb": "akses", "saring": {"status": "Aktif"}}, {"nama": "Diajukan", "icon": "process", "tb": "akses", "saring": {"status": "Diajukan"}}, {"nama": "Riwayat Masuk", "icon": "struk", "tb": "log"}]},
    "operator": {"slides": [{"kelas": "v2", "gen": "perpustakaan/6/scene", "art": "laporan", "judul": "Ruang operator", "teks": "Pantau akses dan riwayat masuk.", "tombol": [["Hak Akses", "m_akses-m_akses"], ["Riwayat", "m_log-m_log"]]}],
      "kpi": [{"nama": "Aplikasi", "icon": "database", "tb": "aplikasi"}, {"nama": "Akses", "icon": "person", "tb": "akses"}, {"nama": "Riwayat Masuk", "icon": "struk", "tb": "log"}]},
    "admin": {"slides": [{"kelas": "v0", "gen": "perpustakaan/7/scene", "art": "laporan", "judul": "Pusat kendali SSO", "teks": "Kelola pengguna, aplikasi, hak akses, dan delegasi.", "tombol": [["Dashboard", "dashboard"], ["Aplikasi", "m_aplikasi-m_aplikasi"]]}],
      "kpi": [{"nama": "Pengguna", "icon": "person", "tb": "pengguna"}, {"nama": "Aplikasi", "icon": "database", "tb": "aplikasi"}, {"nama": "Akses Aktif", "icon": "check", "tb": "akses", "saring": {"status": "Aktif"}}, {"nama": "Riwayat Masuk", "icon": "struk", "tb": "log"}]}
  }
};

// pilih warna aksen sesuai palet aktif; palet tidak dikenal = aksen asli
appAksen.warna = appAksenPalet[appBeranda.tema.palet] || {};

var menuData = {
  "rute": {"beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "akun": "lms/akun/1", "m_portal-m_portal": "m_portal/m_portal/1", "m_aplikasi-m_aplikasi": "m_aplikasi/m_aplikasi/1", "m_akses-m_akses": "m_akses/m_akses/1", "m_log-m_log": "m_log/m_log/1", "m_pengguna-m_pengguna": "m_pengguna/m_pengguna/1", "m_delegasi-m_delegasi": "m_delegasi/m_delegasi/1", "pesan": "pesan/kotak/masuk", "lap-bulanan": "lap/bulanan/semua", "lap-rekap": "lap/rekap/semua"},
  "nav": [
    {"id": 1, "parent_id": 0, "slot": 1, "nama": "Beranda", "singkat": "Beranda", "deskripsi": "", "ikon": "house", "url": "beranda"},
    {"id": 2, "parent_id": 0, "slot": 2, "nama": "Dashboard", "singkat": "Dashboard", "deskripsi": "", "ikon": "menu", "url": "dashboard"},
    {"id": 3, "parent_id": 0, "slot": 3, "nama": "Portal", "singkat": "Portal", "deskripsi": "", "ikon": "database", "url": ""},
    {"id": 31, "parent_id": 3, "nama": "Aplikasi Saya", "singkat": "Aplikasi Saya", "deskripsi": "", "ikon": "", "url": "m_portal-m_portal"},
    {"id": 32, "parent_id": 3, "nama": "Hak Akses", "singkat": "Hak Akses", "deskripsi": "", "ikon": "", "url": "m_akses-m_akses"},
    {"id": 33, "parent_id": 3, "nama": "Riwayat Masuk", "singkat": "Riwayat Masuk", "deskripsi": "", "ikon": "", "url": "m_log-m_log"},
    {"id": 4, "parent_id": 0, "slot": 4, "nama": "Kelola", "singkat": "Kelola", "deskripsi": "", "ikon": "database", "url": ""},
    {"id": 41, "parent_id": 4, "nama": "Pengguna", "singkat": "Pengguna", "deskripsi": "", "ikon": "", "url": "m_pengguna-m_pengguna"},
    {"id": 42, "parent_id": 4, "nama": "Aplikasi", "singkat": "Aplikasi", "deskripsi": "", "ikon": "", "url": "m_aplikasi-m_aplikasi"},
    {"id": 43, "parent_id": 4, "nama": "Delegasi", "singkat": "Delegasi", "deskripsi": "", "ikon": "", "url": "m_delegasi-m_delegasi"},
    {"id": 44, "parent_id": 4, "nama": "Sandi Akun", "singkat": "Sandi Akun", "deskripsi": "", "ikon": "", "url": "akun"},
    {"id": 45, "parent_id": 4, "nama": "Laporan per Bulan", "singkat": "Laporan per Bulan", "deskripsi": "", "ikon": "", "url": "lap-bulanan"},
    {"id": 46, "parent_id": 4, "nama": "Laporan per Aplikasi", "singkat": "Laporan per Aplikasi", "deskripsi": "", "ikon": "", "url": "lap-rekap"},
    {"id": 7, "parent_id": 0, "slot": 4, "nama": "Pesan", "singkat": "Pesan", "deskripsi": "", "ikon": "envelope", "url": "pesan"},
    {"id": 6, "parent_id": 0, "slot": 5, "nama": "Profil", "singkat": "Profil", "deskripsi": "", "ikon": "person", "url": "profil"}
  ]
};
