import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, LogIn, Menu, X, UtensilsCrossed, Heart, Home, Star, ChefHat, User, LogOut, ChevronDown, Info } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // Debug auth state on every render
  useEffect(() => {
    console.log('🔐 Navbar: Auth state - isAuthenticated:', isAuthenticated, 'user:', user?.name, 'loading:', loading);
  }, [isAuthenticated, user, loading]);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    console.log('🔐 Navbar: Navigating to:', path);
    navigate(path);
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleRecipesClick = () => {
    const scrollToRecipes = () => {
      const recipesSection = document.querySelector('.recipes-section');
      if (recipesSection) {
        recipesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        recipesSection.classList.add('highlight');
        setTimeout(() => {
          recipesSection.classList.remove('highlight');
        }, 1000);
      }
    };

    if (location.pathname === '/') {
      scrollToRecipes();
    } else {
      navigate('/');
      setTimeout(scrollToRecipes, 150);
    }
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleHomeClick = () => {
    navigate('/');
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleTestimonialClick = () => {
    navigate('/testimonials');
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleAboutUsClick = () => {
    navigate('/about');
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Updated handleFavoritesClick - removed authentication check
  const handleFavoritesClick = () => {
    console.log('🔐 Navbar: Favorites clicked');
    // No authentication check - always allow access to favorites
    navigate('/favorites');
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleLogout = () => {
    console.log('🔐 Navbar: Logging out');
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    setUserMenuOpen(false);
  };

  // Get user display name
  const getUserDisplayName = () => {
    if (!user) return 'User';
    return user.name?.split(' ')[0] || 'User';
  };

  if (loading) {
    console.log('🔐 Navbar: Loading state');
    return (
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo" onClick={handleHomeClick}>
            <ChefHat size={24} className="logo-icon" />
            <span className="logo-text">Recipe-Driven Grocery</span>
          </div>
          <div className="navbar-actions">
            <div className="loading-dot">...</div>
          </div>
        </div>
      </nav>
    );
  }

  console.log('🔐 Navbar: Rendering - isAuthenticated:', isAuthenticated, 'user:', user?.name);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section - Left Corner */}
        <div className="navbar-logo" onClick={handleHomeClick}>
          <ChefHat size={24} className="logo-icon" />
          <span className="logo-text">Recipe-Driven Grocery</span>
        </div>

        {/* Center Navigation Links */}
        <div className="navbar-links desktop-nav">
          <button onClick={handleHomeClick} className="nav-link">
            <Home size={18} />
            <span>Home</span>
          </button>
          <button onClick={handleRecipesClick} className="nav-link">
            <UtensilsCrossed size={18} />
            <span>Recipes</span>
          </button>
          <button onClick={handleTestimonialClick} className="nav-link">
            <Star size={18} />
            <span>Testimonial</span>
          </button>
          <button onClick={handleFavoritesClick} className="nav-link">
            <Heart size={18} />
            <span>Favorites</span>
          </button>
          <button onClick={handleAboutUsClick} className="nav-link">
            <Info size={18} />
            <span>About Us</span>
          </button>
        </div>

        {/* Right Side Icons */}
        <div className="navbar-actions">
          <button onClick={() => handleNavigation('/cart')} className="action-btn" aria-label="Cart">
            <ShoppingCart size={20} />
          </button>
          {isAuthenticated ? (
            <div className="user-menu-container" ref={userMenuRef}>
              <button 
                className="user-menu-trigger" 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="User menu"
              >
                <div className="user-avatar">
                  <User size={18} />
                </div>
                <span className="user-name">{getUserDisplayName()}</span>
                <ChevronDown size={14} className={`menu-chevron ${userMenuOpen ? 'rotate' : ''}`} />
              </button>
              
              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">
                      <User size={24} />
                    </div>
                    <div className="dropdown-user-info">
                      <p className="dropdown-name">{user?.name}</p>
                      <p className="dropdown-email">{user?.email}</p>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <button onClick={handleProfileClick} className="dropdown-item">
                    <User size={16} />
                    <span>My Profile</span>
                  </button>
                  <button onClick={handleFavoritesClick} className="dropdown-item">
                    <Heart size={16} />
                    <span>My Favorites</span>
                  </button>
                  <div className="dropdown-divider"></div>
                  <button onClick={handleLogout} className="dropdown-item logout-item">
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => handleNavigation('/login')} className="action-btn" aria-label="Login">
              <LogIn size={20} />
            </button>
          )}
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="mobile-nav">
            <button onClick={handleHomeClick} className="mobile-nav-link">
              <Home size={18} />
              <span>Home</span>
            </button>
            <button onClick={handleRecipesClick} className="mobile-nav-link">
              <UtensilsCrossed size={18} />
              <span>Recipes</span>
            </button>
            <button onClick={handleTestimonialClick} className="mobile-nav-link">
              <Star size={18} />
              <span>Testimonial</span>
            </button>
            <button onClick={handleFavoritesClick} className="mobile-nav-link">
              <Heart size={18} />
              <span>Favorites</span>
            </button>
            <button onClick={handleAboutUsClick} className="mobile-nav-link">
              <Info size={18} />
              <span>About Us</span>
            </button>
            <button onClick={() => handleNavigation('/cart')} className="mobile-nav-link">
              <ShoppingCart size={18} />
              <span>Cart</span>
            </button>
            {isAuthenticated ? (
              <>
                <div className="mobile-user-info">
                  <User size={18} />
                  <span>{user?.name || 'User'}</span>
                </div>
                <button onClick={handleProfileClick} className="mobile-nav-link">
                  <User size={18} />
                  <span>My Profile</span>
                </button>
                <button onClick={handleLogout} className="mobile-nav-link logout-mobile">
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button onClick={() => handleNavigation('/login')} className="mobile-nav-link">
                <LogIn size={18} />
                <span>Login</span>
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;