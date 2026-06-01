import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo & About Section */}
          <div className="footer-section">
            <h3 className="footer-logo">🍽️ Recipe Grocery</h3>
            <p className="footer-description">
              Your one-stop destination for discovering delicious recipes 
              and getting fresh ingredients delivered to your doorstep.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => handleNavigation('/')} className="footer-link-btn">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/cart')} className="footer-link-btn">
                  Cart
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/about')} className="footer-link-btn">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/contact')} className="footer-link-btn">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="footer-section">
            <h4>Popular Categories</h4>
            <ul className="footer-links">
              <li><a href="#">Breakfast</a></li>
              <li><a href="#">Lunch</a></li>
              <li><a href="#">Dinner</a></li>
              <li><a href="#">Snacks</a></li>
              <li><a href="#">Desserts</a></li>
            </ul>
          </div>
        </div>

        {/* Contact Info - Professional Horizontal Layout */}
        <div className="contact-info-horizontal">
          <h4>Contact Us</h4>
          <div className="contact-horizontal-grid">
            <div className="contact-horizontal-item">
              <div className="contact-icon-horizontal">
                <MapPin size={18} />
              </div>
              <div className="contact-details">
                <span className="contact-label">Address</span>
                <span className="contact-value">Chennai, Tamil Nadu, India</span>
              </div>
            </div>
            <div className="contact-horizontal-item">
              <div className="contact-icon-horizontal">
                <Phone size={18} />
              </div>
              <div className="contact-details">
                <span className="contact-label">Phone</span>
                <span className="contact-value">+91 98765 43210</span>
              </div>
            </div>
            <div className="contact-horizontal-item">
              <div className="contact-icon-horizontal">
                <Mail size={18} />
              </div>
              <div className="contact-details">
                <span className="contact-label">Email</span>
                <span className="contact-value">support@recipegrocery.com</span>
              </div>
            </div>
            <div className="contact-horizontal-item">
              <div className="contact-icon-horizontal">
                <Clock size={18} />
              </div>
              <div className="contact-details">
                <span className="contact-label">Business Hours</span>
                <span className="contact-value">Mon-Sat: 9AM - 9PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Recipe Grocery. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Shipping Policy</a>
            <a href="#">Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;