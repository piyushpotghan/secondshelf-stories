// src/components/RecentBooks.jsx
import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const RecentBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:1000/api/books") // Fetch all books
      .then((res) => res.json())
      .then((data) => {
        setBooks(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching books:", err);
        setBooks([]);
        setLoading(false);
      });
  }, []);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  // Auto-scroll
  useEffect(() => {
    if (!books.length) return;

    const slider = sliderRef.current;
    let scrollAmount = 0;
    const cardWidth = 220;

    const interval = setInterval(() => {
      if (slider) {
        scrollAmount += cardWidth;
        if (scrollAmount >= cardWidth * books.length) {
          slider.scrollTo({ left: 0, behavior: "auto" });
          scrollAmount = 0;
        } else {
          slider.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [books]);

  if (loading)
    return <p className="text-center py-10 text-white">Loading books...</p>;
  if (!books.length)
    return <p className="text-center py-10 text-white">No books found.</p>;

  const handleBookClick = (book) => {
    alert(
      `Title: ${book.title}\nAuthor: ${book.author}\nPrice: ₹${book.price}`
    );
  };

  return (
    <section className="px-4 py-8 bg-gray-800 relative">
      <h2 className="text-2xl md:text-5xl font-bold text-cyan-400 mb-6 text-left">
        Recent Books
      </h2>

      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-900 text-white p-2 rounded-full shadow hover:bg-gray-700 z-10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Scrollable Books */}
        <div
          ref={sliderRef}
          className="flex space-x-4 overflow-x-hidden pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {[...books, ...books].map((book, i) => (
            <div
              key={`${book._id || book.id || "recent"}-${i}`} // Unique key
              className="w-[180px] sm:w-[200px] md:w-[220px] flex-shrink-0 bg-gray-900 rounded-lg shadow-md hover:scale-105 transition-transform duration-200 cursor-pointer snap-start"
              onClick={() => handleBookClick(book)}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-lg">
                <img
                  src={
                    book.image ||
                    book.url ||
                    book.imageUrl ||
                    (book.filename
                      ? `http://localhost:1000/uploads/${book.filename}`
                      : "https://via.placeholder.com/200x300?text=No+Image")
                  }
                  alt={book.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/200x300?text=No+Image";
                  }}
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm md:text-base font-semibold text-white line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-300 text-xs md:text-sm">
                  Author: {book.author}
                </p>
                <p className="text-gray-200 text-xs mt-1 line-clamp-2">
                  {book.desc?.slice(0, 60) || "..."}
                </p>
                <p className="text-white font-bold mt-2 text-sm md:text-base">
                  ₹{book.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-900 text-white p-2 rounded-full shadow hover:bg-gray-700 z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default RecentBooks;
