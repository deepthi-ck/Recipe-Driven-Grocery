const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const app = express();

// ========== MIDDLEWARE ==========

// Enable CORS for frontend access
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON request body
app.use(express.json());

// Parse URL-encoded request body
app.use(express.urlencoded({ extended: true }));

// Serve static files for uploaded images
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ========== IMPORT ROUTES WITH ERROR HANDLING ==========

let recipeRoutes, recipeDetailsRoutes, productRoutes, cartRoutes, orderRoutes, storeRoutes, userRoutes, authRoutes, testimonialRoutes, favoriteRoutes;

try {
  recipeRoutes = require("./routes/recipeRoutes");
  console.log("✅ Recipe routes loaded");
} catch (error) {
  console.error("❌ Error loading recipe routes:", error.message);
  recipeRoutes = null;
}

try {
  recipeDetailsRoutes = require("./routes/RecipeDetailsRoutes");
  console.log("✅ Recipe Details routes loaded");
} catch (error) {
  console.error("❌ Error loading recipe details routes:", error.message);
  recipeDetailsRoutes = null;
}

try {
  productRoutes = require("./routes/productRoutes");
  console.log("✅ Product routes loaded");
} catch (error) {
  console.error("❌ Error loading product routes:", error.message);
  productRoutes = null;
}

try {
  cartRoutes = require("./routes/cartRoutes");
  console.log("✅ Cart routes loaded");
} catch (error) {
  console.error("❌ Error loading cart routes:", error.message);
  cartRoutes = null;
}

try {
  orderRoutes = require("./routes/orderRoutes");
  console.log("✅ Order routes loaded");
} catch (error) {
  console.error("❌ Error loading order routes:", error.message);
  orderRoutes = null;
}

try {
  storeRoutes = require("./routes/storeRoutes");
  console.log("✅ Store routes loaded");
} catch (error) {
  console.error("❌ Error loading store routes:", error.message);
  storeRoutes = null;
}

try {
  userRoutes = require("./routes/userRoutes");
  console.log("✅ User routes loaded");
} catch (error) {
  console.error("❌ Error loading user routes:", error.message);
  userRoutes = null;
}

try {
  authRoutes = require("./routes/authRoutes");
  console.log("✅ Auth routes loaded");
} catch (error) {
  console.error("❌ Error loading auth routes:", error.message);
  authRoutes = null;
}

try {
  testimonialRoutes = require("./routes/testimonialRoutes");
  console.log("✅ Testimonial routes loaded");
} catch (error) {
  console.error("❌ Error loading testimonial routes:", error.message);
  testimonialRoutes = null;
}

try {
  favoriteRoutes = require("./routes/favoriteRoutes");
  console.log("✅ Favorite routes loaded");
} catch (error) {
  console.error("❌ Error loading favorite routes:", error.message);
  favoriteRoutes = null;
}

// ========== API ROUTES ==========

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Recipe Grocery Backend API Running",
    version: "1.0.0",
    endpoints: {
      recipes: "/api/recipes",
      recipeDetails: "/api/recipe-details",
      products: "/api/products",
      cart: "/api/cart",
      orders: "/api/orders",
      stores: "/api/stores",
      users: "/api/users",
      auth: "/api/auth",
      testimonials: "/api/testimonials",
      favorites: "/api/favorites"
    }
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
  });
});

// API routes - Only mount if routes are loaded successfully
if (recipeRoutes) {
  app.use("/api/recipes", recipeRoutes);
  console.log("✅ /api/recipes route mounted");
} else {
  app.use("/api/recipes", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Recipes service temporarily unavailable"
    });
  });
}

if (recipeDetailsRoutes) {
  app.use("/api/recipe-details", recipeDetailsRoutes);
  console.log("✅ /api/recipe-details route mounted");
} else {
  app.use("/api/recipe-details", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Recipe details service temporarily unavailable"
    });
  });
}

if (productRoutes) {
  app.use("/api/products", productRoutes);
  console.log("✅ /api/products route mounted");
} else {
  app.use("/api/products", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Products service temporarily unavailable"
    });
  });
}

if (cartRoutes) {
  app.use("/api/cart", cartRoutes);
  console.log("✅ /api/cart route mounted");
} else {
  app.use("/api/cart", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Cart service temporarily unavailable"
    });
  });
}

if (orderRoutes) {
  app.use("/api/orders", orderRoutes);
  console.log("✅ /api/orders route mounted");
} else {
  app.use("/api/orders", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Orders service temporarily unavailable"
    });
  });
}

if (storeRoutes) {
  app.use("/api/stores", storeRoutes);
  console.log("✅ /api/stores route mounted");
} else {
  app.use("/api/stores", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Stores service temporarily unavailable"
    });
  });
}

if (userRoutes) {
  app.use("/api/users", userRoutes);
  console.log("✅ /api/users route mounted");
} else {
  app.use("/api/users", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Users service temporarily unavailable"
    });
  });
}

if (authRoutes) {
  app.use("/api/auth", authRoutes);
  console.log("✅ /api/auth route mounted");
} else {
  app.use("/api/auth", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Auth service temporarily unavailable"
    });
  });
}

if (testimonialRoutes) {
  app.use("/api/testimonials", testimonialRoutes);
  console.log("✅ /api/testimonials route mounted");
} else {
  app.use("/api/testimonials", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Testimonials service temporarily unavailable"
    });
  });
}

if (favoriteRoutes) {
  app.use("/api/favorites", favoriteRoutes);
  console.log("✅ /api/favorites route mounted");
} else {
  app.use("/api/favorites", (req, res) => {
    res.status(503).json({
      success: false,
      message: "Favorites service temporarily unavailable"
    });
  });
}

// ========== ERROR HANDLING ==========

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  
  // Handle Multer errors
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "File too large. Maximum size is 5MB"
    });
  }
  
  if (err.message === "Only image files are allowed") {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
  
  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(error => error.message);
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: messages
    });
  }
  
  // Handle duplicate key errors
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate entry detected",
      field: Object.keys(err.keyPattern)[0]
    });
  }
  
  // Handle JSON parsing errors
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload"
    });
  }
  
  // Default error response
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
});

module.exports = app;