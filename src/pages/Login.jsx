import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // If user is already logged in, skip login page
    if (localStorage.getItem('userEmail')) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      localStorage.setItem('userEmail', email.trim());
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page fade-in">
      <div className="login-card premium-result-card">
        <div className="premium-glow-bg" style={{ background: 'var(--accent-primary)' }}></div>
        <div className="premium-content">
          <div className="login-header">
            <Shield className="brand-icon" size={48} />
            <h2>Welcome Back</h2>
            <p>Enter your email to access your secure dashboard.</p>
          </div>
          
          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary login-btn">
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
