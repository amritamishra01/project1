import { useState } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 25 },
  { id: 3, name: "The Great Gatsby", category: "Books", price: 15 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 800 },
  { id: 5, name: "Jeans", category: "Clothing", price: 50 },
  { id: 6, name: "Sapiens", category: "Books", price: 20 },
];

export default function App() {
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Electronics", "Books", "Clothing"];

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDE2FF] via-[#FFE6FA] to-[#D7F3FF] p-6 font-sans">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Product List */}
        <div className="backdrop-blur-xl bg-white/30 p-8 rounded-3xl shadow-lg border border-white/50">
          <h1 className="text-3xl font-extrabold text-gray-800 mb-4">Product List</h1>

          {/* Category Buttons */}
          <div className="flex gap-3 mb-6 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${
                    filter === cat
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md"
                      : "bg-white/50 text-gray-700 hover:bg-white shadow-sm"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white/60 backdrop-blur-md rounded-2xl shadow hover:shadow-xl transition-all border border-white/40"
              >
                <h2 className="text-xl font-semibold text-gray-800">{item.name}</h2>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-lg font-bold text-blue-600 mt-2">${item.price}</p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-4 w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 rounded-xl font-semibold hover:opacity-90 transition-all shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart */}
        <div className="backdrop-blur-xl bg-white/30 p-8 rounded-3xl shadow-lg border border-white/50">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-4">Shopping Cart</h2>

          <div className="space-y-4">
            {cart.length === 0 && (
              <p className="text-gray-600">Your cart is empty ✨</p>
            )}

            {cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white/70 p-4 rounded-xl shadow border border-white/40"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-600">${item.price}</p>
                </div>
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 font-semibold hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold mt-6">
            Total:{" "}
            <span className="text-emerald-600">
              $
              {cart.reduce((sum, i) => sum + i.price, 0)}
            </span>
          </h3>
        </div>
      </div>
    </div>
  );
}
