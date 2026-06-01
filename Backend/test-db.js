const dotenv = require("dotenv");
const path = require("path");
const mongoose = require("mongoose");

// Load environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("Testing MongoDB Connection...");
console.log("MONGODB_URI:", process.env.MONGODB_URI ? "Found" : "Not Found");

if (!process.env.MONGODB_URI) {
  console.error("❌ MONGODB_URI is not set in .env file");
  console.log("Please create a .env file with: MONGODB_URI=mongodb://localhost:27017/recipe-grocery");
  process.exit(1);
}

const testConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connection Successful!");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    await mongoose.disconnect();
    console.log("✅ Disconnected successfully");
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  }
};

testConnection();