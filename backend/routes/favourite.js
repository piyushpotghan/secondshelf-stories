const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Book = require("../models/book");
const { authenticateToken } = require("./userAuth");

// Add a book to favourites
router.post("/add-favourite/:bookId", authenticateToken, async (req, res) => {
  try {
    const { bookId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if the book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Check if already in favourites
    if (user.favourites.includes(bookId)) {
      return res.status(400).json({ message: "Book already in favourites" });
    }

    user.favourites.push(bookId);
    await user.save();

    res.json({ message: "Book added to favourites", favourites: user.favourites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Remove a book from favourites
router.delete("/remove-favourite/:bookId", authenticateToken, async (req, res) => {
  try {
    const { bookId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.favourites = user.favourites.filter(id => id.toString() !== bookId);
    await user.save();

    res.json({ message: "Book removed from favourites", favourites: user.favourites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get all favourite books of the user
router.get("/favourites", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favourites");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ favourites: user.favourites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
