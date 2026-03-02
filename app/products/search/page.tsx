export default function SearchPage({
  searchParams,
}: {
  searchParams: { query?: string }
}) {
  return (
    <section className="max-w-5xl mx-auto py-16 px-6">

      <div className="bg-white shadow-xl rounded-2xl p-10 border border-gray-200">

        <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Search Results
        </h2>

        {searchParams.query ? (
          <div className="bg-gray-100 p-6 rounded-xl">
            <p className="text-gray-600 mb-2 text-lg">
              You searched for:
            </p>
            <p className="text-2xl font-bold text-blue-600">
              "{searchParams.query}"
            </p>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 p-6 rounded-xl">
            No search query provided.
          </div>
        )}

      </div>

    </section>
  )
}