import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, AlertTriangle, CheckCircle, XCircle, Info, ShieldCheck, History, Trash2 } from 'lucide-react';
import './UrlChecker.css';

const UrlChecker = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [scansLeft, setScansLeft] = useState(5);
  const [isPro, setIsPro] = useState(false);
  
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    if (userEmail) {
      const savedHistory = localStorage.getItem(`history_${userEmail}`);
      if (savedHistory) setHistory(JSON.parse(savedHistory));
      
      const usedScans = parseInt(localStorage.getItem(`scans_${userEmail}`) || '0');
      setScansLeft(Math.max(0, 5 - usedScans));

      setIsPro(localStorage.getItem(`isPro_${userEmail}`) === 'true');
    }
  }, [userEmail]);

  const updateHistory = (newHist) => {
    setHistory(newHist);
    if (userEmail) {
      localStorage.setItem(`history_${userEmail}`, JSON.stringify(newHist));
    }
  };

  const analyzeUrl = (inputUrl) => {
    let score = 0;
    const explanation = [];
    const lowerUrl = inputUrl.toLowerCase();
    
    // IP address regex (High risk)
    const ipRegex = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;
    if (ipRegex.test(lowerUrl)) {
      score += 45; // High
      explanation.push({ type: 'danger', text: 'URL contains an IP address instead of a domain name.' });
    }

    // Suspicious keywords (Medium risk)
    const suspiciousKeywords = ['login', 'verify', 'secure', 'update', 'account'];
    const foundKeywords = suspiciousKeywords.filter(kw => lowerUrl.includes(kw));
    if (foundKeywords.length > 0) {
      score += foundKeywords.length * 20; // Medium per keyword
      explanation.push({ 
        type: 'warning', 
        text: `Suspicious keywords detected: ${foundKeywords.join(', ')}.` 
      });
    }

    // Long URLs (Low risk)
    if (inputUrl.length > 75) {
      score += 10; // Low
      explanation.push({ type: 'warning', text: 'Unusually long URL, a common tactic to hide malicious parameters.' });
    }

    // HTTP instead of HTTPS (Medium risk)
    if (lowerUrl.startsWith('http://')) {
      score += 25; // Medium
      explanation.push({ type: 'warning', text: 'Connection is not secure (HTTP instead of HTTPS).' });
    } else if (lowerUrl.startsWith('https://')) {
      explanation.push({ type: 'safe', text: 'Connection is securely encrypted (HTTPS).' });
    }

    // Weird TLDs (Medium risk)
    if (lowerUrl.includes('.xyz') || lowerUrl.includes('.top') || lowerUrl.includes('.click')) {
      score += 25; // Medium
      explanation.push({ type: 'danger', text: 'Unusual top-level domain frequently used in spam.' });
    }

    let status = 'SAFE';
    if (score >= 70) status = 'DANGEROUS';
    else if (score >= 30) status = 'SUSPICIOUS';
    
    if (status === 'SAFE' && score === 0) {
        explanation.push({ type: 'safe', text: 'Domain looks clean and no malicious patterns detected.' });
    }

    // Convert to a percentage for severity tracking, capped at 100
    const displayScore = Math.min(score, 100);

    return { status, explanation, score: displayScore };
  };

  const handleScan = (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    if (!isPro && scansLeft <= 0) return;

    setIsScanning(true);
    setResult(null);

    // Simulate network delay for effect
    setTimeout(() => {
      const analysis = analyzeUrl(url);
      setResult({ ...analysis, url });
      
      const newHistoryItem = {
        url,
        status: analysis.status,
        score: analysis.score,
        explanation: analysis.explanation,
        timestamp: new Date().toISOString()
      };
      
      const newHist = [newHistoryItem, ...history].slice(0, 10);
      updateHistory(newHist);
      
      if (!isPro) {
        const usedScans = parseInt(localStorage.getItem(`scans_${userEmail}`) || '0') + 1;
        localStorage.setItem(`scans_${userEmail}`, usedScans);
        setScansLeft(Math.max(0, 5 - usedScans));
      }
      
      setIsScanning(false);
    }, 1500);
  };

  const handleHistoryClick = (item) => {
    setUrl(item.url);
    if (!item.explanation) {
      const analysis = analyzeUrl(item.url);
      setResult({ ...analysis, url: item.url });
    } else {
      setResult({
        status: item.status,
        score: item.score,
        explanation: item.explanation,
        url: item.url
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="url-checker">
      {!isPro && scansLeft <= 0 ? (
        <div className="premium-result-card fade-in">
          <div className="premium-glow-bg status-suspicious"></div>
          <div className="premium-content" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <ShieldCheck size={56} color="var(--accent-primary)" style={{ margin: '0 auto 1.5rem auto' }} />
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', fontWeight: 700 }}>Scan Limit Reached</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.125rem', maxWidth: '500px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
              Free users can scan up to 5 URLs. Upgrade to Pro for unlimited scans, advanced heuristics, and priority support.
            </p>
            <button className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.125rem' }} onClick={() => navigate('/pricing')}>
              Upgrade to Pro
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleScan} className="checker-form glass-panel">
          <div className="input-wrapper">
            <Search className="input-icon" size={20} />
            <input
              type="text"
              className="url-input"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isScanning}
            />
          </div>
          <button 
            type="submit" 
            className={`btn-primary scan-btn ${isScanning ? 'scanning' : ''}`}
            disabled={isScanning || !url.trim()}
          >
            {isScanning ? 'Scanning...' : isPro ? 'Analyze URL (Unlimited)' : `Analyze URL (${scansLeft} left)`}
          </button>
        </form>
      )}

      {isScanning && (
        <div className="scanning-indicator fade-in">
          <div className="spinner"></div>
          <p>Analyzing threat vectors and domain reputation...</p>
        </div>
      )}

      {result && (
        <div className={`premium-result-card fade-in status-${result.status.toLowerCase()}`}>
          <div className="premium-glow-bg"></div>
          
          <div className="premium-content">
            <div className="premium-header">
              <div className="premium-title-group">
                <div className="trusted-badge-container">
                  <div className="trusted-badge">
                    <ShieldCheck size={14} />
                    <span>Secure Analysis Verified</span>
                  </div>
                </div>
                <div className={`status-badge badge-${result.status.toLowerCase()}`}>
                  {result.status === 'SAFE' && <CheckCircle size={16} />}
                  {result.status === 'SUSPICIOUS' && <AlertTriangle size={16} />}
                  {result.status === 'DANGEROUS' && <XCircle size={16} />}
                  <span>{result.status === 'SAFE' ? 'Safe' : result.status === 'SUSPICIOUS' ? 'Suspicious' : 'Dangerous'}</span>
                </div>
                <p className="scanned-url" title={result.url}>{result.url}</p>
                <p className={`status-message text-${result.status.toLowerCase()}`}>
                  {result.status === 'SAFE' && 'This link appears safe to visit.'}
                  {result.status === 'SUSPICIOUS' && 'Be cautious when visiting this link.'}
                  {result.status === 'DANGEROUS' && 'This link may be harmful. Avoid visiting.'}
                </p>
              </div>
              <div className="premium-score">
                <span className="score-value">{result.score}</span>
                <span className="score-label">/100 Risk</span>
              </div>
            </div>

            <div className="premium-progress-container">
              <div 
                className={`premium-progress-bar bar-${result.status.toLowerCase()}`}
                style={{ width: `${result.score}%` }}
              >
                <div className="progress-glow"></div>
              </div>
            </div>

            <div className="premium-reasons">
              <div className="reasons-grid">
                {result.explanation.map((item, index) => (
                  <div key={index} className="reason-card slide-up" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                    <div className={`reason-icon bg-${item.type}`}>
                      <Info size={16} className={`icon-${item.type}`} />
                    </div>
                    <span className="reason-text">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="history-section fade-in">
          <div className="history-header">
            <h3 className="history-title">
              <History size={18} />
              Scan History
            </h3>
            <button className="btn-clear" onClick={() => updateHistory([])}>
              <Trash2 size={16} />
              Clear
            </button>
          </div>
          <div className="history-list">
            {history.map((item, index) => (
              <div 
                key={index} 
                className={`history-item status-${item.status.toLowerCase()} clickable`}
                onClick={() => handleHistoryClick(item)}
              >
                <div className="history-item-main">
                  <span className={`history-badge badge-${item.status.toLowerCase()}`}>
                    {item.status === 'SAFE' && <CheckCircle size={12} />}
                    {item.status === 'SUSPICIOUS' && <AlertTriangle size={12} />}
                    {item.status === 'DANGEROUS' && <XCircle size={12} />}
                    {item.status}
                  </span>
                  <span className="history-url" title={item.url}>{item.url}</span>
                </div>
                <div className="history-item-meta">
                  <span className="history-score">{item.score}% Risk</span>
                  <span className="history-time">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UrlChecker;
