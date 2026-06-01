const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const upload = require("../middleware/uploadMiddleware");

// ========== PUBLIC ROUTES ==========

// Get all recipes (for recipe list page) - Returns only id, title, image, cookTime
router.get("/", recipeController.getAllRecipes);

// Search recipes
router.get("/search", recipeController.searchRecipes);

// Get trending recipes
router.get("/trending", recipeController.getTrendingRecipes);

// Get single recipe by ID (for recipe details page) - Returns full data with ingredients
router.get("/:id", recipeController.getRecipeById);

// ========== CREATE, UPDATE, DELETE ROUTES ==========

// Create new recipe with image upload
router.post("/", upload.single("image"), recipeController.createRecipe);

// Update recipe by ID
router.put("/:id", upload.single("image"), recipeController.updateRecipe);

// Delete recipe by ID
router.delete("/:id", recipeController.deleteRecipe);

module.exports = router;