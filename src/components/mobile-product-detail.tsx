"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import Image from "next/image";

export default function MobileProductDetail() {
  const [expandedDetails, setExpandedDetails] = useState<string | null>(null);

  const toggleDetail = (detail: string) => {
    setExpandedDetails(expandedDetails === detail ? null : detail);
  };

  return (
    <div className="lg:hidden flex flex-col w-full">
      {/* Product Info Section */}
      <div className="px-4 py-8 flex flex-col gap-8 border-b border-border">
        {/* Materials */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Materials
          </h3>
          <p className="text-sm text-foreground font-medium">100% Cotton Poplin.</p>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Description
          </h3>
          <p className="text-sm leading-relaxed text-foreground">
            Machine wash cold with like colors and mild detergent, fastening zipper and hooks
            before washing. Tumble dry low or line dry, and warm iron if needed, avoiding
            hardware.
          </p>
        </div>
      </div>

      {/* Product Specifications */}
      <div className="px-4 py-8 flex flex-col gap-6">
        {/* Product Title */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Item ID
          </p>
          <h1 className="text-3xl italic font-light text-foreground">The Workwear Pant</h1>
        </div>

        {/* Size Selection */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Size
          </p>
          <div className="flex gap-2 flex-wrap">
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <Button
                key={size}
                variant="outline"
                className="w-10 h-10 p-0 font-semibold text-sm"
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        {/* Color Selection */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Color
          </p>
          <p className="text-sm font-medium text-foreground">TAN/BLACK PLAID</p>
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-yellow-100 border border-border rounded"></div>
            <div className="w-8 h-8 bg-amber-600 border border-border rounded"></div>
          </div>
        </div>

        {/* Price */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Price
          </p>
          <p className="text-2xl font-semibold text-foreground">14,464.000đ</p>
          <p className="text-xs text-muted-foreground">
            Monthly payments available at checkout with Afterpay
          </p>
        </div>

        {/* Pre-order Button */}
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full">
          PRE-ORDER
        </Button>

        {/* Details */}
        <div className="flex flex-col gap-3 border-t border-border pt-6">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Details
          </h3>

          <button
            onClick={() => toggleDetail("size-fit")}
            className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-accent"
          >
            Size & Fit
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedDetails === "size-fit" ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedDetails === "size-fit" && (
            <p className="text-sm text-muted-foreground pb-3">
              True to size. Model is wearing size small.
            </p>
          )}

          <button
            onClick={() => toggleDetail("shipping")}
            className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-accent border-t border-border"
          >
            Shipping & Returns
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedDetails === "shipping" ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedDetails === "shipping" && (
            <p className="text-sm text-muted-foreground pb-3">
              Free shipping on orders over $100. 30-day returns available.
            </p>
          )}
        </div>

        {/* Styled With */}
        <div className="flex flex-col gap-4 border-t border-border pt-6">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Styled With
          </h3>
          <a href="#" className="flex flex-col gap-3 hover:opacity-75">
            <div className="relative w-full aspect-square bg-muted rounded">
              <Image
                src="/model-wearing-tan-workwear-jacket.jpg"
                alt="The Workwear Jacket"
                width={300}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="italic text-sm font-light text-foreground">The Workwear Jacket</p>
          </a>
        </div>
      </div>
    </div>
  );
}
