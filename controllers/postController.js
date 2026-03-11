const Post = require("../models/postModel");

// GET all posts
exports.getAllPosts = async (req, res, next) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (error) {
        next(error);
    }
};

// GET single post
exports.getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post not found" });
        res.json(post);
    } catch (error) {
        next(error);
    }
};

// CREATE post
exports.createPost = async (req, res, next) => {
    try {
        const { title, content, author } = req.body;
        const post = await Post.create({ title, content, author });
        res.status(201).json(post);
    } catch (error) {
        next(error);
    }
};

// UPDATE post
exports.updatePost = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!post) return res.status(404).json({ message: "Post not found" });
        res.json(post);
    } catch (error) {
        next(error);
    }
};

// DELETE post
exports.deletePost = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ message: "Post not found" });
        res.json({ message: "Post deleted successfully" });
    } catch (error) {
        next(error);
    }
};