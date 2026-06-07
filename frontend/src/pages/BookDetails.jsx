import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const BookDetails = () => {
  const { id } = useParams();
  const { user } = useAuth(); // ✅ get logged-in user
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:1000/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data))
      .catch((err) => console.error("Error fetching book details:", err));
  }, [id]);

  if (!book) {
    return <p className="text-center text-gray-400 mt-10">Loading book details...</p>;
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-[80vh] p-6 bg-gray-900 text-white">
      {/* Book Image */}
      <div className="w-full md:w-1/3 flex justify-center mb-6 md:mb-0">
        <img
          src={book.image}
          alt={book.title}
          className="w-64 h-80 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Book Details */}
      <div className="md:w-2/3 md:pl-10">
        <h2 className="text-3xl font-bold mb-2">{book.title}</h2>
        <p className="text-lg text-gray-400 mb-2">By {book.author}</p>
        <p className="text-xl text-green-400 font-semibold mb-4">₹{book.price}</p>
        <p className="text-gray-300 mb-6">{book.desc}</p>

        {/* Buttons only if logged in */}
        {user ? (
          <div className="flex space-x-4">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
              Add to Cart
            </button>
            <button className="px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg transition">
              Add to Favorite ❤️
            </button>
          </div>
        ) : (
          <p className="text-yellow-400 mt-4">
            Please login to add this book to your cart or favorites.
          </p>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
