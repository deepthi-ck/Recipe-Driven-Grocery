import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import Footer from '../components/Footer';
import { getAllRecipes } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  // Array of high-quality food images from Unsplash (working URLs)
  const heroImages = [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&h=500&fit=crop'
  ];

  useEffect(() => {
    fetchRecipes();
    
    // Auto-scroll images every 5 seconds
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const response = await getAllRecipes();
      console.log('Recipes fetched:', response.data);
      setRecipes(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeClick = (recipe) => {
    navigate(`/recipe/${recipe.recipeId}`);
  };

  if (loading) {
    return (
      <>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading delicious recipes...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchRecipes} className="retry-btn">Retry</button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="homepage">
        {/* Hero Section with Scrolling Images */}
        <div className="hero-section">
          <div className="hero-slideshow">
            {heroImages.map((image, index) => (
              <div 
                key={index}
                className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image})` }}
              />
            ))}
          </div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1>Discover & Cook<br />Amazing Recipes</h1>
            <p>Browse our collection of delicious recipes and get ingredients delivered to your door</p>
          </div>
          
          {/* Navigation Dots */}
          <div className="hero-dots">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`hero-dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>
        
        <div className="recipes-section">
          <div className="recipes-header">
            <h2>All Recipes</h2>
          </div>
          
          {recipes.length === 0 ? (
            <div className="no-recipes">
              <p>No recipes found. Please add some recipes to the database.</p>
            </div>
          ) : (
            <div className="recipes-grid">
              {recipes.map((recipe) => (
                <RecipeCard 
                  key={recipe._id} 
                  recipe={recipe} 
                  onClick={handleRecipeClick}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default HomePage;