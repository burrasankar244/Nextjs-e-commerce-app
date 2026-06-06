"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const handleAdd = () => {
    addItem({ ...product, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full py-3 rounded-xl font-semibold transition ${
        added
          ? "bg-green-500 text-white"
          : "bg-blue-400 text-white hover:bg-blue-600"
      }`}
    >
      {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}