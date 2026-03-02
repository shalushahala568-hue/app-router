import Link from "next/link"

export default function Home() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center text-center overflow-hidden">

      {/* Background Shopping Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8')",
        }}
      ></div>

      {/* Blur + Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Welcome to <span className="text-indigo-400">ShopVerse</span>
        </h1>

        <p className="mb-8 text-lg md:text-xl text-gray-200">
          Experience modern shopping with premium products,
          secure checkout, and fast delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">

          {/* Shop Now */}
          <Link
            href="/products"
            className="bg-indigo-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-xl hover:scale-105"
          >
            Shop Now
          </Link>

          {/* Learn More */}
          <Link
            href="/about"
            className="border-2 border-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-black transition duration-300 hover:scale-105"
          >
            Learn More
          </Link>

        </div>
      </div>
    </div>
  )
}