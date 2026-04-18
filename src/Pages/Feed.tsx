import { useState, useEffect } from 'react';
import PostForm from '../components/Postform';
import PostCard from '../components/postcard';
import type { Post } from '../types';

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('vybe_posts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vybe_posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (content: string) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      content,
      timestamp: Date.now(),
      likes: 0,
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
  };

  const deletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const toggleLike = (id: string) => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        return {
          ...p,
          isLiked: !p.isLiked,
          likes: p.isLiked ? p.likes - 1 : p.likes + 1
        };
      }
      return p;
    }));
  };

  return (
    <div className="fade-in">
      <h2 className="title">Your Feed</h2>
      <PostForm onAddPost={addPost} />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {posts.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>No vibes yet. Be the first to post!</p>
        ) : (
          posts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onDelete={deletePost} 
              onToggleLike={toggleLike} 
            />
          ))
        )}
      </div>
    </div>
  );
}