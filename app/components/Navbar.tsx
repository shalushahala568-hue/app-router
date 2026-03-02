"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

// Search Sub-component
function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        router.push(`/products?q=${searchQuery.trim()}`);
      } else if (searchQuery === "" && searchParams.get("q")) {
        router.push(`/products`);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, router, searchParams]);

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
      />
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
    </div>
  );
}

// Navbar Component
export default function Navbar() {
  const { cart } = useCart();
  const cartItemsCount = cart.reduce((total, item) => total + (item.quantity || 0), 0);

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-white">
            Luxora
            <span className="text-yellow-300"></span>
          </Link>

          {/* Search (desktop only) */}
          <div className="hidden md:block flex-1 max-w-xl mx-8">
            <Suspense fallback={<div className="h-10 w-full bg-white/30 animate-pulse rounded-full" />} >
              <SearchBar />
            </Suspense>
          </div>

          {/* Navigation Links & Cart */}
          <div className="flex items-center space-x-6">
            {["Home", "Products", "About", "Contact"].map((link) => (
              <Link
                key={link}
                href={`/${link === "Home" ? "" : link.toLowerCase()}`}
                className="text-white hover:text-yellow-300 font-semibold text-sm md:text-base transition-colors duration-300"
              >
                {link}
              </Link>
            ))}

            {/* Cart Icon */}
            <Link href="/cart" className="relative p-2 text-white hover:bg-white/20 rounded-full transition-colors duration-300">
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-yellow-400 text-gray-900 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}