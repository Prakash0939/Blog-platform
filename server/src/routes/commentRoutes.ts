import express from 'express';
import { addComment, getPostComments, deleteComment } from '../controllers/commentController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/:postId')
  .post(protect, addComment)
  .get(getPostComments);

router.route('/:id')
  .delete(protect, deleteComment);

export default router;
