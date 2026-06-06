import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AddToCartButton from "@/components/AddToCartBtn";
import Breadcrumb from "@/components/Breadcrumb";
import BackButton from "@/components/BackButton"
import { getProduct } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ id: string }>; 
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const product = await getProduct(id);
    return {
      title: `${product.title} — ShopNext`,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [{ url: product.thumbnail, width: 800, height: 800, alt: product.title }],
      },
    };
  } catch {
    return {
      title: "Product Not Found — ShopNext",
      description: "The requested product could not be found.",
    };
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params; 

  let product;
  try {
    product = await getProduct(id);
  } catch {
    notFound();
  }

  if (!product) notFound();

  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <main className="p-8">
      <BackButton />
      <Breadcrumb />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
        <div className="space-y-4">
          <img
            src={product.images[0] || product.thumbnail}
            alt={product.title}
            className="w-full rounded-2xl object-cover aspect-square"
          />
          <div className="flex gap-2 overflow-x-auto">
            {product.images.slice(1, 4).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.title} view ${i + 2}`}
                className="w-24 h-24 object-cover rounded-lg shrink-0"
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-blue-600 uppercase tracking-wide font-medium">
            {product.brand}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.title}</h1>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-3xl font-black text-gray-900">${discountedPrice}</span>
            <span className="text-lg text-gray-400 line-through">${product.price}</span>
          </div>
          <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>
          <div className="mt-6 flex items-center gap-4">
            <span className="font-semibold">{product.rating}</span>
            <span className="text-gray-400">|</span>
            <span className={`text-sm font-medium ${product.stock > 10 ? "text-green-500" : "text-orange-500"}`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>
          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}