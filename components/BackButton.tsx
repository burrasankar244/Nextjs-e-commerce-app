"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/products")}
      className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition mb-4"
    >
      ← Back to ProductList
    </button>
  );
}