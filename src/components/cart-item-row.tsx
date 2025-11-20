"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { type CartItem, useCart } from "@/lib/card-context.tsx";
import { CartQuantitySelector } from "@/components/cart-quantity-selector.tsx";
import { Button } from "@/components/ui/button.tsx";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { removeItem } = useCart();

  return (
    <div className="grid grid-cols-12 gap-4 items-start pb-8 border-b border-foreground">
      {/* Product Image & Details */}
      <div className="col-span-6 flex gap-4">
        <div className="relative w-40 h-65 bg-gray-100 flex-shrink-0">
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-xs flex-1 space-y-1">
          <h3 className="font-semibold tracking-wide">{item.name}</h3>
          <p className="text-xs tracking-wide">Color: {item.color}</p>
          <p className="text-xs tracking-wide">Size: {item.size}</p>
          {item.availability ? (
            <div className="text-xs font-semibold">{item.availability}</div>
          ) : (
            <div className="text-xs font-semibold">Available</div>
          )}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="col-span-3 flex items-center gap-2">
        <CartQuantitySelector cartId={item.id} quantity={item.quantity} />
        <Button
          variant="outline"
          onClick={() => removeItem(item.id)}
          className="border-none outline-none shadow-none bg-background hover:bg-background hover:text-foreground/60 cursor-pointer font-semibold"
          aria-label="Remove item"
        >
          <Trash2 size={16} />
        </Button>
      </div>

      {/* Total Price */}
      <div className="col-span-3 text-right text-xs">
        {(item.price * item.quantity).toLocaleString("vi-VN")}₫
      </div>
    </div>
  );
}
