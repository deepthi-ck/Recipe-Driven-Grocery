import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, Package, ShoppingBag, LogOut, Eye, Lock, User, Shield, ArrowRight, FileText } from 'lucide-react';
import AdminNavbar from './AdminNavbar';
import './AdminPage.css';

// Import components for different admin sections
import AdminRecipes from './AdminRecipes';
import AdminRecipeDetails from './AdminRecipeDetails';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminDashboard from './AdminDashboard';

const AdminPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({
    username: '',
    password: ''
  });
  const [loginError, setLoginError] = useState('');

  // Simple admin authentication
  const handleLogin = (e) => {
    e.preventDefault();
    if (adminCredentials.username === 'admin' && adminCredentials.password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
      localStorage.setItem('adminAuth', 'true');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    navigate('/');
  };

  const handleInputChange = (e) => {
    setAdminCredentials({
      ...adminCredentials,
      [e.target.name]: e.target.value
    });
  };

  // Check if already authenticated
  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-container">
          <div className="admin-login-header">
            <div className="login-icon">
              <Shield size={48} />
            </div>
            <h1>Admin Panel</h1>
            <p>Please login to access the admin dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group">
              <label>
                <User size={14} />
                <span>Username</span>
              </label>
              <input
                type="text"
                name="username"
                value={adminCredentials.username}
                onChange={handleInputChange}
                placeholder="Enter username"
                required
              />
            </div>
            <div className="form-group">
              <label>
                <Lock size={14} />
                <span>Password</span>
              </label>
              <input
                type="password"
                name="password"
                value={adminCredentials.password}
                onChange={handleInputChange}
                placeholder="Enter password"
                required
              />
            </div>
            {loginError && <div className="login-error">{loginError}</div>}
            <button type="submit" className="login-btn">
              <span>Login</span>
              <ArrowRight size={16} />
            </button>
          </form>
          <div className="admin-login-footer">
            <p>Demo credentials: admin / admin123</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Admin Header with Logo Only */}
      <AdminNavbar onLogout={handleLogout} />
      
      {/* Admin Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'recipes' ? 'active' : ''}`}
          onClick={() => setActiveTab('recipes')}
        >
          <UtensilsCrossed size={18} />
          <span>Recipes</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'recipe-details' ? 'active' : ''}`}
          onClick={() => setActiveTab('recipe-details')}
        >
          <FileText size={18} />
          <span>Recipe Details</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <Package size={18} />
          <span>Products</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ShoppingBag size={18} />
          <span>Orders</span>
        </button>
      </div>

      {/* Admin Content */}
      <div className="admin-content">
        {activeTab === 'dashboard' && <AdminDashboard />}
        {activeTab === 'recipes' && <AdminRecipes />}
        {activeTab === 'recipe-details' && <AdminRecipeDetails />}
        {activeTab === 'products' && <AdminProducts />}
        {activeTab === 'orders' && <AdminOrders />}
      </div>
    </div>
  );
};

export default AdminPage;