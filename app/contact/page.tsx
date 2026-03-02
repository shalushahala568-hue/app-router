export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto py-20 px-6">

      {/* Gradient Heading */}
      <h1 className="text-5xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
        Contact Us
      </h1>

      {/* Description */}
      <p className="text-gray-600 text-lg mb-14 text-center max-w-2xl mx-auto leading-8">
        We'd love to hear from you. Feel free to reach out to us using the
        information below.
      </p>

      {/* Contact Card */}
      <div className="bg-white/90 backdrop-blur-md border border-gray-200 shadow-lg rounded-2xl p-10 space-y-8 hover:shadow-2xl transition-all duration-300">

        <div>
          <h3 className="font-semibold text-gray-900 text-xl mb-2">
            📧 Email
          </h3>
          <p className="text-gray-600">
            support@Ecom.com
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 text-xl mb-2">
            📞 Phone
          </h3>
          <p className="text-gray-600">
            +91 98765 43210
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 text-xl mb-2">
            📍 Address
          </h3>
          <p className="text-gray-600 leading-7">
            123 Tech Street, Bangalore, India
          </p>
        </div>

      </div>

    </section>
  )
}