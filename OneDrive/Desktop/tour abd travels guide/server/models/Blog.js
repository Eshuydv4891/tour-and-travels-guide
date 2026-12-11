const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    image: { type: String, required: true },
    author: { type: String, default: 'Travel Expert' },
    category: { type: String, default: 'Tips & Guides' },
    readTime: { type: String, default: '5 min read' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
