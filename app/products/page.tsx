import { getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";
import PageWrapper from "../components/PageWrapper";
import { Product } from "../types";

interface ProductsPageProps {
  searchParams?: { q?: string };
}

export default async function Products({ searchParams }: ProductsPageProps) {
  const products: Product[] = await getProducts();
  const query = (searchParams?.q || "").toLowerCase();

  const filteredProducts = products.filter((product: Product) => {
    const title = product.title?.toLowerCase() || "";
    const description = product.description?.toLowerCase() || "";
    return title.includes(query) || description.includes(query);
  });

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            {query ? `Results for "${query}"` : "All Products"}
          </h2>
          <span className="text-gray-500 text-sm md:text-base">
            ({filteredProducts.length} items)
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}