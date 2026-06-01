import React, { useState, useEffect } from 'react';
import { getAllRecipes, createRecipeDetails, updateRecipeDetails, deleteRecipeDetails, getRecipeDetailsByRecipeId } from '../../services/api';
import { UtensilsCrossed, Plus, Edit, Trash2, ImageOff, Clock, X, Upload, Save, Eye, AlertCircle, CheckCircle, FileText, Search } from 'lucide-react';
import './AdminRecipeDetails.css';

const AdminRecipeDetails = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    servings: 0,
    image: null,
    videoUrl: '',
    ingredients: [{ name: '', quantity: '' }],
    instructions: ['']
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchRecipes();
  }, []);

  useEffect(() => {
    // Filter recipes based on search term
    if (searchTerm.trim() === '') {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.recipeId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredRecipes(filtered);
    }
  }, [searchTerm, recipes]);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const response = await getAllRecipes();
      setRecipes(response.data.data);
      setFilteredRecipes(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeDetails = async (recipeId) => {
    setDetailsLoading(true);
    try {
      const response = await getRecipeDetailsByRecipeId(recipeId);
      if (response.data.data) {
        setRecipeDetails(response.data.data);
        populateForm(response.data.data);
        setIsEditing(true);
      } else {
        setRecipeDetails(null);
        resetForm();
        setIsEditing(false);
      }
      setError(null);
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      setRecipeDetails(null);
      resetForm();
      setIsEditing(false);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleAddNew = () => {
    setSelectedRecipe(null);
    resetForm();
    setIsEditing(false);
    setShowForm(true);
    setSuccessMessage('');
  };

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe);
    fetchRecipeDetails(recipe.recipeId);
    setShowForm(true);
    setSuccessMessage('');
  };

  const populateForm = (details) => {
    setFormData({
      title: details.title || '',
      description: details.description || '',
      servings: details.servings || 0,
      image: null,
      videoUrl: details.videoUrl || '',
      ingredients: details.ingredients?.length ? details.ingredients : [{ name: '', quantity: '' }],
      instructions: details.instructions?.length ? details.instructions : ['']
    });
    if (details.image) {
      setImagePreview(`http://localhost:5000${details.image}`);
    } else {
      setImagePreview(null);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      servings: 0,
      image: null,
      videoUrl: '',
      ingredients: [{ name: '', quantity: '' }],
      instructions: ['']
    });
    setImagePreview(null);
    setFormError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setFormError('');
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...formData.ingredients];
    updatedIngredients[index][field] = value;
    setFormData(prev => ({
      ...prev,
      ingredients: updatedIngredients
    }));
  };

  const addIngredient = () => {
    setFormData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: '', quantity: '' }]
    }));
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      const updatedIngredients = formData.ingredients.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        ingredients: updatedIngredients
      }));
    }
  };

  const handleInstructionChange = (index, value) => {
    const updatedInstructions = [...formData.instructions];
    updatedInstructions[index] = value;
    setFormData(prev => ({
      ...prev,
      instructions: updatedInstructions
    }));
  };

  const addInstruction = () => {
    setFormData(prev => ({
      ...prev,
      instructions: [...prev.instructions, '']
    }));
  };

  const removeInstruction = (index) => {
    if (formData.instructions.length > 1) {
      const updatedInstructions = formData.instructions.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        instructions: updatedInstructions
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setFormError('Please enter recipe title');
      return false;
    }
    if (!formData.description.trim()) {
      setFormError('Please enter recipe description');
      return false;
    }
    if (formData.servings <= 0) {
      setFormError('Please enter valid number of servings');
      return false;
    }
    const hasValidIngredient = formData.ingredients.some(ing => ing.name.trim() && ing.quantity.trim());
    if (!hasValidIngredient) {
      setFormError('Please add at least one ingredient with name and quantity');
      return false;
    }
    const hasValidInstruction = formData.instructions.some(inst => inst.trim());
    if (!hasValidInstruction) {
      setFormError('Please add at least one instruction');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setSubmitting(true);
    setFormError('');
    
    try {
      const formDataToSend = new FormData();
      
      // For new recipe details without selected recipe, we need to generate a recipeId
      if (!selectedRecipe) {
        // Generate a temporary recipeId
        const tempRecipeId = 'REC' + Date.now() + Math.floor(Math.random() * 1000);
        formDataToSend.append('recipeId', tempRecipeId);
      } else {
        formDataToSend.append('recipeId', selectedRecipe.recipeId);
      }
      
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('servings', formData.servings);
      formDataToSend.append('videoUrl', formData.videoUrl);
      formDataToSend.append('ingredients', JSON.stringify(formData.ingredients));
      formDataToSend.append('instructions', JSON.stringify(formData.instructions));
      
      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }
      
      let response;
      if (isEditing && recipeDetails && selectedRecipe) {
        response = await updateRecipeDetails(selectedRecipe.recipeId, formDataToSend);
      } else {
        response = await createRecipeDetails(formDataToSend);
      }
      
      if (response.data.success) {
        setSuccessMessage(isEditing ? 'Recipe details updated successfully!' : 'New recipe details added successfully!');
        if (!selectedRecipe) {
          resetForm();
        } else {
          fetchRecipeDetails(selectedRecipe.recipeId);
        }
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setFormError(response.data.message || 'Failed to save recipe details');
      }
    } catch (err) {
      console.error('Error saving recipe details:', err);
      setFormError(err.response?.data?.message || 'Failed to save recipe details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!recipeDetails) return;
    
    if (window.confirm('Are you sure you want to delete these recipe details?')) {
      try {
        await deleteRecipeDetails(selectedRecipe.recipeId);
        setRecipeDetails(null);
        resetForm();
        setIsEditing(false);
        setSuccessMessage('Recipe details deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.error('Error deleting recipe details:', err);
        setFormError('Failed to delete recipe details');
      }
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedRecipe(null);
    setRecipeDetails(null);
    resetForm();
    setIsEditing(false);
    setSuccessMessage('');
  };

  if (loading) {
    return <div className="admin-loading">Loading recipes...</div>;
  }

  if (error) {
    return <div className="admin-error">{error}</div>;
  }

  return (
    <div className="admin-recipe-details">
      <div className="admin-section-header">
        <div>
          <h2>
            <FileText size={20} />
            <span>Manage Recipe Details</span>
          </h2>
          <p className="section-description">Add detailed information for recipes including ingredients and instructions</p>
        </div>
        <button className="add-new-btn" onClick={handleAddNew}>
          <Plus size={18} />
          <span>Add New Recipe Details</span>
        </button>
      </div>

      <div className="recipe-details-container">
        {/* Recipe List Sidebar */}
        <div className="recipe-list-sidebar">
          <div className="search-recipes">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <h3>Select a Recipe</h3>
          <div className="recipe-list">
            {filteredRecipes.length === 0 ? (
              <div className="no-recipes-found">
                <p>No recipes found</p>
              </div>
            ) : (
              filteredRecipes.map(recipe => (
                <button
                  key={recipe._id}
                  className={`recipe-item ${selectedRecipe?.recipeId === recipe.recipeId ? 'active' : ''}`}
                  onClick={() => handleRecipeSelect(recipe)}
                >
                  <div className="recipe-item-image">
                    {recipe.image ? (
                      <img src={`http://localhost:5000${recipe.image}`} alt={recipe.title} />
                    ) : (
                      <ImageOff size={20} />
                    )}
                  </div>
                  <div className="recipe-item-info">
                    <span className="recipe-item-title">{recipe.title}</span>
                    <span className="recipe-item-id">{recipe.recipeId}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Recipe Details Form */}
        {showForm ? (
          <div className="recipe-details-form-container">
            <div className="form-header">
              <h3>
                {isEditing ? 'Edit Recipe Details' : 'Add Recipe Details'}
                {selectedRecipe && (
                  <span className="recipe-title-badge">{selectedRecipe?.title}</span>
                )}
                {!selectedRecipe && (
                  <span className="recipe-title-badge new-recipe">New Recipe Details</span>
                )}
              </h3>
              <button className="close-form-btn" onClick={handleCloseForm}>
                <X size={20} />
              </button>
            </div>

            {detailsLoading ? (
              <div className="details-loading">Loading recipe details...</div>
            ) : (
              <form onSubmit={handleSubmit} className="recipe-details-form">
                {successMessage && (
                  <div className="success-message">
                    <CheckCircle size={16} />
                    <span>{successMessage}</span>
                  </div>
                )}
                
                {formError && (
                  <div className="form-error">
                    <AlertCircle size={16} />
                    <span>{formError}</span>
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="title">Recipe Title <span className="required">*</span></label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter recipe title"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="description">Description <span className="required">*</span></label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter recipe description"
                    className="form-textarea"
                    rows="4"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="servings">Servings <span className="required">*</span></label>
                    <input
                      type="number"
                      id="servings"
                      name="servings"
                      value={formData.servings}
                      onChange={handleInputChange}
                      placeholder="Number of servings"
                      className="form-input"
                      min="1"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="videoUrl">Video URL</label>
                    <input
                      type="url"
                      id="videoUrl"
                      name="videoUrl"
                      value={formData.videoUrl}
                      onChange={handleInputChange}
                      placeholder="https://youtube.com/..."
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Recipe Image</label>
                  <div className="image-upload-area">
                    {imagePreview ? (
                      <div className="image-preview">
                        <img src={imagePreview} alt="Preview" />
                        <button 
                          type="button"
                          className="remove-image-btn"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, image: null }));
                            setImagePreview(null);
                          }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="upload-placeholder">
                        <Upload size={32} />
                        <p>Click or drag image to upload</p>
                        <span>PNG, JPG up to 5MB</span>
                      </div>
                    )}
                    <input
                      type="file"
                      id="image"
                      name="image"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="file-input"
                    />
                  </div>
                </div>
                
                {/* Ingredients Section */}
                <div className="form-section">
                  <div className="section-header">
                    <label>Ingredients <span className="required">*</span></label>
                    <button type="button" className="add-item-btn" onClick={addIngredient}>
                      <Plus size={14} />
                      <span>Add Ingredient</span>
                    </button>
                  </div>
                  {formData.ingredients.map((ingredient, index) => (
                    <div key={index} className="ingredient-item">
                      <input
                        type="text"
                        placeholder="Ingredient name (e.g., Chicken)"
                        value={ingredient.name}
                        onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                        className="ingredient-name-input"
                      />
                      <input
                        type="text"
                        placeholder="Quantity (e.g., 500g)"
                        value={ingredient.quantity}
                        onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                        className="ingredient-quantity-input"
                      />
                      {formData.ingredients.length > 1 && (
                        <button type="button" className="remove-item-btn" onClick={() => removeIngredient(index)}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Instructions Section */}
                <div className="form-section">
                  <div className="section-header">
                    <label>Instructions <span className="required">*</span></label>
                    <button type="button" className="add-item-btn" onClick={addInstruction}>
                      <Plus size={14} />
                      <span>Add Step</span>
                    </button>
                  </div>
                  {formData.instructions.map((instruction, index) => (
                    <div key={index} className="instruction-item">
                      <div className="instruction-number">{index + 1}.</div>
                      <textarea
                        placeholder={`Step ${index + 1} instruction`}
                        value={instruction}
                        onChange={(e) => handleInstructionChange(index, e.target.value)}
                        className="instruction-input"
                        rows="2"
                      />
                      {formData.instructions.length > 1 && (
                        <button type="button" className="remove-item-btn" onClick={() => removeInstruction(index)}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="form-actions">
                  {isEditing && recipeDetails && (
                    <button type="button" className="delete-btn" onClick={handleDelete}>
                      <Trash2 size={16} />
                      <span>Delete</span>
                    </button>
                  )}
                  <button type="button" className="cancel-btn" onClick={handleCloseForm}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn" disabled={submitting}>
                    <Save size={16} />
                    <span>{submitting ? 'Saving...' : (isEditing ? 'Update Details' : 'Save Details')}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="no-recipe-selected">
            <FileText size={64} />
            <h3>No Recipe Selected</h3>
            <p>Select a recipe from the list or click "Add New Recipe Details" to create new recipe details</p>
            <button className="add-new-recipe-btn" onClick={handleAddNew}>
              <Plus size={18} />
              <span>Add New Recipe Details</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRecipeDetails;