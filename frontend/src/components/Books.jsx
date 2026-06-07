import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-semibold mb-6 text-center">All Books</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book, index) => (
          <Link
            key={`${book._id || book.id || "book"}-${index}`}
            to={`/book/${book._id || book.id || index}`}
          >
            <div className="bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition">
              <img
                src={
                  book.image?.startsWith("http")
                    ? book.image
                    : `http://localhost:1000/uploads/${book.image}`
                }
                alt={book.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x400?text=No+Image";
                }}
              />
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-400">{book.author}</p>
              <p className="text-blue-400 font-bold mt-2">₹{book.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Books;

