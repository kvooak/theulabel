"use client";

import Link from "next/link";
import { CartSummary } from "@/components/cart-summary.tsx";
import { useCart } from "@/lib/card-context.tsx";
import { CartItemsTable } from "@/components/cart-item-table.tsx";

export default function CartPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <h1 className="text-4xl font-bold mb-8">YOUR CART</h1>
          <p className="text-lg text-gray-600 mb-8">Your cart is empty</p>
          <Link href="/" className="underline hover:no-underline">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold">YOUR CART</h1>
          <Link href="/" className="underline hover:no-underline text-sm">
            Continue shopping
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="col-span-2">
            <CartItemsTable />
          </div>

          {/* Order Summary */}
          <div>
            <CartSummary />
          </div>
        </div>
      </div>
    </main>
  );
}
