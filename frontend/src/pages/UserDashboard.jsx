import React from "react";
import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome back, {user?.name || "Reader"} 👋
          </h1>
          <p className="text-white mt-2">
            Manage your books, orders and reading journey.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-gray-900 font-bold uppercase">
              Cart Items
            </h2>
            <p className="text-5xl font-bold text-blue-600 mt-2">
              0
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-gray-900 font-bold  text-sm uppercase">
              Favorite Books
            </h2>
            <p className="text-5xl font-bold text-pink-600 mt-2">
              0
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-gray-900 font-bold text-sm uppercase">
              Orders
            </h2>
            <p className="text-5xl font-bold text-green-600 mt-2">
              0
            </p>
          </div>

        </div>

        {/* Quick Actions */}
        <h2 className="text-2xl font-bold text-gray-900  mb-4">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-gray-900 ">
            <h3 className="text-xl font-bold">📚 Browse Books</h3>
            <p className="  mt-2">
              Discover your next read.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-gray-900 ">
            <h3 className="text-xl font-bold">🛒 My Cart</h3>
            <p className=" mt-2">
              Review selected books.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-gray-900">
            <h3 className="text-xl font-bold">❤️ Favorites</h3>
            <p className="text-gray-500 mt-2">
              Books you've saved.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-gray-900">
            <h3 className="text-xl font-bold">📦 Orders</h3>
            <p className="text-gray-500 mt-2">
              Track your purchases.
            </p>
          </div>

        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-gray-900">
          <h2 className="text-2xl font-bold mb-4">
            Recent Activity
          </h2>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center text-gray-900 font-bold ">
            <p className="text-gray-900">
              No activity yet. Start exploring books! 📖
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;