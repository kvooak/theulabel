"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/card-context.tsx";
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
    <div className="space-y-6 font-good-sans">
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

      {/* Subtotal */}
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="font-semibold">SUBTOTAL</span>
          <span className="text-xl">{formatPrice(subtotal)} VND</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-sm text-red-600 font-semibold">{error}</p>
      )}

      {/* Checkout Button */}
      <Button
        onClick={handleCheckout}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-full font-semibold text-sm"
      >
        CHECK OUT
      </Button>
    </div>
  );
}
