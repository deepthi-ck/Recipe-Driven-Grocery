const express = require("express");
const router = express.Router();

// Get user profile
router.get("/profile", (req, res) => {
  res.json({
    success: true,
    message: "User profile route working"
  });
});

// Update user
router.put("/:id", (req, res) => {
  res.json({
    success: true,
    message: "Update user route working",
    id: req.params.id
  });
});

module.exports = router;