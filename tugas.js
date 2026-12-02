require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const routes = require('./Route/route');
const db = require('./dbConfig/dbConfig');
const bcrypt = require('bcrypt');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'Public')));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

app.use('/', routes);

bcrypt.hash('siswa123', 10).then(console.log);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});