const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Product = require("../models/ProductModel");

// Load environment variables from parent directory
dotenv.config({ path: path.join(__dirname, "..", ".env") });

// Product data
const productsData = [
  {
    name: "Fresh Chicken Breast",
    description: "Boneless chicken breast, fresh and high quality",
    category: "Meat",
    subCategory: "Chicken",
    price: 240,
    unit: "kg",
    quantity: 1,
    brand: "FreshMart",
    stock: 50,
    discount: 0,
    isAvailable: true,
    isFeatured: true,
    tags: ["chicken", "meat", "protein", "fresh"]
  },
  {
    name: "Basmati Rice",
    description: "Premium aged basmati rice, long grains",
    category: "Grains",
    subCategory: "Rice",
    price: 120,
    unit: "kg",
    quantity: 1,
    brand: "India Gate",
    stock: 200,
    discount: 5,
    isAvailable: true,
    isFeatured: true,
    tags: ["rice", "basmati", "grains"]
  },
  {
    name: "Red Onions",
    description: "Fresh red onions, medium size",
    category: "Vegetables",
    subCategory: "Onions",
    price: 40,
    unit: "kg",
    quantity: 1,
    brand: "FarmFresh",
    stock: 300,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["onion", "vegetable", "fresh"]
  },
  {
    name: "Ginger Garlic Paste",
    description: "Fresh ginger and garlic blended paste",
    category: "Spices",
    subCategory: "Pastes",
    price: 45,
    unit: "pack",
    quantity: 200,
    brand: "Mother's Recipe",
    stock: 100,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["ginger", "garlic", "paste", "spice"]
  },
  {
    name: "Biryani Masala",
    description: "Authentic biryani spice mix",
    category: "Spices",
    subCategory: "Masala",
    price: 60,
    unit: "pack",
    quantity: 100,
    brand: "MDH",
    stock: 150,
    discount: 10,
    isAvailable: true,
    isFeatured: true,
    tags: ["biryani", "masala", "spice"]
  },
  {
    name: "Cooking Oil",
    description: "Refined sunflower oil",
    category: "Other",
    subCategory: "Oils",
    price: 110,
    unit: "liter",
    quantity: 1,
    brand: "Fortune",
    stock: 200,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["oil", "cooking", "sunflower"]
  },
  {
    name: "Plain Yogurt",
    description: "Fresh plain yogurt, creamy texture",
    category: "Dairy",
    subCategory: "Yogurt",
    price: 45,
    unit: "pack",
    quantity: 500,
    brand: "Amul",
    stock: 80,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["yogurt", "dairy", "curd"]
  },
  {
    name: "Fresh Mint Leaves",
    description: "Fresh mint leaves, packed",
    category: "Vegetables",
    subCategory: "Herbs",
    price: 20,
    unit: "pack",
    quantity: 100,
    brand: "FarmFresh",
    stock: 50,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["mint", "herbs", "fresh"]
  },
  {
    name: "Fresh Coriander Leaves",
    description: "Fresh coriander leaves, packed",
    category: "Vegetables",
    subCategory: "Herbs",
    price: 15,
    unit: "pack",
    quantity: 100,
    brand: "FarmFresh",
    stock: 50,
    discount: 0,
    isAvailable: true,
    isFeatured: false,
    tags: ["coriander", "herbs", "cilantro"]
  }
];

const seedProducts = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in .env file");
    }
    
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");
    
    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");
    
    // Insert new products
    const products = await Product.insertMany(productsData);
    console.log(`✅ Seeded ${products.length} products successfully`);
    
    // List all seeded products
    console.log("\n📦 Seeded Products:");
    products.forEach(product => {
      console.log(`   - ${product.name} (${product.category}) - ₹${product.price}/${product.unit}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error.message);
    console.error(error);
    process.exit(1);
  }
};

seedProducts();