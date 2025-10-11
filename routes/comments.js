const express = require('express');
const router = express.Router();
const db = require('../db');

// Get comments for a post
router.get('/post/:postId', async (req, res) => {
  try {
    const [comments] = await db.query(`
      SELECT c.*, u.username 
      FROM comments c 
      JOIN users u ON c.user_id = u.id 
      WHERE c.post_id = ? 
      ORDER BY c.created_at DESC
    `, [req.params.postId]);
    
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new comment
router.post('/', async (req, res) => {
  const { post_id, user_id, content } = req.body;
  
  if (!post_id || !user_id || !content) {
    return res.status(400).json({ error: 'Post ID, user ID, and content are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)',
      [post_id, user_id, content]
    );
    
    res.status(201).json({ 
      id: result.insertId, 
      post_id, 
      user_id, 
      content 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete comment
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM comments WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;