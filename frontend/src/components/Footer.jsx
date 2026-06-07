// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-8 py-8 mt-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold text-cyan-400 mb-4">ALL Books</h2>
          <p className="text-gray-300">
            Your one-stop platform to explore and buy all kinds of books.  
            We provide the best selection for students and book lovers.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-cyan-400 mb-4">Quick Links</h2>
          <ul className="text-gray-300 space-y-2">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">About Us</li>
            <li className="hover:text-cyan-400 cursor-pointer">All Books</li>
            <li className="hover:text-cyan-400 cursor-pointer">Profile</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-cyan-400 mb-4">Contact</h2>
          <p className="text-gray-300">Email: info@allbooks.com</p>
          <p className="text-gray-300">Phone: +91 12345 67890</p>
          <p className="text-gray-300">Address: 123 Book Street, City, India</p>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} ALL Books. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
