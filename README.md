📚 Sistem Pendataan Siswa

Aplikasi web sederhana untuk mengelola dan mendata informasi siswa secara terstruktur. Proyek ini dibangun menggunakan Node.js, Express.js, EJS sebagai template engine, dan MySQL sebagai basis data.

✨ Fitur Utama

Autentikasi Pengguna: Sistem login yang aman menggunakan express-session dan enkripsi password dengan bcrypt.

Manajemen Data Siswa (CRUD): Tambah, lihat, perbarui, dan hapus data siswa dengan mudah.

Konfigurasi Aman: Menggunakan variabel lingkungan (.env) untuk menjaga kerahasiaan kredensial basis data dan session.

Antarmuka Dinamis: Tampilan halaman dirender secara dinamis menggunakan EJS dan aset statis pada folder Public.

🛠️ Teknologi yang Digunakan

Backend: Node.js, Express.js

Frontend / Templating: EJS (Embedded JavaScript)

Database: MySQL (mysql2)

Keamanan & Konfigurasi: bcrypt, express-session, dotenv

📂 Struktur Proyek

projekPendataanSiswa/
├── dbConfig/
│   └── dbConfig.js      # Konfigurasi koneksi pool MySQL
├── Public/              # File statis (CSS, JS client-side, gambar)
├── Route/
│   └── route.js         # Definisi rute dan logika endpoint aplikasi
├── Views/               # Template tampilan halaman (.ejs)
├── .env                 # Variabel lingkungan (tidak di-push ke GitHub)
├── .gitignore           # Daftar file/folder yang diabaikan Git
├── app.js               # Entry point utama server Express
└── package.json         # Daftar dependensi dan skrip proyek


🚀 Cara Instalasi dan Menjalankan Proyek

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di komputer lokal kamu:

1. Clone Repositori

git clone https://github.com/ahnaf-21/projekPendataanSiswa.git
cd projekPendataanSiswa


2. Instal Dependensi

Pastikan sudah menginstal Node.js, lalu jalankan perintah berikut:

npm install


3. Konfigurasi Database MySQL

Nyalakan server MySQL lokal kamu (misalnya melalui XAMPP, Laragon, atau MySQL Service).

Buat database baru dengan nama pendataan_siswa.

Impor file struktur tabel (.sql) jika tersedia, atau buat tabel yang dibutuhkan sesuai struktur aplikasi.

4. Atur File .env

Buat file baru bernama .env di direktori utama (root) proyek, lalu isi konfigurasi berikut:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=pendataan_siswa
SESSION_SECRET=rahasia-kondisi-siswa-2026


(Sesuaikan DB_USER dan DB_PASSWORD dengan pengaturan MySQL di komputermu).

5. Jalankan Aplikasi

node app.js


Buka browser dan akses alamat:

http://localhost:3000


🔒 Catatan Keamanan

Pastikan file .env dan folder node_modules/ sudah terdaftar di dalam file .gitignore agar tidak ikut terunggah ke repositori publik.

Hapus baris kode hashing sementara (bcrypt.hash(...)) di app.js jika sudah tidak digunakan untuk pengujian.

👤 Pembuat

ahnaf-21 – GitHub Profile
