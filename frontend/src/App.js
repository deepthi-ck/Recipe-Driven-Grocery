import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import TestimonialPage from './pages/TestimonialPage';
import FavoritesPage from './pages/FavoritesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RecipeDetailsPage from './pages/RecipeDetailsPage';
import InstructionsPage from './pages/InstructionsPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import AdminPage from './pages/Admin/AdminPage';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <div className="App">
          <div className="app-content">
            <Routes>
              {/* User routes with Navbar */}
              <Route path="/" element={
                <>
                  <Navbar />
                  <HomePage />
                </>
              } />
              <Route path="/about" element={
                <>
                  <Navbar />
                  <AboutUs />
                </>
              } />
              <Route path="/contact" element={
                <>
                  <Navbar />
                  <ContactUs />
                </>
              } />
              <Route path="/testimonials" element={
                <>
                  <Navbar />
                  <TestimonialPage />
                </>
              } />
              <Route path="/favorites" element={
                <>
                  <Navbar />
                  <FavoritesPage />
                </>
              } />
              <Route path="/login" element={
                <>
                  <Navbar />
                  <LoginPage />
                </>
              } />
              <Route path="/register" element={
                <>
                  <Navbar />
                  <RegisterPage />
                </>
              } />
              <Route path="/recipe/:recipeId" element={
                <>
                  <Navbar />
                  <RecipeDetailsPage />
                </>
              } />
              <Route path="/recipe/:recipeId/instructions" element={
                <>
                  <Navbar />
                  <InstructionsPage />
                </>
              } />
              <Route path="/cart" element={
                <>
                  <Navbar />
                  <CartPage />
                </>
              } />
              <Route path="/order" element={
                <>
                  <Navbar />
                  <OrderPage />
                </>
              } />
              {/* Admin route without Navbar (has its own AdminNavbar) */}
              <Route path="/admin/*" element={<AdminPage />} />
            </Routes>
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;