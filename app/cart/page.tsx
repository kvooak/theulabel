"use client";

import Link from "next/link";
import { CartSummary } from "@/components/cart-summary.tsx";
import { useCart } from "@/lib/card-context.tsx";
import { CartItemsTable } from "@/components/cart-item-table.tsx";
import { Button } from "@/components/ui/button.tsx";

export default function CartPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-y-8 items-center max-w-7xl mx-auto pt-32 pb-16">
        <h1 className="font-good-sans text-sm italic tracking-wide">Your cart is empty.</h1>
        <div className="min-w-1/5">
          <Link href="/">
            <Button
              className="pb-8 mx-auto uppercase transition-none font-good-sans font-thin text-[10px] w-full bg-foreground cursor-pointer hover:bg-primary/85 text-background tracking-widest py-6 rounded-full"
            >
              Continue shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">

      <div className="flex justify-between items-end mb-12">
        <h1 className="font-good-sans text-2xl font-bold">YOUR CART</h1>
        <Link href="/"
              className="pb-1.5 lg:pb-0 font-good-sans underline underline-offset-4 hover:text-foreground/60 text-xs">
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
