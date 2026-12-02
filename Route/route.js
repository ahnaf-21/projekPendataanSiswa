const express = require('express');
const router = express.Router();
const db = require('../dbConfig/dbConfig');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const { isLogin, isSiswa, isPetugas } = require('../middleware/middleware');

// Konfigurasi Penyimpanan Multer untuk Upload Foto
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'Public/images/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'foto-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

router.get('/', (req, res) => {
    res.redirect('/login');
});

router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [results] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (results.length > 0) {
            const user = results[0];
            const match = await bcrypt.compare(password, user.password);
            if (match) {
                req.session.user = user;
                if (user.role === 'siswa') {
                    return res.redirect('/siswa');
                } else {
                    return res.redirect('/petugas');
                }
            }
        }
        res.render('login', { error: 'Username atau Password salah!' });
    } catch (err) {
        console.error('Error saat login:', err);
        res.render('login', { error: 'Terjadi kesalahan pada server.' });
    }
});

router.get('/register', (req, res) => {
    res.render('register', { error: null });
});

router.post('/register', async (req, res) => {
    const { nama, kelas, username, password } = req.body;
    try {
        const [existing] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.render('register', { error: 'Username sudah digunakan!' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.query(
            'INSERT INTO users (nama, kelas, username, password, role) VALUES (?, ?, ?, ?, ?)',
            [nama, kelas, username, hashedPassword, 'siswa']
        );

        const [newUser] = await db.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
        req.session.user = newUser[0];
        return res.redirect('/siswa');

    } catch (err) {
        console.error('Error saat registrasi:', err);
        res.render('register', { error: 'Terjadi kesalahan pada server.' });
    }
});

router.get('/siswa', isSiswa, async (req, res) => {
    try {
        const siswaId = req.session.user.id;
        const [listPengajuan] = await db.query(
            `SELECT p.*, u.nama, u.kelas 
             FROM pengajuan p 
             JOIN users u ON p.siswa_id = u.id 
             WHERE p.siswa_id = ?`, 
            [siswaId]
        );
        res.render('siswa', { user: req.session.user, listPengajuan });
    } catch (err) {
        console.error('Error memuat dashboard siswa:', err);
        res.status(500).send('Server Error');
    }
});

router.post('/siswa/form', isSiswa, upload.single('foto'), async (req, res) => {
    const { alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala } = req.body;
    const siswa_id = req.session.user.id;
    const foto = req.file ? req.file.filename : null;
    
    try {
        const query = `INSERT INTO pengajuan (siswa_id, alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, foto, status, tanggal) VALUES (?, ?, ?, ?, ?, ?, ?, 'Belum Ditinjau', NOW())`;
        await db.query(query, [siswa_id, alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, foto]);
        res.redirect('/siswa');
    } catch (err) {
        console.error('Error menyimpan form siswa:', err);
        res.status(500).send('Gagal menyimpan pengajuan.');
    }
});

router.get('/petugas', isPetugas, async (req, res) => {
    try {
        const [listPengajuan] = await db.query('SELECT p.*, u.nama, u.kelas FROM pengajuan p JOIN users u ON p.siswa_id = u.id');
        const [auditLogs] = await db.query('SELECT * FROM audit_log ORDER BY waktu DESC');
        
        res.render('petugas', { user: req.session.user, listPengajuan, auditLogs });
    } catch (err) {
        console.error('Error memuat dashboard petugas:', err);
        res.status(500).send('Server Error');
    }
});

router.post('/petugas/verifikasi', isPetugas, async (req, res) => {
    const { id, status_baru } = req.body;
    const petugasNama = req.session.user.nama;
    
    try {
        await db.query(
            `UPDATE pengajuan SET status = ? WHERE id = ?`,
            [status_baru, id]
        );

        await db.query(
            `INSERT INTO audit_log (pengguna, aksi, keterangan, waktu) VALUES (?, 'ubah', ?, NOW())`,
            [petugasNama, `Mengubah status pengajuan ID ${id} menjadi ${status_baru}`]
        );

        res.redirect('/petugas');
    } catch (err) {
        console.error('Error saat verifikasi pengajuan:', err);
        res.status(500).send('Gagal menyimpan perubahan.');
    }
});

router.get('/petugas/export', isPetugas, async (req, res) => {
    try {
        const petugasNama = req.session.user.nama;
        await db.query(
            `INSERT INTO audit_log (pengguna, aksi, keterangan, waktu) VALUES (?, 'ekspor', 'Mengekspor laporan PDF', NOW())`,
            [petugasNama]
        );
        res.redirect('/petugas');
    } catch (err) {
        console.error('Error saat export laporan:', err);
        res.status(500).send('Gagal mengekspor laporan.');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;