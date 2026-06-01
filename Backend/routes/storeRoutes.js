const express = require("express");
const router = express.Router();

// Get all stores
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Stores route working"
  });
});

// Get single store
router.get("/:id", (req, res) => {
  res.json({
    success: true,
    message: "Get single store route working",
    id: req.params.id
  });
});

module.exports = router;