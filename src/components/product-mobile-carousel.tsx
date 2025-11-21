"use client";

import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { type ProductImage } from "@/types/shopify.ts";
import { Button } from "@/components/ui/button.tsx";
import { cn } from "@/lib/utils.ts";

interface ProductImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const listRef = useRef<HTMLUListElement>(null);

  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;

    const slideWidth = el.children[0]?.clientWidth || 1;
    const index = Math.round(el.scrollLeft / slideWidth);

    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  };

  const goToPrevious = () => {
    if (currentIndex === 0) return;
    const newIndex = currentIndex - 1;
    setCurrentIndex(newIndex);
    listRef.current?.children[newIndex].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const goToNext = () => {
    if (currentIndex === images.length - 1) return;
    const newIndex = currentIndex + 1;
    setCurrentIndex(newIndex);
    listRef.current?.children[newIndex].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <>
      {/* Mobile Carousel */}
      <div className="font-good-sans bg-transparent relative w-full">

        {/* Main Image Container with Swipe */}
        <div className="relative w-full h-[640px] touch-none">

          {/* Zoom Icon */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-3 left-3 z-10 bg-background rounded-full p-2"
            aria-label="Zoom image"
          >
            <ZoomIn className="w-4 h-4 text-foreground" />
          </button>
          <div className="relative inset-0 h-full">
            {/* Render all images in a row for carousel effect */}
            <ul
              ref={listRef}
              onScroll={handleScroll}
              className="flex h-full w-auto gap-x-3 overflow-x-scroll snap-x snap-mandatory"
            >
              {images.map((image, index) => (
                <li key={index} className="min-w-full snap-center h-full relative">
                  <Image
                    src={image.url || "/placeholder.svg"}
                    alt={`${productName} - ${image.alt}`}
                    fill
                    className="object-cover cursor-pointer"
                    priority={index === 0}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*Navigation Arrows & Counter */}
        <div className="flex justify-center items-center gap-3 pt-1 bg-transparent">
          <div className="flex gap-x-2 items-center">
            <Button
              onClick={goToPrevious}
              variant="outline"
              className={cn(
                "border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold",
                currentIndex === 0 && "text-foreground/30",
              )}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <span className="ml-1 inline-flex w-8 text-[10px]">
              <span>
                <span className="w-3 text-left">{currentIndex + 1}</span>
                <span className="w-3 text-left">/{images.length}</span>
              </span>
            </span>

            <Button
              onClick={goToNext}
              variant="outline"
              className={cn(
                "border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold",
                currentIndex === images.length - 1 && "text-foreground/30",
              )}

              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 z-10 bg-white/20 rounded-full p-2 hover:bg-white/30 transition-colors"
            aria-label="Close fullscreen"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Fullscreen Image */}
          <div className="relative w-full h-full">
            <Image
              src={images[currentIndex].url || "/placeholder.svg"}
              alt={`${productName} fullscreen`}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
