const express = require("express");
const router = express.Router();

// Get cart
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Cart route working"
  });
});

// Add to cart
router.post("/add", (req, res) => {
  res.json({
    success: true,
    message: "Add to cart route working"
  });
});

// Remove from cart
router.delete("/remove/:itemId", (req, res) => {
  res.json({
    success: true,
    message: "Remove from cart route working",
    itemId: req.params.itemId
  });
});

module.exports = router;