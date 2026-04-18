import { useState } from 'react';

interface PostFormProps {
  onAddPost: (content: string) => void;
}

export default function PostForm({ onAddPost }: PostFormProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAddPost(content);
      setContent('');
    }
  };

  return (
    <form className="card fade-in" style={{ marginBottom: '2rem' }} onSubmit={handleSubmit}>
      <textarea
        className="input-area"
        rows={3}
        placeholder="What's your vibe today?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="submit" className="btn btn-primary">Post Vibe</button>
      </div>
    </form>
  );
}