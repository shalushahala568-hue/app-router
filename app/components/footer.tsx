"use client"

import Link from "next/link"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <footer className="bg-black text-gray-400 mt-20 border-t border-gray-800">
      
      {/* Back To Top */}
      <div
        onClick={scrollToTop}
        className="bg-gray-900 text-center py-4 cursor-pointer hover:bg-gray-800 transition font-medium tracking-wide"
      >
        Back to Top ↑
      </div>

      {/* Navigation Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Column 1 */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Shop</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/products" className="hover:text-white transition">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-white transition">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Company</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Support</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/products" className="hover:text-white transition">
                Browse Products
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Help Center
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Account</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/cart" className="hover:text-white transition">
                View Cart
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Luxora. All rights reserved.
      </div>

    </footer>
  )
}