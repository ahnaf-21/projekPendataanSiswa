module.exports = {
    isLogin: (req, res, next) => {
        if (req.session.user) {
            return next();
        }
        res.redirect('/login');
    },
    isSiswa: (req, res, next) => {
        if (req.session.user && req.session.user.role === 'siswa') {
            return next();
        }
        res.redirect('/login');
    },
    isPetugas: (req, res, next) => {
        if (req.session.user && req.session.user.role === 'petugas') {
            return next();
        }
        res.redirect('/login');
    }
};