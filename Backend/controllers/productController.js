const Product = require("../models/ProductModel");

/*
GET ALL PRODUCTS
API: GET /api/products
*/
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET PRODUCT BY ID
API: GET /api/products/:id
*/
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
SEARCH PRODUCTS BY INGREDIENT
API: GET /api/products/search?q=chicken
Supports multiple brands - returns all brands for matching products
*/
exports.searchProducts = async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, store, brand } = req.query;
    let query = {};
    
    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } },
        { keywords: { $regex: q, $options: 'i' } }
      ];
    }
    
    if (category) {
      query.category = category;
    }
    
    if (store) {
      query.store = { $regex: store, $options: 'i' };
    }
    
    if (brand) {
      query['brands.name'] = { $regex: brand, $options: 'i' };
    }
    
    if (minPrice || maxPrice) {
      query['brands.price'] = {};
      if (minPrice) query['brands.price'].$gte = parseFloat(minPrice);
      if (maxPrice) query['brands.price'].$lte = parseFloat(maxPrice);
    }
    
    query.isAvailable = true;
    
    const products = await Product.find(query);
    
    // Transform response to include all brands
    const transformedProducts = products.map(product => {
      const productObj = product.toObject();
      if (productObj.brands && productObj.brands.length > 0) {
        // Return product with all brands
        return {
          _id: productObj._id,
          productId: productObj.productId,
          name: productObj.name,
          description: productObj.description,
          category: productObj.category,
          image: productObj.image,
          store: productObj.store,
          isAvailable: productObj.isAvailable,
          tags: productObj.tags,
          keywords: productObj.keywords,
          rating: productObj.rating,
          reviewCount: productObj.reviewCount,
          brands: productObj.brands,
          defaultBrand: productObj.defaultBrand
        };
      } else {
        // Legacy product - convert to brands array
        return {
          _id: productObj._id,
          productId: productObj.productId,
          name: productObj.name,
          description: productObj.description,
          category: productObj.category,
          image: productObj.image,
          store: productObj.store,
          isAvailable: productObj.isAvailable,
          tags: productObj.tags,
          keywords: productObj.keywords,
          rating: productObj.rating,
          reviewCount: productObj.reviewCount,
          brands: [{
            name: productObj.brand,
            price: productObj.price,
            unit: productObj.unit,
            originalPrice: productObj.originalPrice,
            discount: productObj.discount,
            isAvailable: productObj.isAvailable,
            quantity: productObj.quantity
          }],
          defaultBrand: productObj.brand
        };
      }
    });
    
    // Filter by price range across brands
    let filteredProducts = transformedProducts;
    if (minPrice || maxPrice) {
      filteredProducts = transformedProducts.filter(product => {
        const hasBrandInRange = product.brands.some(b => {
          if (minPrice && maxPrice) {
            return b.price >= minPrice && b.price <= maxPrice;
          } else if (minPrice) {
            return b.price >= minPrice;
          } else if (maxPrice) {
            return b.price <= maxPrice;
          }
          return true;
        });
        return hasBrandInRange;
      });
    }
    
    res.status(200).json({
      success: true,
      count: filteredProducts.length,
      data: filteredProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET PRODUCTS BY CATEGORY
API: GET /api/products/category/:category
*/
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ 
      category: category,
      isAvailable: true 
    });
    
    // Transform response to include all brands
    const transformedProducts = products.map(product => {
      const productObj = product.toObject();
      if (productObj.brands && productObj.brands.length > 0) {
        return {
          _id: productObj._id,
          productId: productObj.productId,
          name: productObj.name,
          description: productObj.description,
          category: productObj.category,
          image: productObj.image,
          store: productObj.store,
          isAvailable: productObj.isAvailable,
          tags: productObj.tags,
          keywords: productObj.keywords,
          rating: productObj.rating,
          reviewCount: productObj.reviewCount,
          brands: productObj.brands,
          defaultBrand: productObj.defaultBrand
        };
      } else {
        return {
          _id: productObj._id,
          productId: productObj.productId,
          name: productObj.name,
          description: productObj.description,
          category: productObj.category,
          image: productObj.image,
          store: productObj.store,
          isAvailable: productObj.isAvailable,
          tags: productObj.tags,
          keywords: productObj.keywords,
          rating: productObj.rating,
          reviewCount: productObj.reviewCount,
          brands: [{
            name: productObj.brand,
            price: productObj.price,
            unit: productObj.unit,
            originalPrice: productObj.originalPrice,
            discount: productObj.discount,
            isAvailable: productObj.isAvailable,
            quantity: productObj.quantity
          }],
          defaultBrand: productObj.brand
        };
      }
    });
    
    res.status(200).json({
      success: true,
      count: transformedProducts.length,
      data: transformedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
MATCH RECIPE INGREDIENTS TO PRODUCTS
API: POST /api/products/match-ingredients
Returns products with all available brands
*/
exports.matchIngredientsToProducts = async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || !Array.isArray(ingredients)) {
      return res.status(400).json({
        success: false,
        message: "Ingredients array is required"
      });
    }
    
    const matchedProducts = [];
    
    for (const ingredient of ingredients) {
      // Search for products matching the ingredient name
      const products = await Product.find({
        $or: [
          { name: { $regex: ingredient.name, $options: 'i' } },
          { tags: { $regex: ingredient.name, $options: 'i' } },
          { keywords: { $regex: ingredient.name, $options: 'i' } }
        ],
        isAvailable: true
      });
      
      if (products.length > 0) {
        const productMatches = [];
        
        for (const product of products) {
          const productObj = product.toObject();
          
          if (productObj.brands && productObj.brands.length > 0) {
            // Product has multiple brands
            productMatches.push({
              id: productObj._id,
              name: productObj.name,
              description: productObj.description,
              image: productObj.image,
              store: productObj.store,
              category: productObj.category,
              brands: productObj.brands.map(b => ({
                name: b.name,
                price: b.price,
                unit: b.unit,
                originalPrice: b.originalPrice,
                discount: b.discount,
                quantity: b.quantity
              })),
              defaultBrand: productObj.defaultBrand
            });
          } else {
            // Legacy product - single brand
            productMatches.push({
              id: productObj._id,
              name: productObj.name,
              description: productObj.description,
              image: productObj.image,
              store: productObj.store,
              category: productObj.category,
              brands: [{
                name: productObj.brand,
                price: productObj.price,
                unit: productObj.unit,
                originalPrice: productObj.originalPrice,
                discount: productObj.discount,
                quantity: productObj.quantity
              }],
              defaultBrand: productObj.brand
            });
          }
        }
        
        matchedProducts.push({
          ingredientName: ingredient.name,
          requiredQuantity: ingredient.quantity,
          products: productMatches
        });
      } else {
        matchedProducts.push({
          ingredientName: ingredient.name,
          requiredQuantity: ingredient.quantity,
          products: [],
          suggested: true,
          message: "No exact match found. Please add this item manually."
        });
      }
    }
    
    res.status(200).json({
      success: true,
      data: matchedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
CREATE PRODUCT
API: POST /api/products
Supports both single brand and multiple brands
*/
exports.createProduct = async (req, res) => {
  try {
    const productData = req.body;
    
    // If brands array is provided, use it
    if (productData.brands && productData.brands.length > 0) {
      // Set default brand if not specified
      if (!productData.defaultBrand && productData.brands[0]) {
        productData.defaultBrand = productData.brands[0].name;
      }
    }
    
    const product = new Product(productData);
    const savedProduct = await product.save();
    
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: savedProduct
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
UPDATE PRODUCT
API: PUT /api/products/:id
Supports updating brands array
*/
exports.updateProduct = async (req, res) => {
  try {
    const updateData = req.body;
    
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
DELETE PRODUCT
API: DELETE /api/products/:id
*/
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET PRODUCT BRANDS
API: GET /api/products/:id/brands
Returns all brands for a specific product
*/
exports.getProductBrands = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    let brands = [];
    if (product.brands && product.brands.length > 0) {
      brands = product.brands;
    } else {
      brands = [{
        name: product.brand,
        price: product.price,
        unit: product.unit,
        originalPrice: product.originalPrice,
        discount: product.discount,
        quantity: product.quantity
      }];
    }
    
    res.status(200).json({
      success: true,
      data: {
        productId: product._id,
        name: product.name,
        brands: brands,
        defaultBrand: product.defaultBrand || product.brand
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};