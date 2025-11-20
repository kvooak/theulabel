"use client";

import { useCart } from "@/lib/card-context";
import { Button } from "@/components/ui/button.tsx";

interface CartQuantitySelectorProps {
  cartId: string;
  quantity: number;
}

export function CartQuantitySelector({ cartId, quantity }: CartQuantitySelectorProps) {
  const { updateQuantity } = useCart();

  return (
    <div className="flex items-center justify-center gap-4 border border-foreground rounded-full px-2 py-1.5 w-fit">
      <Button
        variant="outline"
        onClick={() => updateQuantity(cartId, quantity - 1)}
        className="border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold"
      >
        −
      </Button>
      <span className="w-5 text-center text-xs">{quantity}</span>
      <Button
        variant="outline"
        onClick={() => updateQuantity(cartId, quantity + 1)}
        className="border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold"
      >
        +
      </Button>
    </div>
  );
}
