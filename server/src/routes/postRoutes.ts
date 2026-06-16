import express from 'express';
import { createPost, getPosts, getPostBySlug, updatePost, deletePost } from '../controllers/postController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getPosts)
  .post(protect, createPost);

router.route('/:slug')
  .get(getPostBySlug);

router.route('/:id')
  .put(protect, updatePost)
  .delete(protect, deletePost);

export default router;
