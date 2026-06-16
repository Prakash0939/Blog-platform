"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePost = exports.updatePost = exports.getPostBySlug = exports.getPosts = exports.createPost = void 0;
const Post_1 = __importDefault(require("../models/Post"));
// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
    try {
        const { title, slug, content, featuredImage, categories, tags, status } = req.body;
        const postExists = await Post_1.default.findOne({ slug });
        if (postExists) {
            res.status(400).json({ message: 'Post with this slug already exists' });
            return;
        }
        const post = new Post_1.default({
            title,
            slug,
            content,
            featuredImage,
            author: req.user?._id,
            categories,
            tags,
            status,
            // basic read time calc: ~200 words per minute
            readTime: Math.ceil(content.split(' ').length / 200) || 1,
        });
        const createdPost = await post.save();
        res.status(201).json(createdPost);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createPost = createPost;
// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;
        const status = req.query.status || 'published'; // Default to published for public view
        const keyword = req.query.keyword
            ? {
                title: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};
        const count = await Post_1.default.countDocuments({ ...keyword, status });
        const posts = await Post_1.default.find({ ...keyword, status })
            .populate('author', 'name avatar')
            .sort({ createdAt: -1 })
            .limit(pageSize)
            .skip(pageSize * (page - 1));
        res.json({ posts, page, pages: Math.ceil(count / pageSize) });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getPosts = getPosts;
// @desc    Get post by slug
// @route   GET /api/posts/:slug
// @access  Public
const getPostBySlug = async (req, res) => {
    try {
        const post = await Post_1.default.findOne({ slug: req.params.slug }).populate('author', 'name avatar bio socialLinks');
        if (post) {
            // Increment view count
            post.viewCount += 1;
            await post.save();
            res.json(post);
        }
        else {
            res.status(404).json({ message: 'Post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getPostBySlug = getPostBySlug;
// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = async (req, res) => {
    try {
        const { title, slug, content, featuredImage, categories, tags, status } = req.body;
        const post = await Post_1.default.findById(req.params.id);
        if (post) {
            // Check if user is author or admin
            if (post.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
                res.status(401).json({ message: 'User not authorized to update this post' });
                return;
            }
            post.title = title || post.title;
            post.slug = slug || post.slug;
            post.content = content || post.content;
            post.featuredImage = featuredImage || post.featuredImage;
            post.categories = categories || post.categories;
            post.tags = tags || post.tags;
            post.status = status || post.status;
            if (content) {
                post.readTime = Math.ceil(content.split(' ').length / 200) || 1;
            }
            const updatedPost = await post.save();
            res.json(updatedPost);
        }
        else {
            res.status(404).json({ message: 'Post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updatePost = updatePost;
// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res) => {
    try {
        const post = await Post_1.default.findById(req.params.id);
        if (post) {
            if (post.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
                res.status(401).json({ message: 'User not authorized to delete this post' });
                return;
            }
            await post.deleteOne();
            res.json({ message: 'Post removed' });
        }
        else {
            res.status(404).json({ message: 'Post not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deletePost = deletePost;
