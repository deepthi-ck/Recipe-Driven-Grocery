const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    default: 'guest'
  },
  recipeId: {
    type: String,
    required: true
  },
  recipeTitle: {
    type: String,
    required: true
  },
  recipeImage: {
    type: String,
    default: ""
  },
  cookTime: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Ensure a session can only favorite a recipe once
favoriteSchema.index({ sessionId: 1, recipeId: 1 }, { unique: true });

module.exports = mongoose.model("Favorite", favoriteSchema);