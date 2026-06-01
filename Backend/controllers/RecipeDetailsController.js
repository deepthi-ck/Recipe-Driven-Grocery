const RecipeDetails = require("../models/RecipeDetailsModel");
const fs = require("fs");
const path = require("path");

/*
GET ALL RECIPE DETAILS
API: GET /api/recipe-details
*/
exports.getAllRecipeDetails = async (req, res) => {
  try {
    const recipes = await RecipeDetails.find().sort({ createdAt: -1 });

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
GET SINGLE RECIPE DETAILS BY ID
API: GET /api/recipe-details/:id
*/
exports.getRecipeDetailsById = async (req, res) => {
  try {
    const recipe = await RecipeDetails.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe details not found"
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
GET RECIPE DETAILS BY RECIPE ID
API: GET /api/recipe-details/recipeId/:recipeId
*/
exports.getRecipeDetailsByRecipeId = async (req, res) => {
  try {
    const recipe = await RecipeDetails.findOne({ recipeId: req.params.recipeId });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe details not found"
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
CREATE RECIPE DETAILS
API: POST /api/recipe-details
*/
exports.createRecipeDetails = async (req, res) => {
  try {
    console.log("=== CREATE RECIPE DETAILS DEBUG ===");
    console.log("Body:", req.body);
    console.log("File:", req.file);
    
    // Validate required fields
    if (!req.body || !req.body.recipeId) {
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (err) {
          console.error("Error deleting file:", err);
        }
      }
      return res.status(400).json({
        success: false,
        message: "Recipe ID is required"
      });
    }

    if (!req.body.title) {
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

    // Parse instructions if they come as string (for form-data)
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

    // Prepare recipe details data
    const recipeData = {
      recipeId: req.body.recipeId,
      title: req.body.title,
      description: req.body.description || "",
      servings: req.body.servings ? parseInt(req.body.servings) : 0,
      ingredients: ingredients,
      instructions: instructions
    };

    // Add image path if file was uploaded
    if (req.file) {
      recipeData.image = `/uploads/recipes/${req.file.filename}`;
    }

    // Add video URL if provided
    if (req.body.videoUrl) {
      recipeData.videoUrl = req.body.videoUrl;
    }

    console.log("Recipe details data to save:", recipeData);

    const recipe = new RecipeDetails(recipeData);
    const savedRecipe = await recipe.save();

    res.status(201).json({
      success: true,
      message: "Recipe details created successfully",
      data: savedRecipe
    });
  } catch (error) {
    console.error("Error in createRecipeDetails:", error);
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
        message: "Recipe ID already exists. Please use a unique recipe ID."
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
UPDATE RECIPE DETAILS
API: PUT /api/recipe-details/:id
*/
exports.updateRecipeDetails = async (req, res) => {
  try {
    const recipe = await RecipeDetails.findById(req.params.id);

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
        message: "Recipe details not found"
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
      description: req.body.description !== undefined ? req.body.description : recipe.description,
      servings: req.body.servings !== undefined ? parseInt(req.body.servings) : recipe.servings,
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

    // Update video URL if provided
    if (req.body.videoUrl !== undefined) {
      updateData.videoUrl = req.body.videoUrl;
    }

    const updatedRecipe = await RecipeDetails.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Recipe details updated successfully",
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
DELETE RECIPE DETAILS
API: DELETE /api/recipe-details/:id
*/
exports.deleteRecipeDetails = async (req, res) => {
  try {
    const recipe = await RecipeDetails.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe details not found"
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

    await RecipeDetails.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Recipe details deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
SEARCH RECIPE DETAILS
API: GET /api/recipe-details/search?q=chicken
*/
exports.searchRecipeDetails = async (req, res) => {
  try {
    const { q } = req.query;
    let query = {};
    
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }
    
    const recipes = await RecipeDetails.find(query).sort({ createdAt: -1 });
    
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