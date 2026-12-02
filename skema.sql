-- Skema Database: Aplikasi Pendataan Kondisi dan Dukungan Siswa (Ruang Peduli Siswa)
-- Dibuat berdasarkan spesifikasi Laporan Uji Asesmen XI RPL C - Fabian Ahnaff Albar

CREATE DATABASE IF NOT EXISTS db_pendataan_siswa;
USE db_pendataan_siswa;

-- 1. Tabel users (Manajemen akun dan role pengguna)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('siswa', 'petugas') NOT NULL,
    kelas VARCHAR(20) NULL
);

-- 2. Tabel pengajuan (Data kondisi siswa, status, dan catatan tindak lanjut - Relasi 1:1 dengan users)
CREATE TABLE IF NOT EXISTS pengajuan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    alamat VARCHAR(255) NOT NULL,
    status_tinggal VARCHAR(50) NOT NULL,
    kondisi_hunian VARCHAR(50) NOT NULL,
    kondisi_keluarga VARCHAR(50) NOT NULL,
    kendala TEXT NOT NULL,
    foto VARCHAR(255) NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'diajukan',
    pesan_siswa TEXT NULL,
    catatan_internal TEXT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Tabel audit_log (Pencatatan riwayat aktivitas pengguna - Relasi 1:N dengan users)
CREATE TABLE IF NOT EXISTS audit_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    aksi VARCHAR(50) NOT NULL,
    pengajuan_id INT NULL,
    waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
