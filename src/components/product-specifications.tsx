"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button.tsx";
import type { ProductFullData, ProductVariant } from "@/types/shopify.ts";
import { cn, formatPrice } from "@/lib/utils.ts";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-card-button.tsx";
import useMobile from "@/components/hooks/use-mobile.tsx";

interface ProductSpecificationsProps {
  product: ProductFullData;
  productsBySku: ProductFullData[];
}

export default function ProductSpecifications({ product, productsBySku }: ProductSpecificationsProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.variants[0].size);
  const [selectedColor] = useState<string>(product.options.colors[0].name);

  const colors = productsBySku.map((product: ProductFullData) => {
    return ({
      name: product.options.colors[0].name,
      hex: product.options.colors[0].hex,
    });
  });

  const selectedVariant = useMemo(() => {
    return product.variants.find(
      (v) => v.size === selectedSize && v.colorName === selectedColor,
    ) || product.variants[0];
  }, [selectedSize, selectedColor, product.variants]);


  const [isMobile] = useMobile();
  const [lastY, setLastY] = useState(0);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastY;
      const scrollingUp = currentY < lastY;

      // Stage 2 threshold (main nav)
      if (!isMobile) {
        if (scrollingDown && currentY > 112) setIsFixed(true);
        if (scrollingUp && currentY < 112) setIsFixed(false);
      }

      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY, isMobile]);

  return (
    <div className={cn(
      "h-full px-18 md:px-12 md:py-0 flex flex-col gap-4 md:gap-8",
      isFixed ? "md:fixed md:top-26 px-12" : ""
    )}>
      {/* Product Title and ID */}
      <div className="font-serif flex flex-col gap-1">
        <h1 className="text-4xl italic text-foreground">{product.title}</h1>
      </div>

      <div className="font-good-sans">
        <p className="text-xs leading-relaxed text-foreground">
          {product.description}
        </p>
      </div>

      {/* Color Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-[10px] text-foreground uppercase">Color</p>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            {colors.map((color) => (
              <Link
                href={`/products/${productsBySku.find((product) => product.options.colors[0].name === color.name)?.handle || "/#"}`}
                key={color.name.toLowerCase()}
              >
                <div
                  style={{ backgroundColor: color.hex }}
                  className={
                    cn("hover:border-muted-foreground hover:border-3 border w-10 h-10 border-foreground transition-none cursor-pointer", selectedColor === color.name && "border-2")
                  }
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Size Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-[10px] text-foreground uppercase">Size</p>
        <div className="flex gap-2">
          {Array.from(new Set(product.variants.map((v: ProductVariant) => v.size))).map((size) => (
            <Button
              key={`${product.title.toLowerCase()}-size-${size}`}
              onClick={() => setSelectedSize(size)}
              variant="outline"
              className={cn(
                "w-10 h-10 p-0 border-foreground hover:bg-background transition-none cursor-pointer text-sm",
                "hover:border-foreground/80 hover:border-2",
                selectedSize === size ? "underline underline-offset-4 font-normal" : "",
              )}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      <div className="font-good-sans flex flex-col gap-2">
        <p className="text-[10px] text-foreground uppercase">Price</p>
        <p
          className="text-xs lg:text-xs font-good-sans underline-offset-2 lg:underline-offset-5 underline">
          {selectedVariant.currency}{formatPrice(selectedVariant.price)}
        </p>
      </div>

      <AddToCartButton
        productId={selectedVariant.id}
        productHandle={product.handle}
        productName={product.title}
        productImage={selectedVariant.image?.url || product.featuredImage?.url || ""}
        productPrice={selectedVariant.price}
        productAvailability={selectedVariant.available}
        selectedSize={selectedSize}
        selectedColor={selectedColor}
        className="mx-auto mt-2 md:mt-0 md:mx-0 uppercase transition-none font-good-sans font-thin text-xs w-3/4 bg-foreground cursor-pointer hover:bg-primary/85 text-background tracking-widest py-6 rounded-full"
      />
    </div>
  );
}
