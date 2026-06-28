import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/symptoms', label: 'Symptom Checker' },
  { to: '/specialists', label: 'Specialists' },
  { to: '/hospitals', label: 'Hospitals' },
  { to: '/therapy-guide', label: 'Therapy Guide' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header
      style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0.85rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          to="/"
          className="font-display text-primary"
          style={{ fontSize: '1.4rem', textDecoration: 'none' }}
        >
          MedExpert
        </Link>

        <nav
          style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}
          className="hidden md:flex"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                textDecoration: 'none',
                fontSize: '0.9rem',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
              <Link to="/chat" className="btn btn-ghost">Chat</Link>
              {isAdmin && <Link to="/admin" className="btn btn-ghost">Admin</Link>}
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                {user?.name}
              </span>
              <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden btn btn-ghost"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="md:hidden"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            padding: '0 1.5rem 1rem',
          }}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              style={{ color: 'var(--color-text-muted)', textDecoration: 'none', padding: '0.4rem 0' }}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
