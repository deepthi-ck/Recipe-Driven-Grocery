import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Map, HelpCircle, MessageSquare, CheckCircle } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-us-page">
      <div className="contact-us-container">
        {/* Hero Section */}
        <div className="contact-hero">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>

        <div className="contact-content">
          {/* Contact Info Cards */}
          <div className="contact-info-grid">
            <div className="info-card">
              <div className="info-icon"><MapPin size={32} /></div>
              <h3>Visit Us</h3>
              <p>123 Food Street, new Nagar<br />udumalpet, Tamil Nadu 642126</p>
            </div>
            <div className="info-card">
              <div className="info-icon"><Phone size={32} /></div>
              <h3>Call Us</h3>
              <p>+91 98765 43210<br />+91 98765 43211</p>
            </div>
            <div className="info-card">
              <div className="info-icon"><Mail size={32} /></div>
              <h3>Email Us</h3>
              <p>support@recipegrocery.com<br />info@recipegrocery.com</p>
            </div>
            <div className="info-card">
              <div className="info-icon"><Clock size={32} /></div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday: 9AM - 9PM<br />Sunday: 10AM - 6PM</p>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2>
                <MessageSquare size={24} />
                <span>Send us a Message</span>
              </h2>
              <p>Have questions or feedback? We'd love to help!</p>
              
              {submitted && (
                <div className="success-message">
                  <CheckCircle size={18} />
                  <span>Message sent successfully! We'll get back to you soon.</span>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                  />
                </div>
                
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-btn">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
            
            <div className="map-container">
              <h2>
                <Map size={24} />
                <span>Find Us</span>
              </h2>
              <div className="map-placeholder">
                <iframe
                  title="Google Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.377338475718!2d80.216523!3d13.019419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679f5e0a5a5f%3A0x9b5b5b5b5b5b5b5b!2sAnna%20Nagar%2C%20Chennai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <p className="map-note">
                  <MapPin size={12} />
                  <span>new Nagar, udumalpet, Tamil Nadu</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>
            <HelpCircle size={28} />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I add ingredients to cart?</h3>
              <p>Simply click on "Add Ingredients to Cart" on any recipe page, and all ingredients will be automatically added to your cart.</p>
            </div>
            <div className="faq-item">
              <h3>Can I edit my cart?</h3>
              <p>Yes! You can add, remove, or change quantities of any ingredient in your cart before checkout.</p>
            </div>
            <div className="faq-item">
              <h3>What is the delivery time?</h3>
              <p>Delivery usually takes 30-90 minutes depending on your location and selected store.</p>
            </div>
            <div className="faq-item">
              <h3>Do you deliver to all areas?</h3>
              <p>We currently deliver to major cities across India. Check your pincode at checkout for availability.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;