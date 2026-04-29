const jwt = require('jsonwebtoken');

const JWT_SECRET = "secret123";

module.exports = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) return res.redirect('/');

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.redirect('/');
    }
};