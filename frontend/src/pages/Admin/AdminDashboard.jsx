import React, { useState, useEffect } from 'react';
import { getAllRecipes, getAllProducts, getAllOrders } from '../../services/api';
import { 
  UtensilsCrossed, Package, ShoppingBag, Clock, IndianRupee, 
  TrendingUp, CheckCircle, Truck, PackageCheck, 
  ArrowUpRight, ArrowDownRight, Calendar, Eye, MoreVertical,
  Activity, PieChart, Plus, Search, Filter
} from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRecipes: 0,
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState([]);
  const [error, setError] = useState(null);
  const [activeChart, setActiveChart] = useState('week');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const recipesRes = await getAllRecipes();
      const productsRes = await getAllProducts();
      
      let ordersData = [];
      let totalRevenue = 0;
      let pendingOrdersCount = 0;
      
      try {
        const ordersRes = await getAllOrders();
        console.log('📦 Orders API Response:', ordersRes.data);
        
        // Handle different response structures
        if (ordersRes.data && ordersRes.data.data) {
          ordersData = ordersRes.data.data;
        } else if (ordersRes.data && Array.isArray(ordersRes.data)) {
          ordersData = ordersRes.data;
        } else if (Array.isArray(ordersRes.data)) {
          ordersData = ordersRes.data;
        } else {
          ordersData = [];
        }
        
        console.log('📦 Orders Data:', ordersData);
        
        totalRevenue = ordersData.reduce((sum, order) => sum + (order.total || 0), 0);
        pendingOrdersCount = ordersData.filter(order => order.orderStatus === 'pending').length;
        setRecentOrders(ordersData.slice(0, 5));
      } catch (err) {
        console.error('Error fetching orders:', err);
        setRecentOrders([]);
      }
      
      setStats({
        totalRecipes: recipesRes.data?.count || recipesRes.data?.data?.length || 0,
        totalProducts: productsRes.data?.count || productsRes.data?.data?.length || 0,
        totalOrders: ordersData.length,
        pendingOrders: pendingOrdersCount,
        totalRevenue: totalRevenue
      });
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={14} />;
      case 'confirmed': return <CheckCircle size={14} />;
      case 'shipped': return <Truck size={14} />;
      case 'delivered': return <PackageCheck size={14} />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'confirmed': return 'status-confirmed';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      default: return '';
    }
  };

  const statCards = [
    { 
      title: 'Total Recipes', 
      value: stats.totalRecipes, 
      icon: UtensilsCrossed, 
      color: '#548054', 
      gradient: '#FFFFFF',
      trend: '+12%',
      trendUp: true
    },
    { 
      title: 'Total Products', 
      value: stats.totalProducts, 
      icon: Package, 
      color: '#406940', 
      gradient: '#FFFFFF',
      trend: '+8%',
      trendUp: true
    },
    { 
      title: 'Total Orders', 
      value: stats.totalOrders, 
      icon: ShoppingBag, 
      color: '#548054', 
      gradient: '#FFFFFF',
      trend: stats.totalOrders > 0 ? '+15%' : '0%',
      trendUp: stats.totalOrders > 0
    },
    { 
      title: 'Pending Orders', 
      value: stats.pendingOrders, 
      icon: Clock, 
      color: '#85a885', 
      gradient: '#FFFFFF',
      trend: stats.pendingOrders > 0 ? '+5%' : '0%',
      trendUp: stats.pendingOrders > 0
    },
    { 
      title: 'Total Revenue', 
      value: `₹${stats.totalRevenue.toLocaleString()}`, 
      icon: IndianRupee, 
      color: '#548054', 
      gradient: '#FFFFFF',
      trend: '+22%',
      trendUp: true
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-icon">⚠️</div>
        <p>{error}</p>
        <button onClick={fetchDashboardData} className="retry-btn">Try Again</button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome back, Admin!</h1>
          <p>Here's what's happening with your store today.</p>
        </div>
        <div className="date-badge">
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className="stat-card" style={{ background: stat.gradient }}>
            <div className="stat-header">
              <div className="stat-icon" style={{ background: `${stat.color}10`, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div className={`stat-trend ${stat.trendUp ? 'trend-up' : 'trend-down'}`}>
                {stat.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{stat.trend}</span>
              </div>
            </div>
            <div className="stat-value">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
            <div className="stat-progress">
              <div className="progress-bar" style={{ width: '70%', background: stat.color }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3>
              <Activity size={18} />
              <span>Order Analytics</span>
            </h3>
            <div className="chart-tabs">
              <button className={`chart-tab ${activeChart === 'week' ? 'active' : ''}`} onClick={() => setActiveChart('week')}>
                Week
              </button>
              <button className={`chart-tab ${activeChart === 'month' ? 'active' : ''}`} onClick={() => setActiveChart('month')}>
                Month
              </button>
              <button className={`chart-tab ${activeChart === 'year' ? 'active' : ''}`} onClick={() => setActiveChart('year')}>
                Year
              </button>
            </div>
          </div>
          <div className="chart-container">
            <div className="chart-bars">
              {[65, 45, 78, 58, 82, 55, 70].map((height, i) => (
                <div key={i} className="chart-bar-wrapper">
                  <div className="chart-bar" style={{ height: `${height}%`, background: '#548054' }}>
                    <span className="chart-tooltip">{height} orders</span>
                  </div>
                  <span className="chart-label">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>
              <PieChart size={18} />
              <span>Category Distribution</span>
            </h3>
            <button className="view-all-btn">Details</button>
          </div>
          <div className="pie-chart-container">
            <div className="pie-chart">
              <div className="pie-segment" style={{ transform: 'rotate(0deg)', background: '#548054' }}></div>
              <div className="pie-segment" style={{ transform: 'rotate(100deg)', background: '#406940' }}></div>
              <div className="pie-segment" style={{ transform: 'rotate(200deg)', background: '#85a885' }}></div>
              <div className="pie-segment" style={{ transform: 'rotate(280deg)', background: '#C0E0C0' }}></div>
              <div className="pie-center">
                <span>Categories</span>
              </div>
            </div>
            <div className="pie-legend">
              <div className="legend-item"><span className="legend-color" style={{ background: '#548054' }}></span><span>Recipes (35%)</span></div>
              <div className="legend-item"><span className="legend-color" style={{ background: '#406940' }}></span><span>Products (28%)</span></div>
              <div className="legend-item"><span className="legend-color" style={{ background: '#85a885' }}></span><span>Orders (22%)</span></div>
              <div className="legend-item"><span className="legend-color" style={{ background: '#C0E0C0' }}></span><span>Pending (15%)</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="recent-orders">
        <div className="section-header">
          <h2>
            <ShoppingBag size={20} />
            <span>Recent Orders</span>
          </h2>
          <div className="section-actions">
            <div className="search-box">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search orders..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="filter-btn">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="view-all-btn" onClick={() => window.location.href = '/admin/orders'}>
              View All
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
        
        {recentOrders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h4>No orders yet</h4>
            <p>When customers place orders, they'll appear here</p>
            <button 
              className="add-sample-btn"
              onClick={() => window.location.href = '/'}
            >
              <ShoppingBag size={16} />
              <span>Go to Store</span>
            </button>
          </div>
        ) : (
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id || order.orderId}>
                    <td className="order-id">#{order.orderId || order._id?.slice(-8)}</td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar" style={{ background: '#54805420', color: '#548054' }}>
                          {order.customerDetails?.name?.charAt(0) || 'G'}
                        </div>
                        <span>{order.customerDetails?.name || 'Guest User'}</span>
                      </div>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="order-amount">₹{order.total || 0}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(order.orderStatus)}`}>
                        {getStatusIcon(order.orderStatus)}
                        <span>{order.orderStatus || 'pending'}</span>
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="view-order-btn" 
                          title="View Order"
                          onClick={() => {
                            // Navigate to orders page or open modal
                            window.location.href = '/admin/orders';
                          }}
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card" onClick={() => window.location.href = '/admin/recipes'}>
            <div className="action-icon" style={{ background: '#54805410', color: '#548054' }}>
              <UtensilsCrossed size={20} />
            </div>
            <div className="action-info">
              <span>Add Recipe</span>
              <p>Create new recipe</p>
            </div>
          </button>
          <button className="action-card" onClick={() => window.location.href = '/admin/products'}>
            <div className="action-icon" style={{ background: '#40694010', color: '#406940' }}>
              <Package size={20} />
            </div>
            <div className="action-info">
              <span>Add Product</span>
              <p>Add new product</p>
            </div>
          </button>
          <button className="action-card" onClick={() => window.location.href = '/admin/orders'}>
            <div className="action-icon" style={{ background: '#54805410', color: '#548054' }}>
              <ShoppingBag size={20} />
            </div>
            <div className="action-info">
              <span>View Orders</span>
              <p>Manage orders</p>
            </div>
          </button>
          <button className="action-card">
            <div className="action-icon" style={{ background: '#85a88510', color: '#85a885' }}>
              <TrendingUp size={20} />
            </div>
            <div className="action-info">
              <span>Analytics</span>
              <p>View reports</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;