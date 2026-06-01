const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  name: String,
  quantity: String
});

const recipeSchema = new mongoose.Schema({
  recipeId: {
    type: String,
    unique: true,
    default: function() {
      return 'REC' + Date.now() + Math.floor(Math.random() * 1000);
    }
  },
  title: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: ""
  },
  cookTime: {
    type: String,
    default: ""
  },
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);