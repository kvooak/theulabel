"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { type CartItem, useCart } from "@/lib/card-context.tsx";
import { CartQuantitySelector } from "@/components/cart-quantity-selector.tsx";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { removeItem } = useCart();

  return (
    <div className="grid grid-cols-12 gap-4 items-start pb-8 border-b border-gray-200">
      {/* Product Image & Details */}
      <div className="col-span-4 flex gap-4">
        <div className="relative w-24 h-32 bg-gray-100 flex-shrink-0">
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
          <p className="text-xs text-gray-600 mb-1">Color: {item.color}</p>
          <p className="text-xs text-gray-600">Size: {item.size}</p>
        </div>
      </div>

      {/* Availability */}
      <div className="col-span-3 text-sm">
        {item.availability ? (
          <span>{item.availability}</span>
        ) : (
          <span className="font-semibold">Available</span>
        )}
      </div>

      {/* Quantity Selector */}
      <div className="col-span-3 flex items-center gap-2">
        <CartQuantitySelector cartId={item.id} quantity={item.quantity} />
        <button
          onClick={() => removeItem(item.id)}
          className="ml-4 p-2 hover:bg-gray-100 rounded"
          aria-label="Remove item"
        >
          <Trash2 size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Total Price */}
      <div className="col-span-2 text-right font-semibold text-sm">
        {(item.price * item.quantity).toLocaleString("vi-VN")}₫
      </div>
    </div>
  );
}
