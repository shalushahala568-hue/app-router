export const metadata = {
  title: "About Us - Ecom",
}

export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto py-20 px-6">

      {/* Gradient Heading */}
      <h1 className="text-5xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
        About Ecom
      </h1>

      {/* Description */}
      <p className="text-gray-600 leading-8 mb-12 text-lg text-center max-w-3xl mx-auto">
        Ecom is a modern ecommerce platform built using Next.js App Router.
        Our mission is to provide high-quality products with a fast, seamless,
        and optimized shopping experience.
      </p>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-10 mt-10">

        {/* Card 1 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-md rounded-2xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="font-semibold text-gray-900 text-xl mb-4">
            🚚 Fast Delivery
          </h3>
          <p className="text-gray-600 leading-7">
            We ensure quick shipping and reliable service for every order placed on our platform.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-md rounded-2xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="font-semibold text-gray-900 text-xl mb-4">
            🔒 Secure Payment
          </h3>
          <p className="text-gray-600 leading-7">
            Your transactions are fully encrypted and protected with advanced security measures.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-md rounded-2xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="font-semibold text-gray-900 text-xl mb-4">
            ⭐ Quality Products
          </h3>
          <p className="text-gray-600 leading-7">
            We carefully select premium items to ensure customer satisfaction and trust.
          </p>
        </div>

      </div>
    </section>
  )
}