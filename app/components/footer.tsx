"use client"

import Link from "next/link"

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",   // 🔥 smooth scrolling
    })
  }

  return (
    <footer className="bg-black text-gray-300 pt-12 pb-6 mt-16">

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            ShopVerse
          </h2>
          <p className="text-gray-400">
            Your trusted online shopping destination for quality and value.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact
          </h3>
          <p>Email: support@shopverse.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

      </div>

      {/* Back To Top */}
      <div className="text-center mt-8">
        <button
          onClick={scrollToTop}
          className="text-indigo-400 hover:text-white transition"
        >
          ↑ Back to Top
        </button>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 mt-6 border-t border-gray-800 pt-6">
        © 2026 ShopVerse. All rights reserved.
      </div>
    </footer>
  )
}