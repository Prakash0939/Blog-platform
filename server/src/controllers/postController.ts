import { Request, Response } from 'express';
import Post from '../models/Post';
import { AuthRequest } from '../middlewares/authMiddleware';

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, slug, content, featuredImage, categories, tags, status } = req.body;

    const postExists = await Post.findOne({ slug });
    if (postExists) {
      res.status(400).json({ message: 'Post with this slug already exists' });
      return;
    }

    const post = new Post({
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
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const status = (req.query.status as 'draft' | 'published') || 'published'; // Default to published for public view
    const keyword = req.query.keyword
      ? {
          title: {
            $regex: req.query.keyword as string,
            $options: 'i',
          },
        }
      : {};

    const count = await Post.countDocuments({ ...keyword, status });
    const posts = await Post.find({ ...keyword, status })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ posts, page, pages: Math.ceil(count / pageSize) });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get post by slug
// @route   GET /api/posts/:slug
// @access  Public
export const getPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'name avatar bio socialLinks');

    if (post) {
      // Increment view count
      post.viewCount += 1;
      await post.save();
      
      res.json(post);
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
export const updatePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, slug, content, featuredImage, categories, tags, status } = req.body;
    const post = await Post.findById(req.params.id);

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
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id);

    if (post) {
      if (post.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
        res.status(401).json({ message: 'User not authorized to delete this post' });
        return;
      }

      await post.deleteOne();
      res.json({ message: 'Post removed' });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
