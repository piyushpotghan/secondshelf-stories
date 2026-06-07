const express = require("express");
const router = express.Router(); // ✅ variable is 'router'

// Sample 10 books
const books = [
  {
    id: "1",
    title: "Naruto Vol.1",
    author: "Masashi Kishimoto",
    price: 299,
    desc: "The beginning of Naruto's journey.",
    category: "Manga",
    image: "/images/91RpwagB7uL.jpg",
  },
  {
    id: "2",
    title: "One Piece Vol.1",
    author: "Eiichiro Oda",
    price: 350,
    desc: "The adventure of Monkey D. Luffy.",
    category: "Manga",
    image: "/images/One Piece Vol.1.jpg",
  },
  {
    id: "3",
    title: "Bleach Vol.1",
    author: "Tite Kubo",
    price: 280,
    desc: "Ichigo becomes a Soul Reaper.",
    category: "Manga",
    image: "/images/Bleach Vol.1.jpg",
  },
  { id: "4", title: "Attack on Titan Vol.1", author: "Hajime Isayama", price: 320, desc: "Eren fights titans to save humanity.", image: "/images/Attack on Titan Vol.1.jpg" },
 { id: "5", title: "Sapiens", author: "Yuval Noah Harari", price: 400, desc: "A brief history of humankind.", category: "History", image: "/images/Sapiens.jpg" },
  { id: "6", title: "Guns, Germs, and Steel", author: "Jared Diamond", price: 450, desc: "The fate of human societies.", category: "History", image: "/images/Guns, Germs.jpg" },
  { id: "7", title: "The Silk Roads", author: "Peter Frankopan", price: 380, desc: "A new history of the world.", category: "History", image: "/images/The Silk Roads.jpg" },
  { id: "8", title: "1776", author: "David McCullough", price: 420, desc: "The story of the American Revolution.", category: "History", image: "/images/1776.jpg" },
];

// GET all books
router.get("/", (req, res) => {
  res.json(books);
});

// GET book by ID
router.get("/:id", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (book) res.json(book);
  else res.status(404).json({ message: "Book not found" });
});

// ✅ export the router variable
module.exports = router;
