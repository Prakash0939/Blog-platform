"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteComment = exports.getPostComments = exports.addComment = void 0;
const Comment_1 = __importDefault(require("../models/Comment"));
const Post_1 = __importDefault(require("../models/Post"));
// @desc    Add a comment to a post
// @route   POST /api/comments/:postId
// @access  Private
const addComment = async (req, res) => {
    try {
        const { content, parentComment } = req.body;
        const { postId } = req.params;
        const post = await Post_1.default.findById(postId);
        if (!post) {
            res.status(404).json({ message: 'Post not found' });
            return;
        }
        const comment = new Comment_1.default({
            content,
            post: postId,
            author: req.user?._id,
            parentComment: parentComment || null,
        });
        const createdComment = await comment.save();
        // Populate author before returning
        await createdComment.populate('author', 'name avatar');
        res.status(201).json(createdComment);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.addComment = addComment;
// @desc    Get comments for a post
// @route   GET /api/comments/:postId
// @access  Public
const getPostComments = async (req, res) => {
    try {
        const comments = await Comment_1.default.find({ post: req.params.postId })
            .populate('author', 'name avatar')
            .sort({ createdAt: -1 });
        res.json(comments);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getPostComments = getPostComments;
// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment_1.default.findById(req.params.id);
        if (comment) {
            if (comment.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
                res.status(401).json({ message: 'User not authorized to delete this comment' });
                return;
            }
            await comment.deleteOne();
            // Also delete all child comments if this was a parent comment
            await Comment_1.default.deleteMany({ parentComment: req.params.id });
            res.json({ message: 'Comment removed' });
        }
        else {
            res.status(404).json({ message: 'Comment not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteComment = deleteComment;
