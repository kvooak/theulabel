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
    <div
      className="product-gallery overflow-y-scroll w-1/3 h-screen sticky top-0"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <div className="flex flex-col gap-y-1 px-1">
        {product.images.map((image, index) => (
          <div
            key={index}
            className={`w-full h-auto flex-shrink-0 relative overflow-hidden flex items-center justify-center`}
          >
            <Image
              src={image.url || "/placeholder.svg"}
              alt={`Product image ${index + 1}`}
              width={800}
              height={1200}
              className="w-full h-full object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
