const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const path = require('path');

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 🔥 THIS LINE FIXES YOUR ERROR
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(require('path').join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/', require('./routes/viewRoutes'));

module.exports = app;