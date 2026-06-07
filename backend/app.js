const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 1000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve book images

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// Routes
const authRouter = require("./routes/authRoutes"); // auth routes
const bookRouter = require("./routes/book"); // book routes

app.use("/api/auth", authRouter);
app.use("/api/books", bookRouter);

// Root route
app.get("/", (req, res) => {
  res.send("📚 Bookstore API running successfully");
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
