import Link from "next/link";
import PageWrapper from "./components/PageWrapper";

export const metadata = {
  title: "Home Page | Luxora",
  description: "Discover the best products at Luxora ecommerce platform.",
};

export default function Home() {
  return (
    <PageWrapper>
      <section className="relative text-center py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
        
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

        {/* Heading */}
        <h1 className="relative text-5xl md:text-6xl font-extrabold mb-6 text-gray-900">
          Welcome to <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Luxora</span>
        </h1>

        {/* Subheading */}
        <p className="relative text-gray-700 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover premium products at unbeatable prices. Shop electronics, fashion, and lifestyle items 
          with fast delivery and secure checkout.
        </p>

        {/* Call-to-Action Button */}
        <Link
          href="/products"
          className="relative inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-4 rounded-2xl hover:scale-105 transition-transform duration-300 font-semibold text-lg shadow-lg"
        >
          Shop Now
        </Link>
      </section>
    </PageWrapper>
  );
}