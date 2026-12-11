const Blog = require('../models/Blog');

// @desc Get all blogs
// @route GET /api/blogs
exports.getBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    next(error);
  }
};

// @desc Get single blog
// @route GET /api/blogs/:id
exports.getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });
    res.json(blog);
  } catch (error) {
    next(error);
  }
};

// @desc Create blog (Admin)
// @route POST /api/blogs
exports.createBlog = async (req, res, next) => {
  try {
    const blog = new Blog(req.body);
    const saved = await blog.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Delete blog (Admin)
// @route DELETE /api/blogs/:id
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json({ message: 'Blog post removed' });
  } catch (error) {
    next(error);
  }
};
