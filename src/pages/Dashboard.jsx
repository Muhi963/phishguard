import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UrlChecker from '../components/UrlChecker';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('userEmail')) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1>Analysis Dashboard</h1>
        <p>Enter a URL below to instantly scan it for phishing threats and malicious patterns.</p>
      </div>
      
      <div className="dashboard-content">
        <UrlChecker />
      </div>
    </div>
  );
};

export default Dashboard;
