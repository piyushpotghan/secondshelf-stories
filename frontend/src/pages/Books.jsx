import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:1000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (book.category || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-5xl font-extrabold text-center text-white  mb-8">
        📚 All Books 
      </h1>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <input
          type="text"
          placeholder="🔍 Search books, authors, categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-5 py-3 rounded-xl border border-white shadow-md focus:outline-none focus:ring-2 focus:ring-white text-white"
        />
      </div>

      {filteredBooks.length === 0 ? (
        <div className="text-center text-gray-600 text-xl">
          No books found 📚
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredBooks.map((book) => (
            <Link key={book.id} to={`/book/${book.id}`}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                
                <div className="bg-gray-100 p-4">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-96 object-contain"
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-bold text-gray-900 min-h-[56px]">
                    {book.title}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {book.author}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-emerald-600">
                      ₹{book.price}
                    </span>

                    <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                      {book.category || "Book"}
                    </span>
                  </div>

                  <button className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
                    View Details
                  </button>
                </div>

              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;