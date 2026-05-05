import { Check, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Pricing.css';

const Pricing = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState(null);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    setUserEmail(email);
    if (email) {
      setIsPro(localStorage.getItem(`isPro_${email}`) === 'true');
    }
  }, []);

  const handleUpgrade = () => {
    if (!userEmail) {
      navigate('/login');
      return;
    }
    // Simulate payment / upgrade
    localStorage.setItem(`isPro_${userEmail}`, 'true');
    setIsPro(true);
    alert('Successfully upgraded to Pro! You now have unlimited scans.');
    navigate('/dashboard');
  };

  return (
    <div className="pricing-page fade-in">
      <div className="pricing-header">
        <Shield size={48} className="brand-icon" />
        <h1>Simple, transparent pricing</h1>
        <p>Choose the plan that fits your security needs. Upgrade anytime.</p>
      </div>

      <div className="pricing-cards">
        {/* Free Plan */}
        <div className="pricing-card glass-panel">
          <div className="card-header">
            <h3>Basic</h3>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">0</span>
              <span className="period">/mo</span>
            </div>
            <p>Perfect for testing and personal use.</p>
          </div>
          <ul className="features-list">
            <li><Check size={18} className="text-safe" /> 5 URL scans per account</li>
            <li><Check size={18} className="text-safe" /> Basic heuristic analysis</li>
            <li><Check size={18} className="text-safe" /> Standard dashboard access</li>
            <li className="disabled"><Check size={18} /> Unlimited daily scans</li>
            <li className="disabled"><Check size={18} /> API Access</li>
          </ul>
          <button 
            className="btn-secondary" 
            onClick={() => navigate('/dashboard')}
          >
            Current Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div className="pricing-card premium-result-card pro-card">
          <div className="premium-glow-bg status-safe"></div>
          <div className="premium-content">
            <div className="card-header">
              <div className="pro-badge">RECOMMENDED</div>
              <h3>Pro</h3>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">5</span>
                <span className="period">/mo</span>
              </div>
              <p>For power users and professionals.</p>
            </div>
            <ul className="features-list">
              <li><Check size={18} className="text-safe" /> Unlimited URL scans</li>
              <li><Check size={18} className="text-safe" /> Advanced threat intelligence</li>
              <li><Check size={18} className="text-safe" /> Priority email support</li>
              <li><Check size={18} className="text-safe" /> Detailed risk explanations</li>
              <li><Check size={18} className="text-safe" /> API Access</li>
            </ul>
            <button 
              className="btn-primary" 
              onClick={handleUpgrade}
              disabled={isPro}
            >
              {isPro ? 'You are PRO' : 'Upgrade to Pro'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
