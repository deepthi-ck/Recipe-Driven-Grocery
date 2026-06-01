import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onClick }) => {
  const imageUrl = recipe.image ? `http://localhost:5000${recipe.image}` : 'https://via.placeholder.com/300x200?text=No+Image';
  
  return (
    <div className="recipe-card" onClick={() => onClick(recipe)}>
      <div className="recipe-card-image">
        <img 
          src={imageUrl} 
          alt={recipe.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
          }}
        />
      </div>
      <div className="recipe-card-content">
        <h3 className="recipe-title">{recipe.title}</h3>
        <div className="recipe-info">
          <span className="cook-time">⏱️ {recipe.cookTime || 'N/A'}</span>
        </div>
        <button className="view-recipe-btn">View Recipe</button>
      </div>
    </div>
  );
};

export default RecipeCard;