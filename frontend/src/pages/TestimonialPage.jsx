import React, { useState, useEffect } from 'react';
import { Star, StarHalf, User, Calendar, Quote, Send } from 'lucide-react';
import { getAllTestimonials, createTestimonial } from '../services/api';
import './TestimonialPage.css';

const TestimonialPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    review: '',
    dishName: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await getAllTestimonials();
      setTestimonials(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching testimonials:', err);
      setError('Failed to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRatingClick = (rating) => {
    setFormData({
      ...formData,
      rating: rating
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTestimonial(formData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        review: '',
        dishName: ''
      });
      setTimeout(() => {
        setSubmitted(false);
        setShowForm(false);
        fetchTestimonials();
      }, 2000);
    } catch (err) {
      console.error('Error submitting review:', err);
      alert('Failed to submit review. Please try again.');
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<Star key={i} size={16} fill="#f5b042" stroke="#f5b042" />);
      } else if (i - 0.5 <= rating) {
        stars.push(<StarHalf key={i} size={16} fill="#f5b042" stroke="#f5b042" />);
      } else {
        stars.push(<Star key={i} size={16} fill="none" stroke="#ddd" />);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="testimonial-loading">
        <div className="spinner"></div>
        <p>Loading customer reviews...</p>
      </div>
    );
  }

  return (
    <div className="testimonial-page">
      <div className="testimonial-container">
        {/* Hero Section */}
        <div className="testimonial-hero">
          <h1>What Our Customers Say</h1>
          <p>Join thousands of happy home cooks who love Recipe-Driven Grocery</p>
          <button className="write-review-btn" onClick={() => setShowForm(true)}>
            <Quote size={18} />
            Write a Review
          </button>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">{testimonials.length}+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {testimonials.length > 0 
                ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
                : '5.0'}
            </div>
            <div className="stat-label">Average Rating</div>
            <div className="stat-stars">
              {renderStars(testimonials.length > 0 
                ? testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length 
                : 5)}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
        </div>

        {/* Review Form Modal */}
        {showForm && (
          <div className="review-modal">
            <div className="review-modal-content">
              <div className="modal-header">
                <h2>Share Your Experience</h2>
                <button className="close-modal" onClick={() => setShowForm(false)}>✕</button>
              </div>
              {submitted ? (
                <div className="submitted-message">
                  <div className="success-icon">✅</div>
                  <h3>Thank You!</h3>
                  <p>Your review has been submitted and will be visible shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="review-form">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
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
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="form-group">
                    <label>Dish You Tried (Optional)</label>
                    <input
                      type="text"
                      name="dishName"
                      value={formData.dishName}
                      onChange={handleInputChange}
                      placeholder="e.g., Chicken Biryani"
                    />
                  </div>
                  <div className="form-group">
                    <label>Your Rating *</label>
                    <div className="rating-select">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                          onClick={() => handleRatingClick(star)}
                        >
                          <Star size={28} fill={formData.rating >= star ? '#f5b042' : 'none'} stroke="#f5b042" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Your Review *</label>
                    <textarea
                      name="review"
                      value={formData.review}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      placeholder="Tell us about your experience with our recipes and ingredients..."
                    />
                  </div>
                  <button type="submit" className="submit-review-btn">
                    <Send size={16} />
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.length === 0 ? (
            <div className="no-reviews">
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            testimonials.map((testimonial, index) => (
              <div key={testimonial._id || index} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="user-avatar">
                    <User size={24} />
                  </div>
                  <div className="user-info">
                    <h3>{testimonial.name}</h3>
                    {testimonial.dishName && (
                      <p className="dish-name">🍽️ {testimonial.dishName}</p>
                    )}
                  </div>
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <div className="testimonial-content">
                  <Quote size={20} className="quote-icon" />
                  <p>{testimonial.review}</p>
                </div>
                <div className="testimonial-footer">
                  <Calendar size={14} />
                  <span>{new Date(testimonial.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TestimonialPage;