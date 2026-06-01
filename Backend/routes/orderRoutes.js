const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

// Public routes
router.post("/", orderController.createOrder);
router.get("/", orderController.getAllOrders);
router.get("/:id", orderController.getOrderById);
router.get("/orderId/:orderId", orderController.getOrderByOrderId);
router.patch("/:id/status", orderController.updateOrderStatus);
router.delete("/:id", orderController.deleteOrder);

module.exports = router;