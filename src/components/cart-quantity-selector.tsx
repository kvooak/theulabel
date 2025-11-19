"use client";

import { useCart } from "@/lib/card-context";

interface CartQuantitySelectorProps {
  cartId: string;
  quantity: number;
}

export function CartQuantitySelector({ cartId, quantity }: CartQuantitySelectorProps) {
  const { updateQuantity } = useCart();

  return (
    <div className="flex items-center justify-center gap-3 border border-gray-800 rounded-full px-4 py-2 w-fit">
      <button
        onClick={() => updateQuantity(cartId, quantity - 1)}
        className="text-gray-800 hover:opacity-60 font-semibold"
      >
        −
      </button>
      <span className="w-8 text-center font-semibold text-sm">{quantity}</span>
      <button
        onClick={() => updateQuantity(cartId, quantity + 1)}
        className="text-gray-800 hover:opacity-60 font-semibold"
      >
        +
      </button>
    </div>
  );
}
