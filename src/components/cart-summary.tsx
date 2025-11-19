"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/card-context.tsx";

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
    <div className="space-y-6">
      {/* Order Instructions */}
      <div>
        <label className="text-sm font-semibold block mb-3">Order special instructions</label>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="Add any special requests..."
          className="w-full border border-gray-800 p-4 text-sm font-sans h-24 focus:outline-none focus:ring-1 focus:ring-gray-800"
        />
      </div>

      {/* Subtotal */}
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="font-semibold">SUBTOTAL</span>
          <span className="font-semibold">{subtotal.toLocaleString("vi-VN")} VND</span>
        </div>
        <p className="text-xs text-gray-600">Taxes and shipping calculated at checkout</p>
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
