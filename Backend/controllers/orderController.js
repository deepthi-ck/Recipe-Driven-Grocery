const Order = require("../models/OrderModel");

/*
CREATE NEW ORDER
API: POST /api/orders
*/
exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      subtotal,
      tax,
      deliveryCharge,
      total,
      storeName,
      customerDetails,
      paymentMethod,
      recipeTitle
    } = req.body;

    // Validate required fields
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required"
      });
    }

    if (!customerDetails || !customerDetails.name || !customerDetails.phone || !customerDetails.address) {
      return res.status(400).json({
        success: false,
        message: "Customer details are required"
      });
    }

    if (!storeName) {
      return res.status(400).json({
        success: false,
        message: "Store name is required"
      });
    }

    const order = new Order({
      items,
      subtotal,
      tax,
      deliveryCharge,
      total,
      storeName,
      customerDetails,
      paymentMethod: paymentMethod || 'cod',
      recipeTitle: recipeTitle || '',
      orderStatus: 'pending',
      paymentStatus: 'pending'
    });

    const savedOrder = await order.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: {
        orderId: savedOrder.orderId,
        orderStatus: savedOrder.orderStatus,
        total: savedOrder.total
      }
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET ALL ORDERS
API: GET /api/orders
*/
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET ORDER BY ID
API: GET /api/orders/:id
*/
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }
    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error("Error fetching order by ID:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
GET ORDER BY ORDER ID
API: GET /api/orders/orderId/:orderId
*/
exports.getOrderByOrderId = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }
    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error("Error fetching order by orderId:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
UPDATE ORDER STATUS
API: PATCH /api/orders/:id/status
*/
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }
    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
DELETE ORDER
API: DELETE /api/orders/:id
*/
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }
    res.status(200).json({
      success: true,
      message: "Order deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};