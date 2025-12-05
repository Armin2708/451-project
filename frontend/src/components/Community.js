import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import './Community.css';

function Community({ user, token, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'general'
  });
  const [selectedPost, setSelectedPost] = useState(null);
  const [postComments, setPostComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    loadPosts();
    loadCategories();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await axios.get('/api/community/posts');
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await axios.get('/api/community/categories');
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/community/posts', newPost, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setNewPost({ title: '', content: '', category: 'general' });
      setShowNewPost(false);
      loadPosts();
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const loadPostDetails = async (postId) => {
    try {
      const response = await axios.get(`/api/community/posts/${postId}`);
      setSelectedPost(response.data.post);
      setPostComments(response.data.comments);
    } catch (error) {
      console.error('Failed to load post details:', error);
    }
  };

  const handleVote = async (postId, voteType) => {
    try {
      await axios.post(`/api/community/posts/${postId}/vote`, { voteType }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadPosts();
      if (selectedPost && selectedPost.id === postId) {
        loadPostDetails(postId);
      }
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/community/posts/${selectedPost.id}/comments`,
        { content: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment('');
      loadPostDetails(selectedPost.id);
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container">
        <div className="community-header">
          <h1>Community</h1>
          <button onClick={() => setShowNewPost(!showNewPost)} className="btn btn-primary">
            {showNewPost ? 'Cancel' : '+ New Post'}
          </button>
        </div>

        {showNewPost && (
          <div className="card">
            <h2>Create New Post</h2>
            <form onSubmit={handleCreatePost}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  required
                  placeholder="What's on your mind?"
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Content</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  required
                  rows="5"
                  placeholder="Share your thoughts, recipes, or ask questions..."
                />
              </div>

              <button type="submit" className="btn btn-primary">Post</button>
            </form>
          </div>
        )}

        <div className="categories-filter">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        <div className="posts-grid">
          <div className="posts-list">
            <h2>Posts</h2>
            {filteredPosts.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
                No posts yet. Be the first to start a discussion!
              </p>
            ) : (
              filteredPosts.map(post => (
                <div
                  key={post.id}
                  className={`post-card ${selectedPost?.id === post.id ? 'active' : ''}`}
                  onClick={() => loadPostDetails(post.id)}
                >
                  <div className="post-votes">
                    <button onClick={(e) => { e.stopPropagation(); handleVote(post.id, 'up'); }}>
                      ▲
                    </button>
                    <div className="vote-count">{post.upvotes - post.downvotes}</div>
                    <button onClick={(e) => { e.stopPropagation(); handleVote(post.id, 'down'); }}>
                      ▼
                    </button>
                  </div>
                  <div className="post-content">
                    <div className="post-title">{post.title}</div>
                    <div className="post-meta">
                      Posted by {post.author.name} • {new Date(post.createdAt).toLocaleDateString()}
                      {' '} • {post.commentCount} comments
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {selectedPost && (
            <div className="post-details card">
              <h2>{selectedPost.title}</h2>
              <div className="post-meta" style={{ marginBottom: '16px' }}>
                Posted by {selectedPost.author.name} on {new Date(selectedPost.createdAt).toLocaleDateString()}
              </div>
              <div className="post-body">{selectedPost.content}</div>

              <div className="vote-actions">
                <button onClick={() => handleVote(selectedPost.id, 'up')} className="btn btn-secondary">
                  ▲ Upvote ({selectedPost.upvotes})
                </button>
                <button onClick={() => handleVote(selectedPost.id, 'down')} className="btn btn-secondary">
                  ▼ Downvote ({selectedPost.downvotes})
                </button>
              </div>

              <div className="comments-section">
                <h3>Comments ({postComments.length})</h3>

                <form onSubmit={handleAddComment} className="comment-form">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    rows="3"
                    required
                  />
                  <button type="submit" className="btn btn-primary">Add Comment</button>
                </form>

                <div className="comments-list">
                  {postComments.map(comment => (
                    <div key={comment.id} className="comment">
                      <div className="comment-author">{comment.author.name}</div>
                      <div className="comment-content">{comment.content}</div>
                      <div className="comment-date">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Community;
