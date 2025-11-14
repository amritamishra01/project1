export default function ProductCard({ product, addToCart }) {
  return (
    <div className="border p-4 rounded-xl shadow-sm hover:shadow-lg transition bg-white">
      <div className="text-lg font-semibold">{product.name}</div>
      <div className="text-gray-500 text-sm">{product.category}</div>
      <div className="text-blue-600 font-bold mt-2">${product.price}</div>

      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg w-full"
      >
        Add to Cart
      </button>
    </div>
  );
}
