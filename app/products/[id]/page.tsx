import Image from "next/image"
import { Metadata } from "next"

/* 🔥 This sets the TAB TITLE */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {

  const { id } = await params

  const res = await fetch(
    `https://fakestoreapi.com/products/${id}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    return { title: "Product Not Found" }
  }

  const product = await res.json()

  return {
    title: product.title,   // 👈 THIS changes tab name
    description: product.description,
  }
}

/* 🔥 Product Detail Page */
export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params  

  if (!id) {
    return <h1>Invalid Product</h1>
  }

  const res = await fetch(
    `https://fakestoreapi.com/products/${id}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    return <h1>Product Not Found</h1>
  }

  const product = await res.json()

  return (
    <div className="min-h-screen p-10 flex justify-center">
      <div className="max-w-4xl grid md:grid-cols-2 gap-10">

        {/* IMAGE */}
        <div className="flex justify-center items-center">
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={300}
            className="object-contain"
          />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-4">
            {product.description}
          </p>

          <p className="text-2xl font-bold text-indigo-600 mb-6">
            ${product.price}
          </p>
        </div>

      </div>
    </div>
  )
}