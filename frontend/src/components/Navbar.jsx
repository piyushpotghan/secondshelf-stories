import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // Simulated authentication check (replace with real AuthContext or localStorage)
  const isLoggedIn = localStorage.getItem("token"); // or use context: const { user } = useAuth();

  // Helper to add active style
  const linkClasses = (path) =>
    `hover:text-cyan-400 transition-colors duration-200 ${
      location.pathname === path ? "text-cyan-400 font-bold" : ""
    }`;

  return (
    <nav className="bg-gray-900 text-white px-8 py-6 flex justify-between items-center shadow-md">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-cyan-400">
        SecondShelf Stories
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <ul className="hidden md:flex gap-6 text-lg">
          <li>
            <Link to="/" className={linkClasses("/")}>
              Home
            </Link>
          </li>
          
          <li>
            <Link to="/about" className={linkClasses("/about")}>
              About Us
            </Link>
          </li>
          <li>
            <Link to="/books" className={linkClasses("/books")}>
              All Books
            </Link>
          </li>

          {/* Show only when logged in */}
          {isLoggedIn && (
            <>
              <li>
                <Link to="/User/Dashboard" className={linkClasses("/User/Dashboard")}>
                  Dashboard
                </Link>
              </li>
              <Link
  to="/cart"
>
  🛒 Cart
</Link>
              <li>
               <Link to="/profile" className={linkClasses("/profile")}>
                  Profile
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Buttons */}
        <div className="flex gap-4">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-cyan-400 rounded-md hover:bg-cyan-400 hover:text-black transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-cyan-400 text-black rounded-md hover:bg-cyan-500 transition"
              >
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/"; // logout redirect
              }}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

