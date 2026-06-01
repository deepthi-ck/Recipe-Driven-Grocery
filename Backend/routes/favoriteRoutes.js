const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");

// No authentication middleware - all routes are public

router.get("/", favoriteController.getFavorites);
router.post("/", favoriteController.addToFavorites);
router.delete("/:recipeId", favoriteController.removeFromFavorites);
router.get("/check/:recipeId", favoriteController.checkFavorite);

module.exports = router;