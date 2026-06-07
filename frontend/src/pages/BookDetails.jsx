import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const BookDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    fetch(`http://localhost:1000/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data))
      .catch((err) => console.error("Error fetching book details:", err));
  }, [id]);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-xl text-gray-600">Loading book details...</p>
      </div>
    );
  }

  return (
    
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <button
  onClick={() => navigate("/books")}
  className="mb-6 flex items-center gap-2 bg-gray-400 hover:bg-gray-100 text-gray-800 px-5 py-3 rounded-xl shadow-md font-semibold transition"
>
  ← Back to Books
</button>
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-10 p-8"> 

          {/* Book Cover */}
          <div className="flex justify-center items-center bg-gray-500 rounded-2xl p-6">
            <img
              src={book.image}
              alt={book.title}
              className="w-full max-w-sm h-[500px] object-contain drop-shadow-2xl hover:scale-105 transition duration-300"
            />
          </div>
          

          {/* Book Details */}
          <div className="flex flex-col justify-center">

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-4 w-fit">
              {book.category || "Book"}
            </span>

            <h1 className="text-5xl font-extrabold text-gray-900 mb-3">
              {book.title}
            </h1>

            <p className="text-xl text-gray-600 mb-4">
              by <span className="font-semibold">{book.author}</span>
            </p>

            <div className="text-4xl font-bold text-black mb-6">
              ₹{book.price}
            </div>

            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              {book.desc}
            </p>

            {user ? (
              <div className="flex flex-col sm:flex-row gap-4">
                <button
  onClick={() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingBook = cart.find((item) => item.id === book.id);

    if (existingBook) {
      existingBook.quantity += 1;
    } else {
      cart.push({
        ...book,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Book added to cart!");
  }}
  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-lg transition"
>
  🛒 Add to Cart
</button>
                <button className="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-semibold text-lg transition">
                  ❤️ Add to Favorites
                </button>
              </div>
            ) : (
              <div className="bg-yellow-100 text-yellow-800 p-4 rounded-xl font-medium">
                Please login to add this book to your cart or favorites.
              </div>
            )}

            {/* Extra Information */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-gray-100 p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Category</p>
                <p className="font-semibold">
                  {book.category || "General"}
                </p>
              </div>
              

              <div className="bg-gray-100 p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Availability</p>
                <p className="font-semibold text-green-600">
                  In Stock
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BookDetails;