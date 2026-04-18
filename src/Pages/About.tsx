export default function About() {
  return (
    <div className="fade-in">
      <h2 className="title">BY HEAVEN</h2>
      <div className="card">
        <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
          VYBE is a modern, premium social media platform designed to let you share your thoughts seamlessly. 
          Built with a focus on clean UI, smooth animations, and a distraction-free environment.
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
          Version 1.0.0 <br/>
          Built with React, TypeScript, and pure CSS. LocalStorage is used to maintain your data state purely on the client side.
        </p>
      </div>
    </div>
  );
}