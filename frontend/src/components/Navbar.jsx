import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Navbar() {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          Homecare Services Platform
        </Link>
        <nav>
          <Link to="/">Services</Link>
          {user && <Link to="/profile">Profile</Link>}
          {profile?.role === 'customer' && <Link to="/dashboard/customer">Dashboard</Link>}
          {profile?.role === 'provider' && <Link to="/dashboard/provider">Dashboard</Link>}
          {profile?.role === 'admin' && <Link to="/dashboard/admin">Admin</Link>}
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <button onClick={onLogout} type="button">
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
