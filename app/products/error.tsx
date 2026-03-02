"use client"

import { useEffect } from "react"

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Products Error:", error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">

      <div className="bg-white shadow-2xl rounded-3xl p-12 text-center max-w-lg border border-gray-200">

        {/* Icon */}
        <div className="text-6xl mb-6">⚠️</div>

        <h2 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-red-500 to-pink-600 bg-clip-text text-transparent">
          Failed to Load Products
        </h2>

        <p className="text-gray-600 mb-8 leading-7">
          Something went wrong while fetching products.
          Please check your internet connection and try again.
        </p>

        <button
          onClick={() => reset()}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transform transition duration-300 text-white px-8 py-3 rounded-full shadow-lg"
        >
          Try Again
        </button>

      </div>

    </div>
  )
}