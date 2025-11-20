import { CartItemRow } from "@/components/cart-item-row";
import { type CartItem } from "@/lib/card-context.tsx";

export function CartItemsTable({ items }: { items: CartItem[] }) {
  return (
    <>
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 border-gray-300 mb-8">
        <div className="col-span-7 text-[10px] uppercase">PRODUCT</div>
        <div className="col-span-3 hidden lg:block text-[10px] uppercase">QUANTITY</div>
        <div className="col-span-5 lg:col-span-2 text-[10px] text-right uppercase">TOTAL</div>
      </div>

      {/* Cart Items */}
      <div className="space-y-8">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
