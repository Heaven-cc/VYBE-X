import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }} className="fade-in">
      <h1 style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '2px' }}>VYBE</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
        Share your vibe with the world. A premium space for premium thoughts.
      </p>
      <Link to="/feed" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
        Enter App →
      </Link>
    </div>
  );
}