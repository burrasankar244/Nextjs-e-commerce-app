import { Product, ProductsResponse } from "@/types/product";

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const BASE_URL = "https://dummyjson.com";

export async function getProducts(limit = 20): Promise<ProductsResponse> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`, {
    next: { revalidate: 60 }, 
  });

  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  return res.json();
}

// Fetch single product
export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error(`Product ${id} not found`);
  return res.json();
}

interface Category {
  slug: string;
  name: string;
  url: string;
}


// Fetch categories 
export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}