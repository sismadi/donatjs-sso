// sso.data.js - skema dan data contoh DonatJS SSO (helper _T ada di dataset.js kit).
// Mode dataset: tanpa server. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-25c";

var dataset = {
  pengguna: _T("nama|email|peran:option:pengguna,operator,admin|slug|bio:textarea|profil:option:Privat,Publik|email_publik|telepon|website|instagram|facebook|x|linkedin|youtube|tiktok|github|terima_pesan:option:Ya,Tidak", [
    ["Admin Utama", "admin@contoh.id", "admin", "admin-utama", "Pengelola SSO.", "Privat", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Toni Operator", "operator@contoh.id", "operator", "toni-operator", "Operator layanan TI.", "Publik", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Budi Santoso", "mahasiswa@contoh.id", "pengguna", "budi-santoso", "Mahasiswa informatika.", "Publik", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Sari Dewi", "sari@contoh.id", "pengguna", "sari-dewi", "Staf keuangan.", "Privat", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Rina Wijaya", "dosen@contoh.id", "pengguna", "rina-wijaya", "Dosen pemrograman web.", "Publik", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Petugas Toko", "petugas@contoh.id", "pengguna", "petugas-toko", "Petugas toko.", "Privat", "", "", "", "", "", "", "", "", "", "", "Ya"],
    ["Toko Makmur", "pelanggan@contoh.id", "pengguna", "toko-makmur", "Pelanggan.", "Privat", "", "", "", "", "", "", "", "", "", "", "Ya"]]),

  // id aplikasi mengikuti urutan baris (1, 2, 3, ...)
  aplikasi: _T("kode|nama|kategori:option:Akademik,Kantor,Layanan|url|uraian:textarea|pengguna_id:ref:pengguna|status:option:Aktif,Nonaktif", [
    ["LMS", "DonatJS Learn", "Akademik", "https://akademi.donat.id", "Kursus, ujian, dan sertifikat.", 2, "Aktif"],
    ["HRD", "Kepegawaian", "Kantor", "https://hrd.example.com", "Data pegawai, cuti, dan presensi.", 2, "Aktif"],
    ["KEU", "Keuangan", "Kantor", "https://keuangan.example.com", "Anggaran dan pengajuan dana.", 2, "Aktif"],
    ["HELP", "Helpdesk", "Layanan", "https://helpdesk.example.com", "Tiket bantuan teknis.", 2, "Nonaktif"],
    ["NIAGA", "Niaga", "Kantor", "https://niaga.donat.id", "Penjualan, distribusi, dan akuntansi.", 2, "Aktif"]]),

  akses: _T("pengguna_id:ref:pengguna|aplikasi_id:ref:aplikasi|tgl:date|sampai:date|status:option:Diajukan,Aktif,Dicabut", [
    [3, 1, "2026-10-01", "2027-09-30", "Aktif"],
    [3, 2, "2026-10-01", "2027-09-30", "Aktif"],
    [3, 3, "2026-12-20", "", "Diajukan"],
    [4, 2, "2026-11-02", "2027-11-01", "Aktif"],
    [4, 3, "2026-11-02", "2027-11-01", "Aktif"],
    [5, 1, "2026-10-01", "2027-09-30", "Aktif"],
    [6, 5, "2026-10-01", "2027-09-30", "Aktif"],
    [7, 5, "2026-10-01", "2027-09-30", "Aktif"],
    [3, 5, "2026-10-01", "2027-09-30", "Aktif"]]),

  // contoh riwayat; tidak terisi otomatis
  log: _T("pengguna_id:ref:pengguna|aplikasi_id:ref:aplikasi|tgl:date|jam|hasil:option:Berhasil,Ditolak", [
    [3, 1, "2026-11-12", "08:05", "Berhasil"],
    [4, 3, "2026-11-30", "09:40", "Berhasil"],
    [3, 2, "2026-12-01", "07:58", "Berhasil"],
    [3, 3, "2026-12-20", "13:22", "Ditolak"],
    [4, 2, "2026-12-23", "08:11", "Berhasil"]]),

  pesan: _T("pengirim_id:ref:pengguna|penerima_id:ref:pengguna|nama|isi:textarea|tgl:date|jam|status:option:Belum dibaca,Dibaca", [
    [2, 3, "Pengajuan akses diterima", "Pengajuan akses Keuangan sedang kami periksa.", "2026-12-21", "09:00", "Belum dibaca"]]),

  delegasi: _T("pengguna_id:ref:pengguna|izin:option:Pengguna,Aplikasi,Akses|sampai:date", [
  ])
};
