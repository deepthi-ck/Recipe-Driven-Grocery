const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create upload directories
const uploadDirs = [
  path.join(__dirname, "..", "uploads", "recipes"),
  path.join(__dirname, "..", "uploads", "products")
];

uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("✅ Created uploads directory:", dir);
  }
});

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let dest = path.join(__dirname, "..", "uploads", "recipes");
    if (req.baseUrl && req.baseUrl.includes("products")) {
      dest = path.join(__dirname, "..", "uploads", "products");
    }
    cb(null, dest);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    const prefix = req.baseUrl && req.baseUrl.includes("products") ? "product" : "recipe";
    cb(null, prefix + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedFileTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpeg, jpg, png, gif, webp)"));
  }
};

// Create multer upload instance
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: fileFilter
});

module.exports = upload;