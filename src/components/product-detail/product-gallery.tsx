"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { type Product } from "@/types/shopify.ts";

interface ProductGalleryProps {
  product: Product;
  isMobile: boolean;
}

export default function ProductGallery({ product, isMobile }: ProductGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
      setCanScrollUp(container.scrollTop > 0);
      setCanScrollDown(
        container.scrollTop + container.clientHeight < container.scrollHeight - 10,
      );
      // Update current image index based on scroll position
      const imageHeight = container.clientHeight;
      const index = Math.round(container.scrollTop / imageHeight);
      setCurrentImageIndex(Math.min(index, product.images.length - 1));
    };

    container.addEventListener("scroll", handleScrollUpdate);

    return () => {
      window.removeEventListener("wheel", handleScroll as EventListener);
      container.removeEventListener("scroll", handleScrollUpdate);
    };
  }, []);

  return (
    <div
      ref={scrollContainerRef}
      className={`product-gallery bg-muted overflow-y-scroll ${
        isMobile
          ? "w-full h-96"
          : "w-1/3 h-screen sticky top-0 flex-shrink-0"
      }`}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style>{`
        .product-gallery::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="flex flex-col">
        {product.images.map((image, index) => (
          <div
            key={index}
            className={`w-full ${isMobile ? "h-96" : "h-screen"} flex-shrink-0 relative overflow-hidden bg-muted flex items-center justify-center`}
          >
            <Image
              src={image.url || "/placeholder.svg"}
              alt={`Product image ${index + 1}`}
              width={600}
              height={900}
              className="w-full h-full object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
