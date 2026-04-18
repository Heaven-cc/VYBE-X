import { useState, useEffect } from 'react';
import { type Post } from '../types';

export default function Profile() {
  const [postCount, setPostCount] = useState(0);
  const [likesReceived, setLikesReceived] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('vybe_posts');
    if (saved) {
      const posts: Post[] = JSON.parse(saved);
      setPostCount(posts.length);
      setLikesReceived(posts.reduce((sum, p) => sum + p.likes, 0));
    }
  }, []);

  return (
    <div className="fade-in">
      <h2 className="title">Profile</h2>
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginTop: '2rem' }}>
        <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}></div>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Anonymous User</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>@X_viber</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <div>
              <strong style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>{postCount}</strong>
              <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Posts</span>
            </div>
            <div>
              <strong style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>{likesReceived}</strong>
              <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Likes Received</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}