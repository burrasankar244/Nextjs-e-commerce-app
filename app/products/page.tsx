import { Suspense } from "react";
import type { Metadata } from "next";

import ProductList from "@/components/ProductList";
import { getProducts, getCategories } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products — My Store",
  description: "description here",
  keywords: ["shopping", "products", "ecommerce", "deals"],
  openGraph: {
    title: "Shop All Products — My Store",
    description: "description here",
    type: "website",
    url: "https://mystore.com/products",
    images: [
      {
        url: "https://mystore.com/og-products.jpg",
        width: 1200,
        height: 630,
        alt: "mystore Products",
      },
    ],
  },
};

// Parallel fetch: both run simultaneously, not sequentially
async function ProductsContent() {
  const [productsData, categories] = await Promise.all([
    getProducts(15),
    getCategories(),
  ]);

  return (
    <div className="flex gap-8">
      <aside className="w-48 shrink-0">
        <h2 className="font-bold text-gray-700 mb-3">Category List</h2>
        <ul className="space-y-1">
          {categories.slice(0, 10).map((cat) => (
            <li key={cat.slug}>
              <a
                href={`/products?category=${cat}`}
                className="text-sm text-gray-600 hover:text-blue-600 transition capitalize block py-1"
              >
                {cat.name}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1">
        <p className="text-gray-500 text-sm mb-4">
          {productsData.total} products found
        </p>
        <ProductList products={productsData.products} />
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">All Products</h1>

      {/* Suspense: shows fallback while ProductsContent is streaming */}
      <Suspense fallback={<p className="text-gray-400">Loading products...</p>}>
        <ProductsContent />
      </Suspense>
    </main>
  );
}