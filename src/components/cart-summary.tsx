"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { type CartItem, useCart } from "@/lib/card-context.tsx";
import { formatPrice } from "@/lib/utils.ts";

export function CartSummary() {
  const { items } = useCart();
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      setError("Your cart is empty");
      return;
    }
    // Checkout logic would go here
    console.log("Proceeding to checkout with instructions:", instructions);
  };

  return (
    <div className="flex space-y-6 font-good-sans flex-col">
      {/* Order Instructions */}
      <div>
        <label className="text-xs block mb-3">Order special instructions</label>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          aria-label="Add your special requests"
          className="font-good-sans w-full border border-foreground p-4 text-xs h-24 focus:outline-none focus:ring-1 focus:ring-forefround"
        />
      </div>

      <div className="text-right">
        {items.map((item: CartItem) => (
          <p key={item.id} className="whitespace-pre w-full text-xs text-foreground">
            {item.quantity.toString().padStart(2, "0")}{" x "}{item.name}{" / "}{item.color}{" / "}{item.size}
          </p>
        ))}
      </div>

      {/* Subtotal */}
      <div className="space-y-1 pb-6">
        <div className="flex justify-between items-center text-sm">
          <span className="tracking-wider font-semibold">SUBTOTAL</span>
          <span className="tracking-wide text-xl">{formatPrice(subtotal)} VND</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-xs text-foreground">{error}</p>
      )}

      {/* Checkout Button */}
      <Button
        onClick={handleCheckout}
        className="pb-8 mx-auto uppercase transition-none font-good-sans font-thin text-[10px] w-3/4 bg-foreground cursor-pointer hover:bg-primary/85 text-background tracking-widest py-6 rounded-full"
      >
        CHECK OUT
      </Button>
    </div>
  );
}
