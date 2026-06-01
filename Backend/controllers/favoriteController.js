const Favorite = require("../models/FavoriteModel");

/*
ADD TO FAVORITES
API: POST /api/favorites
*/
exports.addToFavorites = async (req, res) => {
  try {
    const { recipeId, recipeTitle, recipeImage, cookTime, userId } = req.body;
    
    // Use provided userId or generate a session-based ID
    const favoriteUserId = userId || req.headers['x-session-id'] || 'guest_user';

    // Check if already in favorites
    const existing = await Favorite.findOne({ userId: favoriteUserId, recipeId });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Recipe already in favorites"
      });
    }

    const favorite = new Favorite({
      userId: favoriteUserId,
      recipeId,
      recipeTitle,
      recipeImage,
      cookTime
    });

    await favorite.save();

    res.status(201).json({
      success: true,
      message: "Added to favorites",
      data: favorite
    });
  } catch (error) {
    console.error("Add to favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add to favorites"
    });
  }
};

/*
REMOVE FROM FAVORITES
API: DELETE /api/favorites/:recipeId
*/
exports.removeFromFavorites = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const userId = req.body.userId || req.headers['x-session-id'] || 'guest_user';

    const result = await Favorite.findOneAndDelete({ userId, recipeId });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Favorite not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Removed from favorites"
    });
  } catch (error) {
    console.error("Remove from favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to remove from favorites"
    });
  }
};

/*
GET USER FAVORITES
API: GET /api/favorites
*/
exports.getFavorites = async (req, res) => {
  try {
    const userId = req.query.userId || req.headers['x-session-id'] || 'guest_user';
    const favorites = await Favorite.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites
    });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get favorites"
    });
  }
};

/*
CHECK IF RECIPE IS FAVORITED
API: GET /api/favorites/check/:recipeId
*/
exports.checkFavorite = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const userId = req.query.userId || req.headers['x-session-id'] || 'guest_user';

    const favorite = await Favorite.findOne({ userId, recipeId });

    res.status(200).json({
      success: true,
      isFavorite: !!favorite
    });
  } catch (error) {
    console.error("Check favorite error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to check favorite status"
    });
  }
};