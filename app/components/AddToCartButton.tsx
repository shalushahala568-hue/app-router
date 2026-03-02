"use client";
import { useCart } from "../context/CartContext";

// Define a Product type
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity?: number;
}

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
    >
      Add to Cart
    </button>
  );
}