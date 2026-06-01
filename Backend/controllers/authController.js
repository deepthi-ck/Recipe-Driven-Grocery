const User = require("../models/UserModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId }, 
    process.env.JWT_SECRET || "recipe-grocery-secret-key-2024",
    { expiresIn: "30d" }
  );
};

/*
REGISTER USER
API: POST /api/auth/register
*/
exports.register = async (req, res) => {
  try {
    console.log("=== REGISTER REQUEST ===");
    console.log("Request body:", req.body);
    
    const { name, email, password, mobile, address, city, pincode } = req.body;

    // Validate required fields
    if (!name || !email || !password || !mobile || !address) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: name, email, password, mobile, address"
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email. Please login."
      });
    }

    // Hash password manually
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user with hashed password
    const user = new User({
      name,
      email,
      password: hashedPassword,
      mobile,
      address,
      city: city || "",
      pincode: pincode || ""
    });

    await user.save();
    console.log("User saved successfully, ID:", user._id);

    // Generate token
    const token = generateToken(user._id);

    // Return user data without password
    res.status(201).json({
      success: true,
      message: "Registration successful! Welcome to Recipe-Driven Grocery.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          address: user.address,
          city: user.city,
          pincode: user.pincode,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    console.error("Registration error DETAILS:", error);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `${field} already exists. Please use a different ${field}.`
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
      error: error.message
    });
  }
};

/*
LOGIN USER
API: POST /api/auth/login
*/
exports.login = async (req, res) => {
  try {
    console.log("=== LOGIN REQUEST ===");
    console.log("Request body:", req.body);
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log("User not found:", email);
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    console.log("User found:", user.email);

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    console.log("Password valid:", isPasswordValid);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);
    console.log("Token generated for user:", user.email);

    res.status(200).json({
      success: true,
      message: "Login successful! Welcome back.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          address: user.address,
          city: user.city,
          pincode: user.pincode,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
      error: error.message
    });
  }
};

/*
GET CURRENT USER
API: GET /api/auth/me
*/
exports.getCurrentUser = async (req, res) => {
  try {
    console.log("=== GET CURRENT USER ===");
    console.log("User ID from token:", req.user?.id);
    
    const user = await User.findById(req.user.id);
    if (!user) {
      console.log("User not found in database");
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    console.log("User found:", user.email);
    
    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        address: user.address,
        city: user.city,
        pincode: user.pincode,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get user data",
      error: error.message
    });
  }
};

/*
LOGOUT USER
API: POST /api/auth/logout
*/
exports.logout = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Logout failed"
    });
  }
};

/*
UPDATE USER PROFILE
API: PUT /api/auth/profile
*/
exports.updateProfile = async (req, res) => {
  try {
    const { name, mobile, address, city, pincode } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (name) user.name = name;
    if (mobile) user.mobile = mobile;
    if (address) user.address = address;
    if (city) user.city = city;
    if (pincode) user.pincode = pincode;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        address: user.address,
        city: user.city,
        pincode: user.pincode,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update profile"
    });
  }
};