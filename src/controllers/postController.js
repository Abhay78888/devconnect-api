const Post = require('../models/Post');

exports.createPost = async (req, res) => {
    await Post.create({
        title: req.body.title,
        content: req.body.content,
        author: req.user.id
    });

    res.redirect('/dashboard');
};

exports.getPosts = async (req, res) => {
    const posts = await Post.find().populate('author');
    res.render('pages/dashboard', { posts });
};

exports.deletePost = async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.redirect('/dashboard');
};


