import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, Truck, Store, CreditCard, ArrowRight, AlertCircle, X } from 'lucide-react';
import { searchProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState('');
  const [showStoreSelector, setShowStoreSelector] = useState(false);
  const [recipeTitle, setRecipeTitle] = useState('');

  // Debug auth state on this page
  useEffect(() => {
    console.log('🔐 CartPage - Auth state:', { 
      isAuthenticated, 
      user: user?.name, 
      authLoading,
      tokenExists: !!localStorage.getItem('userToken')
    });
  }, [isAuthenticated, user, authLoading]);

  const stores = [
    { id: 1, name: 'Fresh Mart Grocery', deliveryTime: '30-45 mins', minOrder: 100 },
    { id: 2, name: 'Siva Super Market', deliveryTime: '45-60 mins', minOrder: 150 },
    { id: 3, name: 'Reliance Fresh', deliveryTime: '60-90 mins', minOrder: 200 },
    { id: 4, name: 'Big Basket', deliveryTime: '90-120 mins', minOrder: 250 }
  ];

  useEffect(() => {
    loadCartAndFetchPrices();
  }, []);

  const loadCartAndFetchPrices = async () => {
    setLoading(true);
    const savedCart = localStorage.getItem('cart');
    const savedRecipeTitle = localStorage.getItem('recipeTitle');
    
    if (savedRecipeTitle) {
      setRecipeTitle(savedRecipeTitle);
    }
    
    if (savedCart) {
      const ingredients = JSON.parse(savedCart);
      await fetchProductsForIngredients(ingredients);
    } else {
      setCartItems([]);
      setLoading(false);
    }
  };

  const parseRecipeQuantity = (quantityStr) => {
    if (!quantityStr) return { value: 1, unit: 'unit' };
    const match = quantityStr.match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)?/);
    if (match) {
      return {
        value: parseFloat(match[1]),
        unit: match[2] || 'unit'
      };
    }
    return { value: 1, unit: 'unit' };
  };

  const calculatePrice = (productPrice, productUnit, selectedQuantity, selectedUnit) => {
    if (productUnit === 'pack' || productUnit === 'bunch' || productUnit === 'piece') {
      return productPrice * selectedQuantity;
    }
    
    if (productUnit.includes('g') || productUnit.includes('kg') || 
        productUnit.includes('ml') || productUnit.includes('liter')) {
      const productUnitMatch = productUnit.match(/(\d+)/);
      const productUnitValue = productUnitMatch ? parseFloat(productUnitMatch[1]) : 1;
      const pricePerGram = productPrice / productUnitValue;
      
      if (selectedUnit.includes('g')) return pricePerGram * selectedQuantity;
      if (selectedUnit.includes('kg')) return pricePerGram * (selectedQuantity * 1000);
      if (selectedUnit.includes('ml')) return pricePerGram * selectedQuantity;
      if (selectedUnit.includes('liter')) return pricePerGram * (selectedQuantity * 1000);
    }
    
    return productPrice * selectedQuantity;
  };

  const fetchProductsForIngredients = async (ingredients) => {
    const pricedItems = [];
    let itemCounter = 0;
    
    for (const ingredient of ingredients) {
      try {
        const response = await searchProducts(ingredient.name);
        const products = response.data.data;
        
        if (products && products.length > 0) {
          const product = products[0];
          const availableBrands = product.brands || [];
          const defaultBrand = availableBrands.find(b => b.name === product.defaultBrand) || availableBrands[0];
          const recipeQty = parseRecipeQuantity(ingredient.quantity);
          
          pricedItems.push({
            id: Date.now() + itemCounter++,
            name: product.name,
            originalIngredient: ingredient.name,
            originalQuantity: ingredient.quantity,
            recipeValue: recipeQty.value,
            recipeUnit: recipeQty.unit,
            selectedQuantity: 1,
            selectedUnit: defaultBrand.unit,
            displayQuantity: ingredient.quantity,
            currentBrand: defaultBrand,
            availableBrands: availableBrands,
            productId: product._id,
            matched: true
          });
        } else {
          pricedItems.push({
            id: Date.now() + itemCounter++,
            name: ingredient.name,
            originalIngredient: ingredient.name,
            originalQuantity: ingredient.quantity,
            recipeValue: 1,
            recipeUnit: 'unit',
            selectedQuantity: 1,
            selectedUnit: 'unit',
            displayQuantity: ingredient.quantity,
            currentBrand: { name: 'Generic', price: 50, unit: 'unit' },
            availableBrands: [],
            productId: null,
            matched: false
          });
        }
      } catch (err) {
        console.error(`Error fetching product for ${ingredient.name}:`, err);
        pricedItems.push({
          id: Date.now() + itemCounter++,
          name: ingredient.name,
          originalIngredient: ingredient.name,
          originalQuantity: ingredient.quantity,
          recipeValue: 1,
          recipeUnit: 'unit',
          selectedQuantity: 1,
          selectedUnit: 'unit',
          displayQuantity: ingredient.quantity,
          currentBrand: { name: 'Generic', price: 50, unit: 'unit' },
          availableBrands: [],
          productId: null,
          matched: false
        });
      }
    }
    
    setCartItems(pricedItems);
    setLoading(false);
  };

  const updateQuantity = (index, newValue) => {
    const newItems = [...cartItems];
    newItems[index].selectedQuantity = Math.max(0, parseFloat(newValue) || 0);
    setCartItems(newItems);
    saveCartToLocalStorage(newItems);
  };

  const updateBrand = (index, brandName) => {
    const newItems = [...cartItems];
    const selectedBrand = newItems[index].availableBrands.find(b => b.name === brandName);
    if (selectedBrand) {
      newItems[index].currentBrand = selectedBrand;
      newItems[index].selectedUnit = selectedBrand.unit;
      newItems[index].selectedQuantity = 1;
      setCartItems(newItems);
      saveCartToLocalStorage(newItems);
    }
  };

  const saveCartToLocalStorage = (items) => {
    const saveItems = items.map(item => ({
      name: item.originalIngredient || item.name,
      quantity: item.originalQuantity,
      selectedQuantity: item.selectedQuantity,
      selectedUnit: item.selectedUnit,
      selectedBrand: item.currentBrand?.name
    }));
    localStorage.setItem('cart', JSON.stringify(saveItems));
  };

  const removeItem = (index) => {
    const newItems = cartItems.filter((_, i) => i !== index);
    setCartItems(newItems);
    saveCartToLocalStorage(newItems);
  };

  const addCustomItem = () => {
    const itemName = prompt('Enter ingredient name:');
    if (itemName) {
      const quantity = prompt('Enter quantity (e.g., 500g, 2 cups):');
      const newItem = {
        id: Date.now(),
        name: itemName,
        originalIngredient: itemName,
        originalQuantity: quantity || '1',
        recipeValue: 1,
        recipeUnit: 'unit',
        selectedQuantity: 1,
        selectedUnit: 'unit',
        displayQuantity: quantity || '1',
        currentBrand: { name: 'Generic', price: 50, unit: 'unit' },
        availableBrands: [],
        productId: null,
        matched: false,
        isCustom: true
      };
      const newItems = [...cartItems, newItem];
      setCartItems(newItems);
      saveCartToLocalStorage(newItems);
    }
  };

  const handleCheckout = () => {
    if (!selectedStore) {
      setShowStoreSelector(true);
      // Removed alert - just show the store selector warning
      return;
    }
    
    // Save selected store to localStorage
    localStorage.setItem('selectedStore', selectedStore);
    
    // Check if user is logged in
    const userToken = localStorage.getItem('userToken');
    if (!userToken) {
      // Save cart to pending cart before redirecting
      localStorage.setItem('pendingCart', JSON.stringify(cartItems));
      // Save the selected store to pending store
      localStorage.setItem('pendingStore', selectedStore);
      // Removed alert - silent redirect to login
      // Navigate to login with state to redirect back to order page
      navigate('/login', { state: { from: { pathname: '/order' } } });
      return;
    }
    
    navigate('/order');
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      localStorage.removeItem('cart');
      localStorage.removeItem('recipeTitle');
      setCartItems([]);
    }
  };

  const calculateItemTotal = (item) => {
    return calculatePrice(
      item.currentBrand?.price || 0,
      item.currentBrand?.unit || 'unit',
      item.selectedQuantity,
      item.selectedUnit
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + calculateItemTotal(item), 0);
  const tax = subtotal * 0.05;
  const deliveryCharge = subtotal > 500 ? 0 : 40;
  const finalTotal = subtotal + tax + deliveryCharge;

  if (loading || authLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading cart with real prices...</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>
          <ShoppingCart size={28} />
          <span>Shopping Cart</span>
        </h1>
        {recipeTitle && <h2 className="recipe-title">From: {recipeTitle}</h2>}
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <p>Your cart is empty</p>
            <button onClick={() => navigate('/')} className="continue-shopping-btn">
              Browse Recipes
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              <div className="cart-header">
                <span>Product</span>
                <span>Quantity</span>
                <span>Brand / Variant</span>
                <span>Unit Price</span>
                <span>Total</span>
                <span>Action</span>
              </div>
              
              {cartItems.map((item, index) => (
                <div key={item.id} className={`cart-item ${!item.matched ? 'not-matched' : ''}`}>
                  <div className="item-name-section">
                    <span className="item-name">{item.name}</span>
                    <small className="item-original-qty">Recipe: {item.displayQuantity}</small>
                  </div>
                  
                  <div className="item-quantity-section">
                    <div className="quantity-controls">
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(index, (item.selectedQuantity || 1) - 1)}
                        disabled={(item.selectedQuantity || 1) <= 0}
                      >
                        <Minus size={14} />
                      </button>
                      <input 
                        type="number" 
                        className="qty-input"
                        value={item.selectedQuantity || 1}
                        step="1"
                        min="0"
                        onChange={(e) => updateQuantity(index, e.target.value)}
                      />
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(index, (item.selectedQuantity || 1) + 1)}
                      >
                        <Plus size={14} />
                      </button>
                      <span className="unit-label">{item.selectedUnit}</span>
                    </div>
                  </div>
                  
                  <div className="item-brand-section">
                    {item.availableBrands && item.availableBrands.length > 1 ? (
                      <select 
                        className="brand-select"
                        value={item.currentBrand?.name || ''}
                        onChange={(e) => updateBrand(index, e.target.value)}
                      >
                        {item.availableBrands.map(brand => (
                          <option key={brand.name} value={brand.name}>
                            {brand.name} - ₹{brand.price}/{brand.unit}
                            {brand.discount > 0 && ` (${brand.discount}% off)`}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="item-brand">
                        {item.matched ? `${item.currentBrand?.name} - ${item.currentBrand?.unit}` : <><AlertCircle size={12} /> Default price</>}
                      </span>
                    )}
                  </div>
                  
                  <div className="item-unit-price">
                    ₹{item.currentBrand?.price || 0}
                    <small>/{item.currentBrand?.unit || 'unit'}</small>
                  </div>
                  
                  <div className="item-total-price">
                    ₹{calculateItemTotal(item).toFixed(2)}
                  </div>
                  
                  <button 
                    className="remove-btn"
                    onClick={() => removeItem(index)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button className="add-custom-item-btn" onClick={addCustomItem}>
              <Plus size={16} />
              <span>Add Custom Ingredient</span>
            </button>

            <div className="store-selection-section">
              <h3>
                <Store size={18} />
                <span>Select Delivery Store</span>
              </h3>
              <div className="store-options">
                {stores.map(store => (
                  <label key={store.id} className="store-option">
                    <input
                      type="radio"
                      name="store"
                      value={store.name}
                      checked={selectedStore === store.name}
                      onChange={(e) => {
                        setSelectedStore(e.target.value);
                        setShowStoreSelector(false);
                      }}
                    />
                    <div className="store-info">
                      <strong>{store.name}</strong>
                      <span className="store-details">
                        <Truck size={12} /> Delivery: {store.deliveryTime} | Min Order: ₹{store.minOrder}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
              {showStoreSelector && !selectedStore && (
                <p className="store-warning">
                  <AlertCircle size={14} />
                  <span>Please select a store to continue</span>
                </p>
              )}
            </div>
            
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charge</span>
                <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{finalTotal.toFixed(2)}</span>
              </div>
              <div className="cart-actions">
                <button className="clear-cart-btn" onClick={clearCart}>
                  <Trash2 size={16} />
                  <span>Clear Cart</span>
                </button>
                <button className="checkout-btn" onClick={handleCheckout}>
                  <CreditCard size={16} />
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;