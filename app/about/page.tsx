import Image from "next/image"

export default function About() {
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <div className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a')",
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        {/* Content */}
        <div className="relative z-10 text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-indigo-400">ShopVerse</span>
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Delivering premium quality products with trust, speed and excellence.
          </p>
        </div>
      </div>

      {/* MISSION SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
            alt="Shopping"
            width={600}
            height={400}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Our Mission
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We aim to provide high-quality products at affordable prices.
            Our platform is designed for a seamless and secure shopping experience.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Customer satisfaction, fast delivery, and premium quality are our top priorities.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Shop confidently with <span className="font-semibold text-indigo-600">ShopVerse</span>.
          </p>
        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">

          <div className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl mb-4">🚚 Fast Delivery</h4>
            <p className="text-gray-600">
              Quick and reliable shipping with real-time tracking support.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl mb-4">🔒 Secure Payment</h4>
            <p className="text-gray-600">
              Safe and encrypted payment gateway for secure transactions.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl mb-4">💬 24/7 Support</h4>
            <p className="text-gray-600">
              Dedicated support team available anytime you need help.
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}