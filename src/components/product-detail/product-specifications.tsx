"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import type { Product, ProductVariant } from "@/types/shopify.ts";

interface ProductSpecificationsProps {
  product: Product;
}

export default function ProductSpecifications({ product }: ProductSpecificationsProps) {
  const [expandedDetails, setExpandedDetails] = useState<string | null>(null);

  const toggleDetail = (detail: string) => {
    setExpandedDetails(expandedDetails === detail ? null : detail);
  };

  return (
    <div
      className="hidden lg:flex flex-col w-1/3 px-8 py-12 overflow-y-auto scrollable-container bg-background border-l border-border gap-8">
      {/* Product Title and ID */}
      <div className="flex flex-col gap-1">
        <h1 className="text-4xl italic font-light text-foreground">{product.title}</h1>
      </div>

      {/* Color Selection */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Color</p>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-foreground">{product.colors}</p>
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-yellow-100 border border-border rounded"></div>
            <div className="w-8 h-8 bg-amber-600 border border-border rounded"></div>
          </div>
        </div>
      </div>

      {/* Size Selection */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Size</p>
        <div className="flex gap-2">
          {product.variants.map((v: ProductVariant) => v.size).map((size) => (
            <Button
              key={`${product.title.toLowerCase()}-size`}
              variant="outline"
              className="w-10 h-10 p-0 font-semibold text-sm"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Price */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Price</p>
        <p className="text-2xl font-semibold text-foreground">14,464.000đ</p>
        <p className="text-xs text-muted-foreground">
          Monthly payments available at checkout with Afterpay
        </p>
      </div>

      {/* Pre-order Button */}
      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full">
        PRE-ORDER
      </Button>

      {/* Details Section */}
      <div className="flex flex-col gap-3 border-t border-border pt-6">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase mb-2">
          Details
        </h3>

        <button
          onClick={() => toggleDetail("size-fit")}
          className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-accent transition-colors"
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
          className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-accent transition-colors border-t border-border"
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

      {/* Styled With Section */}
      <div className="flex flex-col gap-4 border-t border-border pt-6">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Styled With
        </h3>
        <a href="#" className="flex flex-col gap-3 hover:opacity-75 transition-opacity">
          <div className="relative w-full aspect-square bg-muted rounded overflow-hidden">
            <Image
              src="/model-wearing-tan-workwear-jacket.jpg"
              alt="The Workwear Jacket"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="italic text-sm font-light text-foreground">The Workwear Jacket</p>
        </a>
      </div>
    </div>
  );
}
