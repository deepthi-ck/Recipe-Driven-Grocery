const express = require("express");
const router = express.Router();
const recipeDetailsController = require("../controllers/RecipeDetailsController");
const upload = require("../middleware/uploadMiddleware");

// ========== PUBLIC ROUTES ==========

// Get all recipe details
router.get("/", recipeDetailsController.getAllRecipeDetails);

// Search recipe details
router.get("/search", recipeDetailsController.searchRecipeDetails);

// Get recipe details by recipeId
router.get("/recipeId/:recipeId", recipeDetailsController.getRecipeDetailsByRecipeId);

// Get single recipe details by ID
router.get("/:id", recipeDetailsController.getRecipeDetailsById);

// ========== CREATE, UPDATE, DELETE ROUTES ==========

// Create new recipe details with image upload
router.post("/", upload.single("image"), recipeDetailsController.createRecipeDetails);

// Update recipe details by ID
router.put("/:id", upload.single("image"), recipeDetailsController.updateRecipeDetails);

// Delete recipe details by ID
router.delete("/:id", recipeDetailsController.deleteRecipeDetails);

module.exports = router;