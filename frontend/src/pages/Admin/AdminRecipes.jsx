import React, { useState, useEffect } from 'react';
import { getAllRecipes, deleteRecipe, createRecipe } from '../../services/api';
import { UtensilsCrossed, Plus, Edit, Trash2, ImageOff, Clock, X, Upload } from 'lucide-react';
import './AdminRecipes.css';

const AdminRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    cookTime: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const response = await getAllRecipes();
      setRecipes(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        fetchRecipes();
        alert('Recipe deleted successfully');
      } catch (err) {
        console.error('Error deleting recipe:', err);
        alert('Failed to delete recipe');
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setFormError('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setFormError('Please enter recipe title');
      return;
    }
    
    if (!formData.cookTime.trim()) {
      setFormError('Please enter cook time');
      return;
    }
    
    setSubmitting(true);
    setFormError('');
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('cookTime', formData.cookTime);
      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }
      
      const response = await createRecipe(formDataToSend);
      
      if (response.data.success) {
        alert('Recipe added successfully!');
        resetForm();
        setShowAddModal(false);
        fetchRecipes();
      } else {
        setFormError(response.data.message || 'Failed to add recipe');
      }
    } catch (err) {
      console.error('Error adding recipe:', err);
      setFormError(err.response?.data?.message || 'Failed to add recipe. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      cookTime: '',
      image: null
    });
    setImagePreview(null);
    setFormError('');
  };

  const handleCloseModal = () => {
    resetForm();
    setShowAddModal(false);
  };

  if (loading) return <div className="admin-loading">Loading recipes...</div>;
  if (error) return <div className="admin-error">{error}</div>;

  return (
    <div className="admin-recipes">
      <div className="admin-section-header">
        <h2>
          <UtensilsCrossed size={20} />
          <span>Manage Recipes</span>
        </h2>
        <button className="add-btn" onClick={() => setShowAddModal(true)}>
          <Plus size={16} />
          <span>Add New Recipe</span>
        </button>
      </div>

      <div className="recipes-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Title</th>
              <th>Cook Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recipes.map(recipe => (
              <tr key={recipe._id}>
                <td className="recipe-id">{recipe.recipeId}</td>
                <td>
                  {recipe.image ? (
                    <img 
                      src={`http://localhost:5000${recipe.image}`} 
                      alt={recipe.title}
                      className="table-image"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/50x50?text=No+Image'}
                    />
                  ) : (
                    <div className="image-placeholder">
                      <ImageOff size={24} />
                    </div>
                  )}
                </td>
                <td className="recipe-title">{recipe.title}</td>
                <td className="cook-time">
                  <Clock size={12} />
                  <span>{recipe.cookTime || 'N/A'}</span>
                </td>
                <td className="actions">
                  <button className="edit-btn" title="Edit Recipe">
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(recipe._id)} title="Delete Recipe">
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Recipe Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <UtensilsCrossed size={20} />
                <span>Add New Recipe</span>
              </h3>
              <button className="close-btn" onClick={handleCloseModal}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="recipe-form">
              {formError && (
                <div className="form-error">
                  {formError}
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="title">
                  Recipe Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Butter Chicken, Paneer Masala, etc."
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="cookTime">
                  Cook Time <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="cookTime"
                  name="cookTime"
                  value={formData.cookTime}
                  onChange={handleInputChange}
                  placeholder="e.g., 30 minutes, 1 hour, etc."
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="image">
                  Recipe Image
                </label>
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
              
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? 'Adding...' : 'Add Recipe'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRecipes;