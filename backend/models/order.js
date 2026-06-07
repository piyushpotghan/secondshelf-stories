const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User", // make sure the model name matches your User model
      required: true
    },
    book: {
      type: mongoose.Types.ObjectId,
      ref: "Book", // make sure the model name matches your Book model
      required: true
    },
    status: {
      type: String,
      default: "Order Placed",
      enum: ["Order Placed", "Out for delivery", "Delivered", "Canceled"]
    }
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
