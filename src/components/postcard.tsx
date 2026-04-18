import { useState } from 'react';
import type { Post } from '.././types';

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
  onToggleLike: (id: string) => void;
}

export default function PostCard({ post, onDelete, onToggleLike }: PostCardProps) {
  const [animating, setAnimating] = useState(false);

  const formatTime = (timestamp: number) => {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hrs ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  const handleLike = () => {
    setAnimating(true);
    onToggleLike(post.id);
    setTimeout(() => setAnimating(false), 300);
  };

  return (
    <div className="card hover-lift fade-in" style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)' }}></div>
          <div>
            <h4 style={{ fontSize: '0.9rem' }}>Anonymous User</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{formatTime(post.timestamp)}</span>
          </div>
        </div>
        <button 
          onClick={() => onDelete(post.id)}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          title="Delete post"
        >
          🗑️
        </button>
      </div>
      
      <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>{post.content}</p>
      
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
        <button 
          onClick={handleLike}
          className={`btn ${animating ? 'pop-anim' : ''}`}
          style={{ 
            background: post.isLiked ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
            color: post.isLiked ? '#EF4444' : 'var(--text-muted)',
            border: '1px solid',
            borderColor: post.isLiked ? '#EF4444' : 'var(--border-color)',
            display: 'flex', gap: '0.5rem', alignItems: 'center'
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>{post.isLiked ? '❤️' : '🤍'}</span> 
          {post.likes} {post.likes === 1 ? 'Like' : 'Likes'}
        </button>
      </div>
    </div>
  );
}