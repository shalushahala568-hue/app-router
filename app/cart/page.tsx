"use client"
import Image from "next/image"
import { useCart } from "../context/CartContext"

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart()

  return (
    <div className="min-h-screen">
      <h2 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
        Your Cart
      </h2>

      {cart.length === 0 && (
        <div className="text-center text-gray-500 text-lg py-20">
          Your cart is empty.
        </div>
      )}

      <div className="space-y-8">
        {cart.map(item => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Left Section */}
            <div className="flex items-center gap-6">
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={90}
                  height={90}
                  className="object-contain"
                />
              )}

              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {item.title}
                </h3>
                <p className="text-blue-600 font-bold mt-1">
                  ${item.price}
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition font-semibold"
              >
                −
              </button>

              <span className="font-semibold text-lg w-6 text-center">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition font-semibold"
              >
                +
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:scale-105 transition-all duration-300 shadow-md"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      {cart.length > 0 && (
        <div className="mt-14 text-right">
          <div className="text-3xl font-extrabold text-blue-600">
            Total: ${totalPrice.toFixed(2)}
          </div>

          <button className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition-all duration-300">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  )
}