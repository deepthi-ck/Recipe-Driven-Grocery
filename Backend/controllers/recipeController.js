const Recipe = require("../models/RecipeModel");
const fs = require("fs");
const path = require("path");

/*
GET ALL RECIPES (For Recipe List Page)
API: GET /api/recipes
Returns: recipeId, title, image, cookTime only
*/
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .select('recipeId title image cookTime')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: recipes.length,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET SINGLE RECIPE (For Recipe Details Page)
API: GET /api/recipes/:id
Returns: Full recipe data with ingredients and instructions
*/
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found"
      });
    }

    res.status(200).json({
      success: true,
      data: recipe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
CREATE RECIPE
API: POST /api/recipes
*/
exports.createRecipe = async (req, res) => {
  try {
    console.log("=== CREATE RECIPE DEBUG ===");
    console.log("Body:", req.body);
    console.log("File:", req.file);
    
    // Validate required fields
    if (!req.body || !req.body.title) {
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (err) {
          console.error("Error deleting file:", err);
        }
      }
      return res.status(400).json({
        success: false,
        message: "Recipe title is required"
      });
    }

    // Parse ingredients if they come as string (for form-data)
    let ingredients = [];
    if (req.body.ingredients) {
      try {
        ingredients = typeof req.body.ingredients === 'string' 
          ? JSON.parse(req.body.ingredients) 
          : req.body.ingredients;
        
        if (!Array.isArray(ingredients)) {
          throw new Error("Ingredients must be an array");
        }
      } catch (e) {
        if (req.file) {
          try {
            fs.unlinkSync(req.file.path);
          } catch (err) {
            console.error("Error deleting file:", err);
          }
        }
        return res.status(400).json({
          success: false,
          message: "Invalid ingredients format. Must be a valid JSON array"
        });
      }
    }

    // Parse instructions if they come as string
    let instructions = [];
    if (req.body.instructions) {
      try {
        instructions = typeof req.body.instructions === 'string' 
          ? JSON.parse(req.body.instructions) 
          : req.body.instructions;
        
        if (!Array.isArray(instructions)) {
          throw new Error("Instructions must be an array");
        }
      } catch (e) {
        if (req.file) {
          try {
            fs.unlinkSync(req.file.path);
          } catch (err) {
            console.error("Error deleting file:", err);
          }
        }
        return res.status(400).json({
          success: false,
          message: "Invalid instructions format. Must be a valid JSON array"
        });
      }
    }

    // Prepare recipe data
    const recipeData = {
      title: req.body.title,
      cookTime: req.body.cookTime || "",
      ingredients: ingredients,
      instructions: instructions
    };

    // Add image path if file was uploaded
    if (req.file) {
      recipeData.image = `/uploads/recipes/${req.file.filename}`;
    }

    console.log("Recipe data to save:", recipeData);

    const recipe = new Recipe(recipeData);
    const savedRecipe = await recipe.save();

    res.status(201).json({
      success: true,
      message: "Recipe created successfully",
      data: savedRecipe
    });
  } catch (error) {
    console.error("Error in createRecipe:", error);
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error("Error deleting file:", err);
      }
    }
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate recipe ID generated. Please try again."
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
UPDATE RECIPE
API: PUT /api/recipes/:id
*/
exports.updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (err) {
          console.error("Error deleting file:", err);
        }
      }
      return res.status(404).json({
        success: false,
        message: "Recipe not found"
      });
    }

    // Parse ingredients if they come as string
    let ingredients = recipe.ingredients;
    if (req.body.ingredients) {
      try {
        ingredients = typeof req.body.ingredients === 'string' 
          ? JSON.parse(req.body.ingredients) 
          : req.body.ingredients;
        
        if (!Array.isArray(ingredients)) {
          throw new Error("Ingredients must be an array");
        }
      } catch (e) {
        if (req.file) {
          try {
            fs.unlinkSync(req.file.path);
          } catch (err) {
            console.error("Error deleting file:", err);
          }
        }
        return res.status(400).json({
          success: false,
          message: "Invalid ingredients format. Must be a valid JSON array"
        });
      }
    }

    // Parse instructions if they come as string
    let instructions = recipe.instructions;
    if (req.body.instructions) {
      try {
        instructions = typeof req.body.instructions === 'string' 
          ? JSON.parse(req.body.instructions) 
          : req.body.instructions;
        
        if (!Array.isArray(instructions)) {
          throw new Error("Instructions must be an array");
        }
      } catch (e) {
        if (req.file) {
          try {
            fs.unlinkSync(req.file.path);
          } catch (err) {
            console.error("Error deleting file:", err);
          }
        }
        return res.status(400).json({
          success: false,
          message: "Invalid instructions format. Must be a valid JSON array"
        });
      }
    }

    // Prepare update data
    const updateData = {
      title: req.body.title || recipe.title,
      cookTime: req.body.cookTime !== undefined ? req.body.cookTime : recipe.cookTime,
      ingredients: ingredients,
      instructions: instructions
    };

    // Handle image update
    if (req.file) {
      if (recipe.image) {
        const oldImagePath = path.join(__dirname, "..", recipe.image);
        try {
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        } catch (err) {
          console.error("Error deleting old image:", err);
        }
      }
      updateData.image = `/uploads/recipes/${req.file.filename}`;
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      data: updatedRecipe
    });
  } catch (error) {
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error("Error deleting file:", err);
      }
    }
    
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
DELETE RECIPE
API: DELETE /api/recipes/:id
*/
exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found"
      });
    }

    // Delete associated image if exists
    if (recipe.image) {
      const imagePath = path.join(__dirname, "..", recipe.image);
      try {
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      } catch (err) {
        console.error("Error deleting image:", err);
      }
    }

    await Recipe.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
SEARCH RECIPES
API: GET /api/recipes/search?q=chicken
*/
exports.searchRecipes = async (req, res) => {
  try {
    const { q } = req.query;
    let query = {};
    
    if (q) {
      query.title = { $regex: q, $options: 'i' };
    }
    
    const recipes = await Recipe.find(query)
      .select('recipeId title image cookTime')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: recipes.length,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET TRENDING RECIPES
API: GET /api/recipes/trending
*/
exports.getTrendingRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .select('recipeId title image cookTime')
      .sort({ createdAt: -1 })
      .limit(6);
    
    res.status(200).json({
      success: true,
      count: recipes.length,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};