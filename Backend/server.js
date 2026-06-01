const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

// Debug: Check if .env file exists
const envPath = path.join(__dirname, ".env");
console.log("Looking for .env at:", envPath);
console.log(".env exists:", fs.existsSync(envPath));

if (fs.existsSync(envPath)) {
  console.log(".env content preview:");
  const envContent = fs.readFileSync(envPath, 'utf8');
  console.log(envContent);
}

// Load environment variables from .env file
const result = dotenv.config({ path: envPath });
console.log("dotenv result:", result.error ? "Error loading" : "Loaded successfully");

if (result.error) {
  console.error("Error loading .env:", result.error);
}

// Log environment status (without exposing actual URI)
console.log("\n📋 Environment Check:");
console.log("===================");
console.log("MONGODB_URI:", process.env.MONGODB_URI ? "✅ Configured" : "❌ Missing");
console.log("PORT:", process.env.PORT || 5000);
console.log("===================\n");

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

// MongoDB Connection with retry logic
const connectDB = async (retries = 3) => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in .env file. Please add: MONGODB_URI=mongodb://localhost:27017/recipe-grocery");
    }
    
    // Remove deprecated options - these are no longer needed in Mongoose 9+
    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };
    
    console.log("Attempting to connect to MongoDB...");
    await mongoose.connect(mongoURI, options);
    console.log("✅ MongoDB Connected Successfully");
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🌐 Host: ${mongoose.connection.host}`);
    return true;
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    
    if (retries > 0) {
      console.log(`Retrying... (${retries} attempts left)`);
      await new Promise(resolve => setTimeout(resolve, 5000));
      return connectDB(retries - 1);
    }
    
    console.log("\n💡 Troubleshooting Tips:");
    console.log("1. Make sure MongoDB is installed and running");
    console.log("2. Check if MongoDB service is started");
    console.log("3. Try using: MONGODB_URI=mongodb://127.0.0.1:27017/recipe-grocery");
    console.log("4. If using MongoDB Atlas, check network access settings");
    console.log("5. Make sure no other process is using port 27017\n");
    
    process.exit(1);
  }
};

// Handle MongoDB connection events
mongoose.connection.on("connected", () => {
  console.log("✅ Mongoose connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ Mongoose connection error:", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("⚠️ Mongoose disconnected from MongoDB");
});

// Graceful shutdown
process.on("SIGINT", async () => {
  try {
    await mongoose.connection.close();
    console.log("\n🔌 MongoDB connection closed through app termination");
    process.exit(0);
  } catch (err) {
    console.error("Error during shutdown:", err);
    process.exit(1);
  }
});

// Start server
const startServer = async () => {
  await connectDB();
  
  const server = app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`📝 API URL: http://localhost:${PORT}`);
    console.log(`❤️  Health Check: http://localhost:${PORT}/health\n`);
  });
  
  // Handle server errors
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`❌ Port ${PORT} is already in use. Please use a different port or close the existing process.`);
      process.exit(1);
    } else {
      console.error("❌ Server error:", error);
    }
  });
};

startServer();