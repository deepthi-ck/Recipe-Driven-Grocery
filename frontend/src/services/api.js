import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    console.log('🔐 API Interceptor - Request:', config.method?.toUpperCase(), config.url, 'Token:', token ? 'Yes' : 'No');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => {
    console.log('🔐 API Response - Success:', response.config.url, response.status);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.log('🔐 API Interceptor - 401 Unauthorized, clearing token');
      localStorage.removeItem('userToken');
      window.location.href = '/login';
    }
    console.error('🔐 API Response - Error:', error.response?.status, error.config?.url);
    return Promise.reject(error);
  }
);

// Recipe APIs
export const getAllRecipes = () => api.get('/recipes');
export const searchRecipes = (query) => api.get(`/recipes/search?q=${encodeURIComponent(query)}`);
export const getRecipeDetailsByRecipeId = (recipeId) => api.get(`/recipe-details/recipeId/${recipeId}`);
export const deleteRecipe = (id) => api.delete(`/recipes/${id}`);
export const createRecipe = (formData) => api.post('/recipes', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Recipe Details APIs
export const createRecipeDetails = (formData) => api.post('/recipe-details', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});
export const updateRecipeDetails = (recipeId, formData) => api.put(`/recipe-details/${recipeId}`, formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});
export const deleteRecipeDetails = (recipeId) => api.delete(`/recipe-details/${recipeId}`);

// Product APIs
export const getAllProducts = () => api.get('/products');
export const createProduct = (productData) => api.post('/products', productData);
export const searchProducts = (query) => api.get(`/products/search?q=${encodeURIComponent(query)}`);
export const getProductsByCategory = (category) => api.get(`/products/category/${category}`);
export const matchIngredientsToProducts = (ingredients) => api.post('/products/match-ingredients', { ingredients });
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);

// Testimonial APIs
export const getAllTestimonials = () => api.get('/testimonials');
export const createTestimonial = (data) => api.post('/testimonials', data);

// Auth APIs
export const registerUser = (userData) => api.post('/auth/register', userData);
export const loginUser = (userData) => api.post('/auth/login', userData);
export const logoutUser = () => api.post('/auth/logout');
export const getCurrentUser = () => api.get('/auth/me');
export const updateUserProfile = (userData) => api.put('/auth/profile', userData);

// Favorites APIs (Updated to support session-based userId without breaking existing flow)
export const getFavorites = (config) => api.get('/favorites', config);
export const addToFavorites = (recipeData) => api.post('/favorites', recipeData);
export const removeFromFavorites = (recipeId, config) => api.delete(`/favorites/${recipeId}`, config);
export const checkFavorite = (recipeId, config) => api.get(`/favorites/check/${recipeId}`, config);

// Order APIs
export const getAllOrders = () => api.get('/orders');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const createOrder = (orderData) => api.post('/orders', orderData);
export const updateOrderStatus = (id, status) => api.patch(`/orders/${id}/status`, { orderStatus: status });

export default api;