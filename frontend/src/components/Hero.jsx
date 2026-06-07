import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleDiscoverClick = () => {
    navigate("/books"); // 👈 Goes to the All Books page
  };

  return (
    <section className="bg-gray-800 text-white flex flex-col md:flex-row items-center justify-between px-12 py-16 h-[75]">
      <div className="max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Discover Your Next <span className="text-yellow-400">Great Read</span>
        </h1>
        <p className="text-gray-300 mt-4">
          Uncover captivating stories, enriching knowledge, and endless
          inspiration in our curated collection of books.
        </p>
        <button
          onClick={handleDiscoverClick}
          className="mt-6 px-6 py-3 bg-yellow-400 text-black rounded-md text-lg font-medium hover:bg-yellow-500 transition"
        >
          Discover Books
        </button>
      </div>

      {/* Right Illustration */}
      <div className="mt-10 md:mt-0">
        <img
          src="/images/bookstore-shop-exterior-and-man-png.webp"
          alt="Books"
          className="w-[700px]"
        />
      </div>
    </section>
  );
};

export default Hero;
