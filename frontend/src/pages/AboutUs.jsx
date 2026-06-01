import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Truck, ShoppingCart, Leaf, UtensilsCrossed, Store, Clock, Shield, ArrowRight, Star, Users, ChefHat, Award, MapPin, Package, ShoppingBag } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>Where Recipes Meet<br />Fresh Ingredients</h1>
          <p className="hero-subtitle">We're on a mission to make home cooking effortless and enjoyable for everyone.</p>
          <button onClick={() => navigate('/')} className="hero-btn">
            Explore Recipes
            <ArrowRight size={16} className="btn-arrow" />
          </button>
        </div>
        <div className="about-hero-stats">
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Delicious Recipes</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">1,000+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Partner Stores</span>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Simple Process</span>
            <h2>How Recipe Grocery Works</h2>
            <p>Three simple steps to go from craving to cooking</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-icon">📖</div>
              <h3>Discover Recipes</h3>
              <p>Browse our collection of delicious recipes from around the world</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-icon">🛒</div>
              <h3>Add to Cart</h3>
              <p>All ingredients automatically added to your shopping cart</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-icon">🚚</div>
              <h3>Get Delivered</h3>
              <p>Fresh ingredients delivered to your doorstep, ready to cook</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose Us</span>
            <h2>What Makes Us Different</h2>
            <p>We're not just another grocery delivery service</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><UtensilsCrossed size={32} /></div>
              <h3>Curated Recipes</h3>
              <p>Hand-picked recipes tested by our culinary experts</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><ShoppingCart size={32} /></div>
              <h3>Smart Cart</h3>
              <p>One-click ingredient addition saves you time and effort</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Truck size={32} /></div>
              <h3>Fast Delivery</h3>
              <p>Same-day delivery from local stores near you</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Heart size={32} /></div>
              <h3>Fresh Quality</h3>
              <p>We partner with trusted local suppliers for the freshest ingredients</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Leaf size={32} /></div>
              <h3>Sustainable</h3>
              <p>Supporting local farmers and reducing food waste</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Shield size={32} /></div>
              <h3>Safe & Hygienic</h3>
              <p>Strict quality checks and hygienic packaging</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <span className="section-badge">Our Story</span>
              <h2>Born from a Love for Cooking</h2>
              <p>Recipe Grocery was founded in 2024 with a simple belief: cooking should be joyful, not stressful. We noticed that finding recipes online was easy, but gathering all the ingredients was a challenge.</p>
              <p>So we built a platform that bridges the gap between recipe discovery and grocery shopping. Now you can find your next favorite dish and have all the ingredients delivered in one seamless experience.</p>
              <div className="story-quote">
                <span className="quote-icon">"</span>
                <p>We're on a mission to make home cooking effortless and bring families together around the dinner table.</p>
                <span className="quote-author">— The Recipe Grocery Team</span>
              </div>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <div className="image-badge">
                  <ChefHat size={14} />
                  <span>Since 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Stores Section */}
      <section className="partner-stores">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Partners</span>
            <h2>Trusted by Leading Stores</h2>
            <p>We partner with the best local stores to bring you quality ingredients</p>
          </div>
          <div className="stores-grid">
            <div className="store-card">
              <div className="store-icon"><Store size={32} /></div>
              <h4>Fresh Mart Grocery</h4>
              <p>Premium quality fresh produce</p>
            </div>
            <div className="store-card">
              <div className="store-icon"><ShoppingBag size={32} /></div>
              <h4>Siva Super Market</h4>
              <p>Wide range of products</p>
            </div>
            <div className="store-card">
              <div className="store-icon"><Leaf size={32} /></div>
              <h4>Reliance Fresh</h4>
              <p>Fresh fruits & vegetables</p>
            </div>
            <div className="store-card">
              <div className="store-icon"><Package size={32} /></div>
              <h4>Big Basket</h4>
              <p>Quick delivery service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Tamil Nadu Only */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2>What Our Customers Say</h2>
            <p>Loved by home cooks across Tamil Nadu</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"This platform has completely changed how I cook. No more running to multiple stores for ingredients! The fresh produce quality is excellent."</p>
              <div className="testimonial-author">
                <strong>Kavitha Senthil</strong>
                <span>Home Cook, Coimbatore</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"The smart cart feature is a game-changer! All ingredients from Chettinad chicken recipes added with one click. Love the authentic spice selection!"</p>
              <div className="testimonial-author">
                <strong>Meenakshi Rajendran</strong>
                <span>Food Blogger, Madurai</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"Fresh ingredients, quick delivery within 45 minutes, and amazing traditional recipes. Highly recommended for anyone who loves authentic Tamil cuisine."</p>
              <div className="testimonial-author">
                <strong>Lakshmi Narayanan</strong>
                <span>Working Professional, Chennai</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Testimonials Row */}
      <section className="testimonials">
        <div className="container">
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"Finally found a service that delivers fresh banana leaves, curry leaves, and fresh coconut! Perfect for my traditional sadya preparations."</p>
              <div className="testimonial-author">
                <strong>Radha Krishnamoorthy</strong>
                <span>Home Chef, Thanjavur</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"The variety of rice varieties - ponni, basmati, and idly rice available at great prices. My family loves the quality and freshness."</p>
              <div className="testimonial-author">
                <strong>Selvi Murugan</strong>
                <span>Home Baker, Tirunelveli</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#ffb800" stroke="#ffb800" />))}
              </div>
              <p>"Being a working mom, this app saves me so much time. Fresh vegetables delivered before I reach home. The sambar powder is just like homemade!"</p>
              <div className="testimonial-author">
                <strong>Divya Prakash</strong>
                <span>IT Professional, Salem</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Cooking?</h2>
            <p>Join thousands of happy cooks across Tamil Nadu who've discovered the joy of effortless cooking</p>
            <div className="cta-buttons">
              <button onClick={() => navigate('/')} className="cta-primary">
                Explore Recipes
              </button>
              <button onClick={() => navigate('/contact')} className="cta-secondary">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;