import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const updateQuantity = (id, action) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        if (action === "increase") {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        if (
          action === "decrease" &&
          item.quantity > 1
        ) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }
      }

      return item;
    });

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

 return (
  <div className="min-h-screen bg-gray-900 py-10 px-4">
    <div className="max-w-7xl mx-auto">

      <h1 className="text-5xl font-extrabold text-white mb-8">
        🛒 My Cart
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            Your Cart is Empty 📚
          </h2>
          <p className="text-gray-500 mt-3">
            Add some books and start your reading journey.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-lg p-5 flex flex-col md:flex-row gap-6 items-center hover:shadow-2xl transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-40 h-56 object-contain bg-gray-100 rounded-2xl p-2"
                />

                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {item.title}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {item.author}
                  </p>

                  <p className="text-2xl font-bold text-emerald-600 mt-3">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, "decrease")
                      }
                      className="w-10 h-10 rounded-full bg-gray-900 hover:bg-gray-400 font-bold"
                    >
                      −
                    </button>

                    <span className="text-xl text-black font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, "increase")
                      }
                      className="w-10 h-10 rounded-full bg-gray-900 hover:bg-gray-400 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold"
                >
                  🗑 Remove
                </button>
              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-3xl shadow-xl p-8 h-fit sticky top-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-lg mb-3">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between text-lg mb-3">
              <span>Shipping</span>
              <span className="text-green-600">
              </span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-emerald-600">
                ₹{totalPrice}
              </span>
            </div>

            <button className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl text-lg font-bold transition">
              Proceed to Checkout
            </button>

            <button className="w-full mt-3 border-2 border-gray-300 hover:bg-gray-100 text-gray-700 py-4 rounded-2xl text-lg font-semibold transition">
              Continue Shopping
            </button>
          </div>

        </div>
      )}
    </div>
  </div>
);
};
export default Cart;