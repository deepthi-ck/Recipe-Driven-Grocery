import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, LogOut, Eye } from 'lucide-react';
import './AdminNavbar.css';

const AdminNavbar = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleViewSite = () => {
    navigate('/');
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-container">
        {/* Logo Section - Only Logo */}
        <div className="admin-navbar-logo">
          <ChefHat size={28} className="logo-icon" />
          <span className="logo-text">Recipe-Driven Grocery</span>
          <span className="admin-badge">Admin</span>
        </div>

        {/* Right Side Actions - Only View Site and Logout */}
        <div className="admin-navbar-actions">
          <button onClick={handleViewSite} className="view-site-btn" aria-label="View Site">
            <Eye size={18} />
            <span>View Site</span>
          </button>
          <button onClick={onLogout} className="logout-btn" aria-label="Logout">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;