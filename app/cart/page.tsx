"use client";

import Link from "next/link";
import { CartSummary } from "@/components/cart-summary.tsx";
import { useCart } from "@/lib/card-context.tsx";
import { CartItemsTable } from "@/components/cart-item-table.tsx";

export default function CartPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold mb-8">YOUR CART</h1>
        <p className="text-lg text-gray-600 mb-8">Your cart is empty</p>
        <Link href="/" className="underline hover:no-underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">

      <div className="flex justify-between items-end mb-12">
        <h1 className="font-good-sans text-2xl font-bold">YOUR CART</h1>
        <Link href="/" className="pb-1.5 lg:pb-0 font-good-sans underline underline-offset-4 hover:text-foreground/60 text-xs">
          Continue shopping
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-12">
        <div className="col-span-3 lg:col-span-2">
          <CartItemsTable items={items} />
        </div>

        <div className="col-span-3 lg:col-span-1">
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
