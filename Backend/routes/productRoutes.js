const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// Public routes
router.get("/", productController.getAllProducts);
router.get("/search", productController.searchProducts);
router.get("/category/:category", productController.getProductsByCategory);
router.post("/match-ingredients", productController.matchIngredientsToProducts);
router.get("/:id", productController.getProductById);

// Admin routes
router.post("/", productController.createProduct);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;