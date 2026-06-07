const express = require("express");
const router = express.Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// Create an order (user)
router.post("/create-order", authenticateToken, async (req, res) => {
  try {
    const { bookId, quantity } = req.body;
    if (!bookId || !quantity) {
      return res.status(400).json({ message: "Book and quantity are required" });
    }

    const user = await User.findById(req.user.id);
    user.orders.push({
      book: bookId,
      quantity,
      status: "placed" // default status
    });

    await user.save();
    res.status(201).json({ message: "Order placed successfully", orders: user.orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get all orders for the logged-in user
router.get("/my-orders", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("orders.book", "title author price");
    res.status(200).json({ orders: user.orders });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Cancel an order (user)
router.patch("/cancel-order/:orderId", authenticateToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    const user = await User.findById(req.user.id);
    const order = user.orders.id(orderId);

    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.status === "completed") return res.status(400).json({ message: "Cannot cancel a completed order" });

    order.status = "cancelled";
    await user.save();
    res.status(200).json({ message: "Order cancelled", order });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Admin: Get all orders from all users
router.get("/all-orders", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admins only" });
    }

    const users = await User.find({ "orders.0": { $exists: true } })
      .select("username email orders")
      .populate("orders.book", "title author price");

    const allOrders = [];
    users.forEach(user => {
      user.orders.forEach(order => {
        allOrders.push({
          orderId: order._id,
          book: order.book,
          quantity: order.quantity,
          status: order.status,
          orderedAt: order.orderedAt,
          user: {
            id: user._id,
            username: user.username,
            email: user.email
          }
        });
      });
    });

    res.status(200).json({ orders: allOrders });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Admin: Update order status
router.patch("/update-order/:userId/:orderId", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Admins only" });

    const { userId, orderId } = req.params;
    const { status } = req.body; // expected: 'placed', 'travelling', 'completed', 'cancelled'

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const order = user.orders.id(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await user.save();
    res.status(200).json({ message: "Order status updated", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;


