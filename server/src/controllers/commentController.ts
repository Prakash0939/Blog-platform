import { Request, Response } from 'express';
import Comment from '../models/Comment';
import Post from '../models/Post';
import { AuthRequest } from '../middlewares/authMiddleware';

// @desc    Add a comment to a post
// @route   POST /api/comments/:postId
// @access  Private
export const addComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { content, parentComment } = req.body;
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ message: 'Post not found' });
      return;
    }

    const comment = new Comment({
      content,
      post: postId,
      author: req.user?._id,
      parentComment: parentComment || null,
    });

    const createdComment = await comment.save();
    
    // Populate author before returning
    await createdComment.populate('author', 'name avatar');

    res.status(201).json(createdComment);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get comments for a post
// @route   GET /api/comments/:postId
// @access  Public
export const getPostComments = async (req: Request, res: Response): Promise<void> => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });
    
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
export const deleteComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (comment) {
      if (comment.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
        res.status(401).json({ message: 'User not authorized to delete this comment' });
        return;
      }

      await comment.deleteOne();
      
      // Also delete all child comments if this was a parent comment
      await Comment.deleteMany({ parentComment: req.params.id });

      res.json({ message: 'Comment removed' });
    } else {
      res.status(404).json({ message: 'Comment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
