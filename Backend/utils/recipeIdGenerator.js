const Recipe = require("../models/RecipeModel");

const generateRecipeId = async () => {

  const now = new Date();

  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yy = String(now.getFullYear()).slice(-2);
  const hh = String(now.getHours()).padStart(2, '0');

  const prefix = `${dd}${mm}${yy}${hh}R`;

  const count = await Recipe.countDocuments({
    recipeId: { $regex: `^${prefix}` }
  });

  const sequence = String(count + 1).padStart(3, '0');

  return `${prefix}${sequence}`;
};

module.exports = generateRecipeId;