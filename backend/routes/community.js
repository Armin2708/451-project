const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// In-memory storage for demo
const posts = [];
const comments = [];

// Get all posts
router.get('/posts', (req, res) => {
  try {
    const sortedPosts = posts.sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    const postsWithComments = sortedPosts.map(post => ({
      ...post,
      commentCount: comments.filter(c => c.postId === post.id).length
    }));

    res.json({ posts: postsWithComments });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get posts', details: error.message });
  }
});

// Create post
router.post('/posts', authMiddleware, (req, res) => {
  try {
    const { title, content, category } = req.body;
    const userId = req.user.id;
    const userEmail = req.user.email;

    const post = {
      id: uuidv4(),
      title,
      content,
      category: category || 'general',
      author: {
        id: userId,
        email: userEmail,
        name: userEmail.split('@')[0]
      },
      upvotes: 0,
      downvotes: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    posts.push(post);

    res.status(201).json({
      message: 'Post created successfully',
      post: {
        ...post,
        commentCount: 0
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post', details: error.message });
  }
});

// Get post by ID with comments
router.get('/posts/:id', (req, res) => {
  try {
    const post = posts.find(p => p.id === req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const postComments = comments
      .filter(c => c.postId === req.params.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      post,
      comments: postComments
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get post', details: error.message });
  }
});

// Vote on post
router.post('/posts/:id/vote', authMiddleware, (req, res) => {
  try {
    const { voteType } = req.body; // 'up' or 'down'
    const post = posts.find(p => p.id === req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (voteType === 'up') {
      post.upvotes += 1;
    } else if (voteType === 'down') {
      post.downvotes += 1;
    }

    res.json({ message: 'Vote recorded', post });
  } catch (error) {
    res.status(500).json({ error: 'Failed to vote', details: error.message });
  }
});

// Add comment to post
router.post('/posts/:id/comments', authMiddleware, (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.user.id;
    const userEmail = req.user.email;

    const post = posts.find(p => p.id === req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = {
      id: uuidv4(),
      postId: req.params.id,
      content,
      author: {
        id: userId,
        email: userEmail,
        name: userEmail.split('@')[0]
      },
      createdAt: new Date()
    };

    comments.push(comment);

    res.status(201).json({
      message: 'Comment added successfully',
      comment
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add comment', details: error.message });
  }
});

// Get categories
router.get('/categories', (req, res) => {
  const categories = [
    { id: 'general', name: 'General Discussion', icon: '💬' },
    { id: 'recipes', name: 'Vegan Recipes', icon: '🥗' },
    { id: 'clean-eating', name: 'Clean Eating Tips', icon: '🌱' },
    { id: 'meal-prep', name: 'Meal Prep Ideas', icon: '🍱' },
    { id: 'success-stories', name: 'Success Stories', icon: '🎉' },
    { id: 'questions', name: 'Questions & Answers', icon: '❓' }
  ];

  res.json({ categories });
});

module.exports = router;
