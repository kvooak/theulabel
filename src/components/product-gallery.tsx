"use client";

import Image from "next/image";
import { type Product } from "@/types/shopify.ts";
import useMobile from "@/components/hooks/use-mobile.tsx";
import { ProductImageCarousel } from "@/components/product-mobile-carousel.tsx";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const [isMobile, isLoading] = useMobile();

  if (isLoading) {
    return (
      <div className="w-full h-[611px]" />
    );
  }

  if (isMobile) {
    return (
      <ProductImageCarousel images={product.images} productName={product.title} />
    );
  }

  return (
    <div className="h-screen gap-y-3">
      {product.images.map((image, index) => (
        <div key={index} className="h-screen relative">
          <Image
            src={image.url || "/placeholder.svg"}
            alt={product.title}
            fill
            className="object-cover pb-3 cursor-pointer"
          />
        </div>
      ))}
    </div>
  );
}
