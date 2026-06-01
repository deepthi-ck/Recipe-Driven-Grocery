import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Users, BookOpen, Home, ChefHat, Flame, 
  Droplets, Thermometer, EggFried, CookingPot, Utensils, 
  Wheat, Grape, Fish, Apple, Cherry, Coffee, Milk, 
  Soup, Salad, Croissant, CupSoda, IceCreamBowl,
  Hourglass, Timer, Sparkles, Check, HeartHandshake, 
  UtensilsCrossed, Beef, Carrot, Leaf, Egg, 
  Candy, Pizza, Sandwich, Drumstick, Citrus, Banana, 
  Bird, Bone, Cake, FishSymbol
} from 'lucide-react';
import { getRecipeDetailsByRecipeId } from '../services/api';
import './InstructionsPage.css';

const InstructionsPage = () => {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecipeDetails();
  }, [recipeId]);

  const fetchRecipeDetails = async () => {
    try {
      setLoading(true);
      const response = await getRecipeDetailsByRecipeId(recipeId);
      const recipeData = response.data.data;
      setRecipe(recipeData);
      setError(null);
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      setError('Failed to load instructions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get Lucide icon for each step based on content
  const getIconForStep = (step, index) => {
    const lowerStep = step.toLowerCase();
    
    // Prep & Cleaning
    if (lowerStep.includes('wash') || lowerStep.includes('clean') || lowerStep.includes('rinse')) 
      return <Droplets size={24} />;
    if (lowerStep.includes('soak') || lowerStep.includes('marinate')) 
      return <Hourglass size={24} />;
    if (lowerStep.includes('chop') || lowerStep.includes('cut') || lowerStep.includes('slice') || lowerStep.includes('dice')) 
      return <Utensils size={24} />;
    
    // Cooking Methods
    if (lowerStep.includes('heat') || lowerStep.includes('boil') || lowerStep.includes('preheat')) 
      return <Thermometer size={24} />;
    if (lowerStep.includes('fry') || lowerStep.includes('saute')) 
      return <CookingPot size={24} />;
    if (lowerStep.includes('roast') || lowerStep.includes('grill') || lowerStep.includes('bake')) 
      return <Flame size={24} />;
    if (lowerStep.includes('steam')) 
      return <Soup size={24} />;
    if (lowerStep.includes('simmer') || lowerStep.includes('cook')) 
      return <Timer size={24} />;
    
    // Adding & Mixing
    if (lowerStep.includes('add') || lowerStep.includes('mix') || lowerStep.includes('stir')) 
      return <CookingPot size={24} />;
    if (lowerStep.includes('layer') || lowerStep.includes('arrange')) 
      return <Salad size={24} />;
    if (lowerStep.includes('cover') || lowerStep.includes('seal')) 
      return <Check size={24} />;
    
    // Resting & Serving
    if (lowerStep.includes('rest') || lowerStep.includes('cool')) 
      return <Hourglass size={24} />;
    if (lowerStep.includes('serve') || lowerStep.includes('plate')) 
      return <UtensilsCrossed size={24} />;
    if (lowerStep.includes('garnish') || lowerStep.includes('sprinkle')) 
      return <Sparkles size={24} />;
    if (lowerStep.includes('drizzle')) 
      return <Droplets size={24} />;
    
    // Ingredients - Non-Veg
    if (lowerStep.includes('chicken')) 
      return <Bird size={24} />;
    if (lowerStep.includes('fish') || lowerStep.includes('seafood')) 
      return <Fish size={24} />;
    if (lowerStep.includes('egg')) 
      return <Egg size={24} />;
    if (lowerStep.includes('meat') || lowerStep.includes('beef') || lowerStep.includes('mutton')) 
      return <Beef size={24} />;
    if (lowerStep.includes('bone')) 
      return <Bone size={24} />;
    if (lowerStep.includes('drumstick')) 
      return <Drumstick size={24} />;
    
    // Ingredients - Vegetables
    if (lowerStep.includes('onion') || lowerStep.includes('garlic')) 
      return <Salad size={24} />;
    if (lowerStep.includes('tomato')) 
      return <Apple size={24} />;
    if (lowerStep.includes('carrot')) 
      return <Carrot size={24} />;
    if (lowerStep.includes('potato')) 
      return <Egg size={24} />;
    if (lowerStep.includes('leaf') || lowerStep.includes('spinach') || lowerStep.includes('cabbage')) 
      return <Leaf size={24} />;
    if (lowerStep.includes('citrus') || lowerStep.includes('lemon')) 
      return <Citrus size={24} />;
    
    // Ingredients - Grains & Spices
    if (lowerStep.includes('rice')) 
      return <Wheat size={24} />;
    if (lowerStep.includes('spice') || lowerStep.includes('masala') || lowerStep.includes('chilli') || lowerStep.includes('pepper')) 
      return <Flame size={24} />;
    if (lowerStep.includes('ghee') || lowerStep.includes('butter') || lowerStep.includes('oil')) 
      return <Milk size={24} />;
    if (lowerStep.includes('milk') || lowerStep.includes('cream') || lowerStep.includes('yogurt')) 
      return <Milk size={24} />;
    
    // Ingredients - Fruits & Sweets
    if (lowerStep.includes('fruit')) 
      return <Apple size={24} />;
    if (lowerStep.includes('banana')) 
      return <Banana size={24} />;
    if (lowerStep.includes('cherry')) 
      return <Cherry size={24} />;
    if (lowerStep.includes('grape')) 
      return <Grape size={24} />;
    if (lowerStep.includes('saffron')) 
      return <Sparkles size={24} />;
    if (lowerStep.includes('dessert') || lowerStep.includes('sweet') || lowerStep.includes('sugar')) 
      return <Candy size={24} />;
    if (lowerStep.includes('cake')) 
      return <Cake size={24} />;
    if (lowerStep.includes('pizza')) 
      return <Pizza size={24} />;
    if (lowerStep.includes('sandwich')) 
      return <Sandwich size={24} />;
    if (lowerStep.includes('ice cream')) 
      return <IceCreamBowl size={24} />;
    
    // Drinks
    if (lowerStep.includes('coffee') || lowerStep.includes('tea')) 
      return <Coffee size={24} />;
    
    // Default icons based on step number
    const icons = [
      <CookingPot size={24} />,
      <Utensils size={24} />,
      <ChefHat size={24} />,
      <Flame size={24} />,
      <Timer size={24} />,
      <Salad size={24} />,
      <Soup size={24} />,
      <Croissant size={24} />
    ];
    return icons[index % icons.length];
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading instructions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchRecipeDetails} className="retry-btn">Retry</button>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="error-container">
        <p className="error-message">Recipe not found</p>
        <button onClick={() => navigate('/')} className="retry-btn">Go Back Home</button>
      </div>
    );
  }

  return (
    <div className="instructions-page">
      <div className="instructions-container">
        {/* Back Button */}
        <button onClick={() => navigate(`/recipe/${recipeId}`)} className="back-button">
          <ArrowLeft size={18} />
          <span>Back to Recipe</span>
        </button>

        {/* Recipe Header */}
        <div className="recipe-header">
          <h1 className="instructions-title">{recipe.title}</h1>
          <div className="recipe-meta">
            <span className="meta-item">
              <Users size={14} />
              <span>Serves: {recipe.servings || 'N/A'}</span>
            </span>
            <span className="meta-item">
              <BookOpen size={14} />
              <span>{recipe.instructions?.length || 0} Steps</span>
            </span>
            {recipe.cookTime && (
              <span className="meta-item">
                <Clock size={14} />
                <span>{recipe.cookTime}</span>
              </span>
            )}
          </div>
        </div>

        {/* Instructions List */}
        <div className="instructions-list-container">
          <h2>
            <ChefHat size={24} />
            <span>Cooking Instructions</span>
          </h2>
          <div className="instructions-steps">
            {recipe.instructions && recipe.instructions.length > 0 ? (
              recipe.instructions.map((instruction, index) => (
                <div key={index} className="instruction-step">
                  <div className="step-icon">
                    {getIconForStep(instruction, index)}
                  </div>
                  <div className="step-number">{index + 1}</div>
                  <div className="step-text">{instruction}</div>
                </div>
              ))
            ) : (
              <p className="no-instructions">No instructions available for this recipe.</p>
            )}
          </div>
        </div>

        {/* Cooking Tips */}
        {recipe.instructions && recipe.instructions.length > 0 && (
          <div className="cooking-tips">
            <h3>
              <Flame size={18} />
              <span>Pro Tips</span>
            </h3>
            <div className="tips-grid">
              <div className="tip-item">
                <span className="tip-icon"><Check size={14} /></span>
                <span>Prep all ingredients before starting</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon"><Flame size={14} /></span>
                <span>Keep flame medium-low for best results</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon"><CookingPot size={14} /></span>
                <span>Stir occasionally to prevent sticking</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon"><Sparkles size={14} /></span>
                <span>Taste and adjust seasoning as needed</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon"><HeartHandshake size={14} /></span>
                <span>Let it rest before serving for better flavors</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="instructions-footer">
          <button onClick={() => navigate('/')} className="home-btn">
            <Home size={16} />
            <span>Browse More Recipes</span>
          </button>
          <button onClick={() => navigate(`/recipe/${recipeId}`)} className="view-recipe-btn">
            <UtensilsCrossed size={16} />
            <span>View Full Recipe Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;