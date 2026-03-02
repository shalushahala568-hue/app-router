export default function ProductLoading() {
  return (
    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 py-20 animate-pulse">
      
      {/* Image Skeleton */}
      <div className="bg-gray-200 rounded-2xl h-[400px]" />

      {/* Content Skeleton */}
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="h-6 bg-gray-200 rounded w-1/4" />
        <div className="h-12 bg-gray-300 rounded-xl w-40 mt-6" />
      </div>

    </div>
  )
}