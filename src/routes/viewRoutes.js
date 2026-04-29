const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const Post = require('../models/Post');

router.get('/', (req, res) => {
    res.render('pages/login');
});

router.get('/register', (req, res) => {
    res.render('pages/register');
});

router.get('/dashboard', authMiddleware, async (req, res) => {
    const posts = await Post.find();
    res.render('pages/dashboard', { posts });
});

router.get('/create-post', authMiddleware, (req, res) => {
    res.render('pages/createPost');
});

module.exports = router;