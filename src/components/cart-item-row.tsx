"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { type CartItem, useCart } from "@/lib/card-context.tsx";
import { CartQuantitySelector } from "@/components/cart-quantity-selector.tsx";
import { Button } from "@/components/ui/button.tsx";
import { formatPrice } from "@/lib/utils.ts";
import Link from "next/link";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { removeItem } = useCart();

  return (
    <div className="grid grid-cols-12 gap-4 items-start pb-8 border-b border-foreground">
      {/* Product Image & Details */}
      <div className="col-span-7 flex gap-4">
        <div className="grid-cols-3 flex flex-col gap-4">
          <div className="flex gap-4 md:gap-12">
            <div className="relative w-27 h-45 md:w-40 md:h-65 bg-gray-100 flex-shrink-0">
              <Link href={`/products/${item.handle}`}>
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="hover:opacity-80 object-cover"
                />
              </Link>
            </div>
            <div className="space-y-5">
              <div className="text-xs flex-1 space-y-1">
                <Link href={`/products/${item.handle}`}>
                  <h3
                    className="font-semibold tracking-wide underline underline-offset-2 md:no-underline hover:underline hover:underline-offset-2 hover:lg:text-foreground/60">{item.name}</h3>
                </Link>
                <p className="text-xs tracking-wide">Color: {item.color}</p>
                <p className="text-xs tracking-wide">Size: {item.size}</p>
                {item.availability ? (
                  <div className="text-xs font-semibold">{item.availability}</div>
                ) : (
                  <div className="text-xs font-semibold">Available</div>
                )}
              </div>
              {/* Quantity Selector mobile/tablet */}
              <div className="lg:hidden flex items-center gap-2">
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
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-3 hidden lg:flex">
        {/* Quantity Selector desktop */}
        <div className="flex w-full items-center gap-2">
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
      </div>


      {/* Total Price */}
      <div className="col-span-5 lg:col-span-2 text-right text-xs">
        {formatPrice(item.price * item.quantity)}₫
      </div>
    </div>
  );
}
