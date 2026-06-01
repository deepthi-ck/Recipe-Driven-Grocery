const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  name: String,
  quantity: String
});

const recipeDetailsSchema = new mongoose.Schema({
  recipeId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  servings: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: ""
  },
  videoUrl: {
    type: String,
    default: ""
  },
  ingredients: [ingredientSchema],
  instructions: [String]
}, { timestamps: true });

module.exports = mongoose.model("RecipeDetails", recipeDetailsSchema);