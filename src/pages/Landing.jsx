import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Lock } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page fade-in">
      <section className="hero">
        <div className="hero-content">
          <div className="badge">Trusted Analysis &bull; Instant Results</div>
          <h1 className="hero-title" style={{ lineHeight: '1.15' }}>
            This link could steal your data in <span className="highlight">seconds.</span>
          </h1>
          <p className="hero-subtitle">
            Scan any URL instantly and detect phishing threats before it's too late.
          </p>
          <div className="hero-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
            <Link to="/dashboard" className="btn-large btn-primary pulsate" style={{ padding: '1.2rem 3.5rem', fontSize: '1.15rem', fontWeight: '700' }}>
              Scan Your Link Now
            </Link>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>No signup required for first scan.</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="live-dot"></span> 2,184 links scanned in the last 24 hours
              </span>
            </div>
            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Phishing attacks are increasing every day. Stay protected.
            </p>
          </div>
        </div>
        
        <div className="hero-graphics">
          <div className="mockup-card glass-panel floating">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="mockup-body">
              <div className="mockup-url">https://secure-login-update.com/auth</div>
              <div className="mockup-result danger">
                <ShieldCheck size={24} />
                <span>Dangerous - Phishing Detected</span>
              </div>
            </div>
          </div>

          <div className="trust-preview slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="trust-stats">
              <span>✓ Used by students, freelancers & businesses</span>
              <span>✓ Instant detection in milliseconds</span>
            </div>
            <div className="recent-scans">
              <div className="scan-item"><span className="dot red"></span> login-secure-update.com</div>
              <div className="scan-item"><span className="dot yellow"></span> verify-account-alert.net</div>
              <div className="scan-item"><span className="dot green"></span> google.com</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Protect Your Digital Life</h2>
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon"><ShieldCheck size={32} /></div>
            <h3>Detect Phishing Links</h3>
            <p>Our advanced heuristic engine instantly flags deceptive URLs designed to steal your credentials.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Zap size={32} /></div>
            <h3>Identify Suspicious Domains</h3>
            <p>We check for dangerous top-level domains, IP-based URLs, and known scam keywords in real-time.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Lock size={32} /></div>
            <h3>Stay Safe Online</h3>
            <p>Protect your identity, bank accounts, and personal data from cybercriminals with one simple click.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
