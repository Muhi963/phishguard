import { Shield, User, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    setUserEmail(localStorage.getItem('userEmail'));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    setUserEmail(null);
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Shield className="brand-icon" size={28} />
          <span className="brand-name">PhishGuard</span>
        </Link>
        
        <div className="navbar-links">
          {userEmail ? (
            <div className="user-profile">
              <div className="user-email">
                <User size={16} />
                <span>{userEmail}</span>
              </div>
              <button onClick={handleLogout} className="btn-logout">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            location.pathname !== '/login' && location.pathname !== '/dashboard' && (
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Link to="/pricing" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Pricing</Link>
                <Link to="/login" className="btn-primary">
                  Login
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
