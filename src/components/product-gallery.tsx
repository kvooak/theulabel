"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { type Product } from "@/types/shopify.ts";
import useMobile from "@/components/hooks/use-mobile.tsx";
import { ProductImageCarousel } from "@/components/product-mobile-carousel.tsx";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  // const [canScrollUp, setCanScrollUp] = useState(false);
  // const [canScrollDown, setCanScrollDown] = useState(true);
  // const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [isMobile, isLoading] = useMobile();
  
  const handleScroll = (e: WheelEvent) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const isAtTop = container.scrollTop <= 0;
    const isAtBottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 10;

    // Only scroll images if there are more images to scroll
    if (isAtBottom && e.deltaY > 0) {
      // At bottom, don't scroll images
      return;
    } else if (isAtTop && e.deltaY < 0) {
      // At top, don't scroll images
      return;
    } else {
      e.preventDefault();
      const scrollAmount = e.deltaY * 3.5;
      container.scrollBy({
        top: scrollAmount,
        behavior: "auto",
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    window.addEventListener("wheel", handleScroll as EventListener, {
      passive: false,
    });

    const handleScrollUpdate = () => {
      // setCanScrollUp(container.scrollTop > 0);
      // setCanScrollDown(
      //   container.scrollTop + container.clientHeight < container.scrollHeight - 10,
      // );
      // Update current image index based on scroll position
      // const imageHeight = container.clientHeight;
      // const index = Math.round(container.scrollTop / imageHeight);
      // setCurrentImageIndex(Math.min(index, product.images.length - 1));
    };

    container.addEventListener("scroll", handleScrollUpdate);

    return () => {
      window.removeEventListener("wheel", handleScroll as EventListener);
      container.removeEventListener("scroll", handleScrollUpdate);
    };
  }, []);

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
      ref={scrollContainerRef}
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
