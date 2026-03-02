"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 shadow-md px-6 md:px-16 py-4 flex justify-between items-center">

      <Link href="/" className="text-2xl font-bold text-indigo-600">
        ShopVerse
      </Link>

      <div className="hidden md:flex gap-8 font-medium">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/about">About</Link>
        <Link href="/cart">Cart</Link>
      </div>

      <input
        type="text"
        placeholder="Search products..."
        className="border px-3 py-1 rounded-lg hidden md:block focus:outline-indigo-500"
      />
    </nav>
  )
}