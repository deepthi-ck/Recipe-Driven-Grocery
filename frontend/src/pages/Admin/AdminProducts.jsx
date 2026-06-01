import React, { useState, useEffect } from 'react';
import { getAllProducts, deleteProduct, createProduct } from '../../services/api';
import { Package, Plus, Edit, Trash2, IndianRupee, Store, X, Check, Tag, Layers, Weight, Percent, Star, Heart } from 'lucide-react';
import './AdminProducts.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    unit: '',
    brand: '',
    description: '',
    quantity: '',
    discount: '',
    tags: '',
    isAvailable: true
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getAllProducts();
      setProducts(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        fetchProducts();
        alert('Product deleted successfully');
      } catch (err) {
        console.error('Error deleting product:', err);
        alert('Failed to delete product');
      }
    }
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name || '',
        category: product.category || '',
        price: product.price || '',
        unit: product.unit || '',
        brand: product.brand || '',
        description: product.description || '',
        quantity: product.quantity || '',
        discount: product.discount || '',
        tags: product.tags?.join(', ') || '',
        isAvailable: product.isAvailable !== undefined ? product.isAvailable : true
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: '',
        price: '',
        unit: '',
        brand: '',
        description: '',
        quantity: '',
        discount: '',
        tags: '',
        isAvailable: true
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      category: '',
      price: '',
      unit: '',
      brand: '',
      description: '',
      quantity: '',
      discount: '',
      tags: '',
      isAvailable: true
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const productData = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        unit: formData.unit,
        brand: formData.brand,
        description: formData.description,
        quantity: parseInt(formData.quantity) || 0,
        discount: parseFloat(formData.discount) || 0,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        isAvailable: formData.isAvailable
      };
      
      if (editingProduct) {
        // Update product - you'll need to implement updateProduct API
        alert('Update functionality coming soon');
      } else {
        await createProduct(productData);
        alert('Product added successfully!');
      }
      
      handleCloseModal();
      fetchProducts();
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Vegetables': return '🥬';
      case 'Fruits': return '🍎';
      case 'Meat': return '🍗';
      case 'Dairy': return '🥛';
      case 'Spices': return '🌶️';
      case 'Grains': return '🌾';
      default: return '📦';
    }
  };

  const categories = [
    'Vegetables', 'Fruits', 'Meat', 'Dairy', 'Spices', 'Grains', 
    'Beverages', 'Snacks', 'Canned', 'Frozen', 'Bakery', 'Other'
  ];

  const units = ['kg', 'g', 'liter', 'ml', 'piece', 'pack', 'bunch', 'dozen', 'box', 'bottle'];

  if (loading) return <div className="admin-loading">Loading products...</div>;
  if (error) return <div className="admin-error">{error}</div>;

  return (
    <div className="admin-products">
      <div className="admin-section-header">
        <h2>
          <Package size={20} />
          <span>Manage Products</span>
        </h2>
        <button className="add-btn" onClick={() => handleOpenModal()}>
          <Plus size={16} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="products-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Brand</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td className="product-id">{product.productId}</td>
                <td className="product-name">
                  <span className="product-name-text">{product.name}</span>
                </td>
                <td className="product-category">
                  <span className="category-badge">
                    <span className="category-icon">{getCategoryIcon(product.category)}</span>
                    <span>{product.category}</span>
                  </span>
                </td>
                <td className="product-price">
                  <IndianRupee size={12} />
                  <span>{product.price}</span>
                </td>
                <td className="product-brand">
                  <Store size={12} />
                  <span>{product.brand}</span>
                </td>
                <td className="product-stock">
                  <span className={`stock-badge ${product.quantity > 0 ? 'in-stock' : 'out-stock'}`}>
                    {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td className="actions">
                  <button className="edit-btn" onClick={() => handleOpenModal(product)} title="Edit Product">
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(product._id)} title="Delete Product">
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Product Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Enter price"
                    step="0.01"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Unit *</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select unit</option>
                    {units.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Brand *</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    placeholder="Enter brand name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Stock Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="Enter quantity"
                    step="1"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Discount (%)</label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleInputChange}
                    placeholder="Enter discount"
                    step="0.1"
                    min="0"
                    max="100"
                  />
                </div>
                
                <div className="form-group">
                  <label>Tags (comma separated)</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                    placeholder="e.g., organic, fresh, premium"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter product description"
                  rows="3"
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleInputChange}
                  />
                  <span>Available for sale</span>
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;