import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, BookOpen, ShoppingCart, Clock, Users, Heart, ChefHat, Star, Utensils, ExternalLink, TrendingUp, Sparkles } from 'lucide-react';
import { getRecipeDetailsByRecipeId, addToFavorites, removeFromFavorites, checkFavorite } from '../services/api';
import './RecipeDetailsPage.css';

const RecipeDetailsPage = () => {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // Generate or get session ID for guest users
  const getSessionId = () => {
    let sessionId = localStorage.getItem('favoritesSessionId');
    if (!sessionId) {
      sessionId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('favoritesSessionId', sessionId);
    }
    return sessionId;
  };

  useEffect(() => {
    fetchRecipeDetails();
  }, [recipeId]);

  useEffect(() => {
    if (recipeId && recipe) {
      checkFavoriteStatus();
    }
  }, [recipeId, recipe]);

  const fetchRecipeDetails = async () => {
    try {
      setLoading(true);
      const response = await getRecipeDetailsByRecipeId(recipeId);
      const recipeData = response.data.data;
      console.log('Recipe data:', recipeData); // Debug log
      setRecipe(recipeData);
      setError(null);
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      setError('Failed to load recipe details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const checkFavoriteStatus = async () => {
    try {
      const sessionId = getSessionId();
      const response = await checkFavorite(recipeId, {
        params: { userId: sessionId }
      });
      setIsFavorite(response.data.isFavorite);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const handleToggleFavorite = async () => {
    setFavoriteLoading(true);
    try {
      const sessionId = getSessionId();
      
      if (isFavorite) {
        await removeFromFavorites(recipeId, {
          data: { userId: sessionId }
        });
        setIsFavorite(false);
      } else {
        await addToFavorites({
          recipeId: recipeId,
          recipeTitle: recipe.title,
          recipeImage: recipe.image,
          cookTime: recipe.cookTime,
          userId: sessionId
        });
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleViewInstructions = () => {
    navigate(`/recipe/${recipeId}/instructions`);
  };

  const handleAddToCart = () => {
    if (!recipe || !recipe.ingredients) return;
    const cartItems = recipe.ingredients.map(ingredient => ({
      name: ingredient.name,
      quantity: ingredient.quantity
    }));
    localStorage.setItem('cart', JSON.stringify(cartItems));
    localStorage.setItem('recipeTitle', recipe.title);
    navigate('/cart');
  };

  // Calculate estimated total (₹45 per ingredient as sample)
  const estimatedTotal = recipe?.ingredients?.length * 45 || 0;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your recipe...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <p className="error-message">{error}</p>
        <button onClick={fetchRecipeDetails} className="retry-btn">Try Again</button>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="error-container">
        <div className="error-icon">🍽️</div>
        <p className="error-message">Recipe not found</p>
        <button onClick={() => navigate('/')} className="retry-btn">Browse Recipes</button>
      </div>
    );
  }

  return (
    <div className="recipe-details-page">
      <div className="recipe-details-container">
        {/* Hero Section with Image */}
        <div className="recipe-hero">
          <div className="recipe-image">
            <img 
              src={recipe.image ? `http://localhost:5000${recipe.image}` : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=500&fit=crop'} 
              alt={recipe.title}
            />
            <div className="image-overlay"></div>
            <div className="image-badge">
              <ChefHat size={14} />
              <span>Chef's Special</span>
            </div>
          </div>
          
          {/* Save Button */}
          <button 
            className={`save-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleToggleFavorite}
            disabled={favoriteLoading}
          >
            <Heart 
              size={18} 
              fill={isFavorite ? '#1e4a3a' : 'none'} 
              stroke={isFavorite ? '#1e4a3a' : 'white'} 
            />
            <span>{favoriteLoading ? '...' : (isFavorite ? 'Saved' : 'Save Recipe')}</span>
          </button>
        </div>

        {/* Recipe Header */}
        <div className="recipe-header">
          <div className="recipe-title-section">
            <div className="recipe-rating">
              <Star size={16} fill="#f5b042" stroke="#f5b042" />
              <Star size={16} fill="#f5b042" stroke="#f5b042" />
              <Star size={16} fill="#f5b042" stroke="#f5b042" />
              <Star size={16} fill="#f5b042" stroke="#f5b042" />
              <Star size={16} fill="none" stroke="#f5b042" />
              <span>(128 reviews)</span>
            </div>
            <h1>{recipe.title}</h1>
            <p className="description">{recipe.description || 'A delicious recipe crafted with love and the finest ingredients.'}</p>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <Clock size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Time</span>
                <span className="stat-value">{recipe.cookTime || '45 mins'}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Users size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Servings</span>
                <span className="stat-value">{recipe.servings || '4'} people</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <TrendingUp size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Difficulty</span>
                <span className="stat-value">Medium</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            {recipe.videoUrl && recipe.videoUrl !== '' && (
              <a 
                href={recipe.videoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="watch-video-btn"
              >
                <Play size={16} />
                <span>Watch Video Tutorial</span>
                <ExternalLink size={14} />
              </a>
            )}
            <button className="instructions-btn" onClick={handleViewInstructions}>
              <BookOpen size={16} />
              <span>View Instructions</span>
              <Sparkles size={14} />
            </button>
          </div>
        </div>

        {/* Ingredients Section - Simple List */}
        <div className="ingredients-section">
          <div className="section-header">
            <h2>
              <Utensils size={20} />
              <span>Ingredients</span>
            </h2>
            <div className="section-badge">{recipe.ingredients?.length || 0} items</div>
          </div>
          
          {/* Simple Ingredients List */}
          <div className="ingredients-simple-list">
            {recipe.ingredients && recipe.ingredients.length > 0 ? (
              recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="ingredient-simple-item">
                  <span className="ingredient-simple-name">{ingredient.name}</span>
                  <span className="ingredient-simple-quantity">{ingredient.quantity}</span>
                </div>
              ))
            ) : (
              <div className="no-ingredients">No ingredients listed</div>
            )}
          </div>

          {/* Add All Ingredients to Cart Button */}
          <div className="cart-button-container">
            <button className="add-all-btn" onClick={handleAddToCart}>
              <ShoppingCart size={18} />
              <span>Add All Ingredients to Cart</span>
              <span className="btn-price">₹{estimatedTotal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailsPage;