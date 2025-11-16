"use client";

import { Button } from "@/components/ui/button";
import type { ProductFullData, ProductVariant } from "@/types/shopify.ts";

interface ProductSpecificationsProps {
  product: ProductFullData;
}

export default function ProductSpecifications({ product }: ProductSpecificationsProps) {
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
        <p className="text-2xl font-semibold text-foreground">
          {product.variants[1].currency}{product.variants[0].price}
        </p>
      </div>

      {/* Pre-order Button */}
      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full">
        BUY
      </Button>
    </div>
  )
    ;
}
