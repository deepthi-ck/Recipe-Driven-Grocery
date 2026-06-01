import React, { createContext, useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { loginUser, registerUser, getCurrentUser } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const loadUser = async () => {
    const token = localStorage.getItem('userToken');
    console.log('🔐 AuthProvider - Token from localStorage:', token ? 'Exists' : 'Not found', 'on route:', location.pathname);
    
    if (!token) {
      console.log('🔐 AuthProvider - No token, setting loading false');
      setUser(null);
      setLoading(false);
      return;
    }
    
    try {
      console.log('🔐 AuthProvider - Fetching user data...');
      const response = await getCurrentUser();
      console.log('🔐 AuthProvider - User loaded:', response.data.data.name);
      setUser(response.data.data);
    } catch (error) {
      console.error('🔐 AuthProvider - Error loading user:', error);
      if (error.response?.status === 401) {
        console.log('🔐 AuthProvider - Token invalid, clearing');
        localStorage.removeItem('userToken');
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Load user on initial mount
  useEffect(() => {
    loadUser();
  }, []);

  // Re-check auth when route changes
  useEffect(() => {
    console.log('🔐 AuthProvider - Route changed to:', location.pathname, 'Re-checking auth...');
    const token = localStorage.getItem('userToken');
    if (token && !user) {
      console.log('🔐 AuthProvider - Token exists but no user, reloading user...');
      loadUser();
    } else if (token && user) {
      console.log('🔐 AuthProvider - Already authenticated as:', user.name);
    } else if (!token) {
      console.log('🔐 AuthProvider - No token, not authenticated');
    }
  }, [location.pathname]);

  const login = async (email, password) => {
    try {
      console.log('🔐 login - Attempting login...');
      const response = await loginUser({ email, password });
      const { user, token } = response.data.data;
      
      console.log('🔐 login - Saving token to localStorage');
      localStorage.setItem('userToken', token);
      
      setUser(user);
      setLoading(false);
      
      // Restore pending cart after login
      const pendingCart = localStorage.getItem('pendingCart');
      if (pendingCart) {
        console.log('🔐 login - Restoring pending cart');
        localStorage.setItem('cart', pendingCart);
        localStorage.removeItem('pendingCart');
      }
      
      const pendingStore = localStorage.getItem('pendingStore');
      if (pendingStore) {
        console.log('🔐 login - Restoring pending store');
        localStorage.setItem('selectedStore', pendingStore);
        localStorage.removeItem('pendingStore');
      }
      
      return { success: true, user };
    } catch (error) {
      console.error('🔐 login - Error:', error);
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await registerUser(userData);
      const { user, token } = response.data.data;
      
      localStorage.setItem('userToken', token);
      setUser(user);
      
      return { success: true, user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const logout = () => {
    console.log('🔐 logout - Clearing localStorage and state');
    localStorage.removeItem('userToken');
    localStorage.removeItem('pendingCart');
    localStorage.removeItem('pendingStore');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};