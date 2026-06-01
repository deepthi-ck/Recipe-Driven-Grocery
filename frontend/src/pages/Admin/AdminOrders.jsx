import React, { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/api';
import { 
  ShoppingBag, Users, Package, IndianRupee, CreditCard, Calendar, 
  Clock, CheckCircle, Truck, PackageCheck, Search, Filter, 
  Eye, MoreVertical, ChevronDown, ArrowUpDown, RefreshCw,
  TrendingUp, TrendingDown, AlertCircle, X, Store, Phone, MapPin
} from 'lucide-react';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    filterAndSortOrders();
  }, [orders, searchTerm, statusFilter, sortBy, sortOrder]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await getAllOrders();
      console.log('📦 AdminOrders - API Response:', response.data);
      
      // Handle different response structures
      let ordersData = [];
      if (response.data && response.data.data) {
        ordersData = response.data.data;
      } else if (response.data && Array.isArray(response.data)) {
        ordersData = response.data;
      } else if (Array.isArray(response.data)) {
        ordersData = response.data;
      } else {
        ordersData = [];
      }
      
      console.log('📦 AdminOrders - Orders Array:', ordersData);
      setOrders(ordersData);
      setError(null);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortOrders = () => {
    let filtered = [...orders];

    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerDetails?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerDetails?.phone?.includes(searchTerm)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.orderStatus === statusFilter);
    }

    filtered.sort((a, b) => {
      let aVal, bVal;
      switch(sortBy) {
        case 'date':
          aVal = new Date(a.createdAt);
          bVal = new Date(b.createdAt);
          break;
        case 'total':
          aVal = a.total || 0;
          bVal = b.total || 0;
          break;
        case 'customer':
          aVal = a.customerDetails?.name || '';
          bVal = b.customerDetails?.name || '';
          break;
        default:
          aVal = new Date(a.createdAt);
          bVal = new Date(b.createdAt);
      }
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredOrders(filtered);
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdating(true);
    try {
      await updateOrderStatus(orderId, newStatus);
      await fetchOrders();
      // Removed alert - silent update
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={14} />;
      case 'confirmed': return <CheckCircle size={14} />;
      case 'shipped': return <Truck size={14} />;
      case 'delivered': return <PackageCheck size={14} />;
      case 'cancelled': return <X size={14} />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'confirmed': return 'status-confirmed';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'pending': return 'Pending';
      case 'confirmed': return 'Confirmed';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch(method) {
      case 'cod': return '💵';
      case 'upi': return '📱';
      case 'card': return '💳';
      default: return '💰';
    }
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.orderStatus === 'pending').length,
    confirmed: orders.filter(o => o.orderStatus === 'confirmed').length,
    shipped: orders.filter(o => o.orderStatus === 'shipped').length,
    delivered: orders.filter(o => o.orderStatus === 'delivered').length,
    cancelled: orders.filter(o => o.orderStatus === 'cancelled').length,
    revenue: orders.reduce((sum, o) => sum + (o.total || 0), 0)
  };

  if (loading) {
    return (
      <div className="admin-orders-loading">
        <div className="loading-spinner"></div>
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-orders-error">
        <AlertCircle size={48} />
        <p>{error}</p>
        <button onClick={fetchOrders} className="retry-btn">
          <RefreshCw size={16} />
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  return (
    <div className="admin-orders">
      {/* Header with Stats */}
      <div className="orders-header">
        <div className="header-title">
          <h2>
            <ShoppingBag size={24} />
            <span>Orders Management</span>
          </h2>
          <p>Manage and track all customer orders</p>
        </div>
        <button className="refresh-btn" onClick={fetchOrders}>
          <RefreshCw size={16} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="orders-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#54805420', color: '#548054' }}>
            <ShoppingBag size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f9a82520', color: '#f9a825' }}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#1e88e520', color: '#1e88e5' }}>
            <Truck size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.shipped}</h3>
            <p>Shipped</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#43a04720', color: '#43a047' }}>
            <PackageCheck size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.delivered}</h3>
            <p>Delivered</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#2d6a4f20', color: '#2d6a4f' }}>
            <IndianRupee size={24} />
          </div>
          <div className="stat-info">
            <h3>₹{stats.revenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="orders-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by order ID, customer name, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              <X size={14} />
            </button>
          )}
        </div>
        
        <div className="filter-group">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="date">Sort by Date</option>
            <option value="total">Sort by Total</option>
            <option value="customer">Sort by Customer</option>
          </select>
          
          <button 
            className={`sort-order-btn ${sortOrder}`}
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
          >
            <ArrowUpDown size={16} />
            <span>{sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}</span>
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="orders-table-container">
        {filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h4>No orders found</h4>
            <p>{searchTerm || statusFilter !== 'all' ? 'Try adjusting your filters' : 'When customers place orders, they will appear here'}</p>
            {(searchTerm || statusFilter !== 'all') && (
              <button className="clear-filters-btn" onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order._id || order.orderId}>
                    <td className="order-id">#{order.orderId || order._id?.slice(-8)}</td>
                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar" style={{ background: '#54805420', color: '#548054' }}>
                          {order.customerDetails?.name?.charAt(0) || 'G'}
                        </div>
                        <div className="customer-info">
                          <span className="customer-name">{order.customerDetails?.name || 'Guest User'}</span>
                          <span className="customer-phone">{order.customerDetails?.phone || 'No phone'}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="date-cell">
                        <Calendar size={12} />
                        <span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
                      </div>
                    </td>
                    <td className="order-amount">₹{order.total || 0}</td>
                    <td>
                      <span className="payment-badge">
                        <span className="payment-icon">{getPaymentMethodIcon(order.paymentMethod)}</span>
                        <span>{order.paymentMethod?.toUpperCase() || 'COD'}</span>
                      </span>
                    </td>
                    <td>
                      <div className="status-cell">
                        <select
                          className={`status-select ${getStatusColor(order.orderStatus)}`}
                          value={order.orderStatus || 'pending'}
                          onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                          disabled={updating}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="view-btn" 
                          onClick={() => handleViewDetails(order)}
                          title="View Order Details"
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

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Order Details</h3>
              <button className="modal-close" onClick={() => setShowDetailsModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="detail-section">
                <h4>Order Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Order ID:</span>
                    <span className="detail-value">#{selectedOrder.orderId || selectedOrder._id?.slice(-8)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Store:</span>
                    <span className="detail-value">{selectedOrder.storeName || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <span className={`status-badge ${getStatusColor(selectedOrder.orderStatus)}`}>
                      {getStatusIcon(selectedOrder.orderStatus)}
                      <span>{getStatusLabel(selectedOrder.orderStatus)}</span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Payment:</span>
                    <span className="detail-value">{selectedOrder.paymentMethod?.toUpperCase() || 'COD'}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Customer Details</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Name:</span>
                    <span className="detail-value">{selectedOrder.customerDetails?.name || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{selectedOrder.customerDetails?.phone || 'N/A'}</span>
                  </div>
                  <div className="detail-item full-width">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value">{selectedOrder.customerDetails?.address || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">City:</span>
                    <span className="detail-value">{selectedOrder.customerDetails?.city || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Pincode:</span>
                    <span className="detail-value">{selectedOrder.customerDetails?.pincode || 'N/A'}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Order Items ({selectedOrder.items?.length || 0})</h4>
                <div className="items-table">
                  <table className="items-table-inner">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items?.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.name}</td>
                          <td>{item.quantity}</td>
                          <td>₹{item.price}</td>
                          <td>₹{(item.price * (parseFloat(item.quantity) || 1)).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="detail-section">
                <h4>Price Summary</h4>
                <div className="price-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{selectedOrder.subtotal || 0}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (5%):</span>
                    <span>₹{selectedOrder.tax || 0}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Charge:</span>
                    <span>{selectedOrder.deliveryCharge === 0 ? 'FREE' : `₹${selectedOrder.deliveryCharge || 40}`}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{selectedOrder.total || 0}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowDetailsModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;