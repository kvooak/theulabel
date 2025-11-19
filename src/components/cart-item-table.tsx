"use client";

import { CartItemRow } from "@/components/cart-item-row";
import { useCart } from "@/lib/card-context.tsx";

export function CartItemsTable() {
  const { items } = useCart();

  return (
    <div>
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 pb-4 border-b border-gray-300 mb-8">
        <div className="col-span-4 text-xs font-semibold text-gray-700">PRODUCT</div>
        <div className="col-span-3 text-xs font-semibold text-gray-700">AVAILABILITY</div>
        <div className="col-span-3 text-xs font-semibold text-gray-700">QUANTITY</div>
        <div className="col-span-2 text-xs font-semibold text-gray-700 text-right">TOTAL</div>
      </div>

      {/* Cart Items */}
      <div className="space-y-8">
        {items.map((item) => (
          <CartItemRow key={item.cartId} item={item} />
        ))}
      </div>
    </div>
  );
}
