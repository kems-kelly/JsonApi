import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getCommentsForPost } from '../api';

const PostCard = ({ post, user }) => {
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleComments = async () => {
    if (!showComments && comments.length === 0) {
      setLoading(true);
      try {
        const data = await getCommentsForPost(post.id);
        setComments(data);
      } catch (error) {
        console.error('Failed to load comments', error);
      } finally {
        setLoading(false);
      }
    }
    setShowComments(!showComments);
  };

  const getInitials = (name) => {
    return name
      ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
      : 'U';
  };

  return (
    <div className="post-card">
      <div className="post-user">
        {user?.name || 'Anonymous User'}
      </div>
      
      <div className="post-content">
        <h2>{post.title}</h2>
        <p>{post.body}</p>
      </div>

      <div className="post-actions">
        <button className="btn-comments" onClick={toggleComments} disabled={loading}>
          {loading ? 'Loading...' : showComments ? 'Hide Comments' : 'Comments'}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {comments.map((comment) => (
            <div key={comment.id} className="comment">
              <h4>{comment.name}</h4>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostCard;
