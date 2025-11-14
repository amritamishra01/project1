export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="bg-white p-6 shadow-xl rounded-2xl h-fit">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      {cart.length === 0 && (
        <p className="text-gray-500">Your cart is empty.</p>
      )}

      <div className="flex flex-col gap-3">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
          >
            <div>
              <div className="font-semibold">
                {item.name} (x{item.qty})
              </div>
              <div className="text-gray-600 text-sm">
                ${item.price * item.qty}
              </div>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 text-xl font-bold">
        Total: <span className="text-green-600">${total}</span>
      </div>
    </div>
  );
}
