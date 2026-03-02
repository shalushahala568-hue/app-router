"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import Image from "next/image"
import { useCart } from "../context/CartContext"

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const { addToCart } = useCart()

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col h-[420px] hover:shadow-xl transition duration-300"
          >

            {/* CLICKABLE AREA */}
            <Link href={`/products/${product.id}`} className="flex-1">
              
              <div className="h-[150px] flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={120}
                  height={120}
                  className="object-contain h-[120px]"
                />
              </div>

              <div className="mt-4">
                <h2 className="font-semibold text-sm line-clamp-2">
                  {product.title}
                </h2>

                <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                  {product.description}
                </p>

                <p className="font-bold mt-3 text-lg">
                  ${product.price}
                </p>
              </div>

            </Link>

            {/* BUTTON (NOT INSIDE LINK) */}
            <button
              onClick={() => addToCart(product)}
              className="mt-4 bg-indigo-600 text-white py-2 rounded-full hover:bg-indigo-700 transition"
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}