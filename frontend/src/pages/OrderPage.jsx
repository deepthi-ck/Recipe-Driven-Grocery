import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, Clock, MapPin, Store, CreditCard, Receipt, Printer, ArrowLeft, ShoppingBag, Calendar, Shield, Box, Users } from 'lucide-react';
import './OrderPage.css';

const OrderPage = () => {
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [selectedStore, setSelectedStore] = useState('');
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });
  const [orderId, setOrderId] = useState('');
  const [orderDate, setOrderDate] = useState('');
  const [orderStatus, setOrderStatus] = useState('pending');
  const [liveTracking, setLiveTracking] = useState('Your order has been confirmed and will be prepared soon');

  useEffect(() => {
    // Clear any pending data after order is placed
    localStorage.removeItem('pendingCart');
    localStorage.removeItem('pendingStore');
    
    // Load order data from localStorage
    const savedCart = localStorage.getItem('cart');
    const savedStore = localStorage.getItem('selectedStore');
    const savedCustomer = localStorage.getItem('customerDetails');
    
    // Check if there's a pending store from login flow
    const pendingStore = localStorage.getItem('pendingStore');
    if (pendingStore && !savedStore) {
      setSelectedStore(pendingStore);
      localStorage.setItem('selectedStore', pendingStore);
      localStorage.removeItem('pendingStore');
    } else if (savedStore) {
      setSelectedStore(savedStore);
    }
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedCustomer) {
      setCustomerDetails(JSON.parse(savedCustomer));
    }
    
    // Generate order ID
    setOrderId('ORD' + Date.now() + Math.floor(Math.random() * 1000));
    setOrderDate(new Date().toISOString());
    
    // Simulate order status update
    setTimeout(() => {
      setOrderStatus('confirmed');
      setLiveTracking('Your order has been confirmed and is being packed by the store');
    }, 2000);
    
    setTimeout(() => {
      setOrderStatus('shipped');
      setLiveTracking('Your order has been shipped and is on the way to your location');
    }, 5000);
    
    setTimeout(() => {
      setOrderStatus('delivered');
      setLiveTracking('Your order has been delivered! Enjoy cooking your delicious meal!');
    }, 8000);
  }, []);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + ((item.price || 50) * (item.selectedQuantity || 1)), 0);
  const tax = subtotal * 0.05;
  const deliveryCharge = subtotal > 500 ? 0 : 40;
  const grandTotal = subtotal + tax + deliveryCharge;

  // Calculate estimated delivery date (3-5 days from now)
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 4);
  const estimatedDeliveryDate = estimatedDelivery;

  const handleContinueShopping = () => {
    // Clear cart after order
    localStorage.removeItem('cart');
    localStorage.removeItem('selectedStore');
    localStorage.removeItem('customerDetails');
    localStorage.removeItem('pendingCart');
    localStorage.removeItem('pendingStore');
    navigate('/');
  };

  return (
    <div className="order-confirmation">
      {/* Success Header */}
      <div className="confirmation-header">
        <div className="success-icon">
          <CheckCircle size={56} />
        </div>
        <h1>Order Placed Successfully!</h1>
        <p className="order-id">
          <Receipt size={14} />
          <span>Order ID: {orderId}</span>
        </p>
        <p className="order-date">
          <Calendar size={14} />
          <span>Placed on: {new Date(orderDate).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </p>
      </div>

      <div className="order-container">
        {/* Delivery Address */}
        <div className="info-section">
          <h3>
            <MapPin size={18} />
            <span>Delivery Address</span>
          </h3>
          <p className="address">
            {customerDetails.name || 'Guest User'}<br />
            {customerDetails.address || 'No address provided'}<br />
            {customerDetails.city ? `${customerDetails.city} - ${customerDetails.pincode}` : 'No city provided'}<br />
            Phone: {customerDetails.phone || 'Not provided'}
          </p>
          <p className="store-name">
            <Store size={14} />
            <strong>Store:</strong> {selectedStore || 'Fresh Mart Grocery'}
          </p>
        </div>

        {/* Order Status Timeline */}
        <div className="info-section">
          <h3>
            <Package size={18} />
            <span>Order Status</span>
          </h3>
          <div className="status-timeline">
            <div className={`status-step ${orderStatus === 'pending' ? 'active' : 'completed'}`}>
              <div className="step-dot"></div>
              <span>Pending</span>
            </div>
            <div className="status-line"></div>
            <div className={`status-step ${orderStatus === 'confirmed' ? 'active' : orderStatus === 'shipped' || orderStatus === 'delivered' ? 'completed' : ''}`}>
              <div className="step-dot"></div>
              <span>Confirmed</span>
            </div>
            <div className="status-line"></div>
            <div className={`status-step ${orderStatus === 'shipped' ? 'active' : orderStatus === 'delivered' ? 'completed' : ''}`}>
              <div className="step-dot"></div>
              <span>Shipped</span>
            </div>
            <div className="status-line"></div>
            <div className={`status-step ${orderStatus === 'delivered' ? 'active completed' : ''}`}>
              <div className="step-dot"></div>
              <span>Delivered</span>
            </div>
          </div>
          <p className="live-tracking">
            <Truck size={16} />
            <span>{liveTracking}</span>
          </p>
        </div>

        {/* Order Items */}
        <div className="order-items-section">
          <h3>
            <ShoppingBag size={18} />
            <span>Order Items ({cartItems.length})</span>
          </h3>
          {cartItems.map((item, index) => (
            <div key={index} className="order-item">
              <div className="item-details">
                <h4>{item.name}</h4>
                <p className="item-meta">
                  <span>
                    <Store size={12} />
                    Brand: {item.brand || 'Generic'}
                  </span>
                  <span>
                    <Box size={12} />
                    Quantity: {item.selectedQuantity || 1} {item.selectedUnit || 'unit'}
                  </span>
                </p>
                <div className="item-pricing">
                  <span className="item-price">₹{item.price || 50} × {item.selectedQuantity || 1}</span>
                  <span className="item-total">₹{((item.price || 50) * (item.selectedQuantity || 1)).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Summary */}
        <div className="price-summary-section">
          <h3>
            <CreditCard size={18} />
            <span>Price Details</span>
          </h3>
          <div className="price-breakdown">
            <div className="price-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Tax (GST 5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Delivery Charge</span>
              <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
            </div>
            <div className="price-row grand-total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Estimated Delivery */}
        <div className="delivery-estimate">
          <h3>
            <Calendar size={18} />
            <span>Estimated Delivery</span>
          </h3>
          <p className="estimate-date">
            {estimatedDeliveryDate.toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </p>
          <p className="estimate-note">
            <Clock size={12} />
            <span>*Delivery time may vary based on your location</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button
            onClick={handleContinueShopping}
            className="continue-btn"
          >
            <Home size={16} />
            <span>Continue Shopping</span>
          </button>
          <button
            onClick={() => window.print()}
            className="print-btn"
          >
            <Printer size={16} />
            <span>Print Order</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;