import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to={user?.role === 'artist' ? '/artist' : '/'} className="navbar-brand">
        <span className="brand-icon">♫</span>
        SoundWave
      </Link>

      {isAuthenticated && (
        <nav className="navbar-links">
          {user.role === 'user' && (
            <>
              <Link to="/">Music</Link>
              <Link to="/albums">Albums</Link>
            </>
          )}
          {user.role === 'artist' && <Link to="/artist">Dashboard</Link>}
        </nav>
      )}

      <div className="navbar-actions">
        {isAuthenticated ? (
          <>
            <span className="user-badge">
              {user.username}
              <span className="role-tag">{user.role}</span>
            </span>
            <button type="button" className="btn btn-ghost" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">Log in</Link>
            <Link to="/register" className="btn btn-primary">Sign up</Link>
          </>
        )}
      </div>
    </header>
  );
}
