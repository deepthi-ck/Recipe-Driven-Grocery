import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trash2, Clock, ChevronRight, BookOpen } from 'lucide-react';
import { getFavorites, removeFromFavorites } from '../services/api';
import './FavoritesPage.css';

const FavoritesPage = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const sessionId = getSessionId();
      const response = await getFavorites({
        params: { userId: sessionId }
      });
      setFavorites(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching favorites:', err);
      setError('Failed to load favorites. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (recipeId, e) => {
    e.stopPropagation();
    try {
      const sessionId = getSessionId();
      await removeFromFavorites(recipeId, {
        data: { userId: sessionId }
      });
      setFavorites(favorites.filter(fav => fav.recipeId !== recipeId));
    } catch (err) {
      console.error('Error removing favorite:', err);
      alert('Failed to remove from favorites');
    }
  };

  const handleRecipeClick = (recipeId) => {
    navigate(`/recipe/${recipeId}`);
  };

  if (loading) {
    return (
      <div className="favorites-loading">
        <div className="spinner"></div>
        <p>Loading your favorites...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="favorites-error">
        <p className="error-message">{error}</p>
        <button onClick={fetchFavorites} className="retry-btn">Retry</button>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-header">
          <div className="header-icon">
            <Heart size={32} fill="#1e4a3a" stroke="#1e4a3a" />
          </div>
          <h1>My Favorite Recipes</h1>
          <p>Your collection of saved recipes for quick access</p>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <div className="empty-icon">❤️</div>
            <h3>No favorites yet</h3>
            <p>Start saving your favorite recipes by clicking the heart icon on any recipe</p>
            <button onClick={() => navigate('/')} className="browse-btn">
              Browse Recipes
              <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((favorite) => (
              <div 
                key={favorite._id} 
                className="favorite-card"
                onClick={() => handleRecipeClick(favorite.recipeId)}
              >
                <div className="favorite-image">
                  <img 
                    src={favorite.recipeImage ? `http://localhost:5000${favorite.recipeImage}` : 'https://via.placeholder.com/300x200?text=No+Image'} 
                    alt={favorite.recipeTitle}
                    onError={(e) => e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'}
                  />
                  <button 
                    className="remove-favorite-btn"
                    onClick={(e) => handleRemoveFavorite(favorite.recipeId, e)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="favorite-content">
                  <h3>{favorite.recipeTitle}</h3>
                  <div className="favorite-meta">
                    <Clock size={14} />
                    <span>{favorite.cookTime || '30 min'}</span>
                  </div>
                  <button className="view-recipe-btn">
                    View Recipe
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;