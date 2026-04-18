import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">VYBE</Link>
        <div className="nav-links">
          <NavLink to="/" className={({isActive}: {isActive: boolean}) => isActive ? "active" : ""}>Home</NavLink>
          <NavLink to="/feed" className={({isActive}: {isActive: boolean}) => isActive ? "active" : ""}>Feed</NavLink>
          <NavLink to="/profile" className={({isActive}: {isActive: boolean}) => isActive ? "active" : ""}>Profile</NavLink>
          <NavLink to="/about" className={({isActive}: {isActive: boolean}) => isActive ? "active" : ""}>About</NavLink>
        </div>
      </div>
    </nav>
  );
}