"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { type ProductImage } from "@/types/shopify.ts";
import { Button } from "@/components/ui/button.tsx";
import { useClientX } from "@/components/hooks/use-client-x.tsx";

interface ProductImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [touchStartX, setTouchStartX] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const clientX = useRef(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(Math.round(e.touches[0].clientX));
    clientX.current = Math.round(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    clientX.current = Math.round(e.touches[0].clientX);
    console.log('touch move', clientX.current, touchStartX, clientX.current - touchStartX);
    setDragX(clientX.current - touchStartX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsDragging(false);
    setDragX(0);
    // clientX.current = Math.round(e.changedTouches[0].clientX);
  };


  // useEffect(() => {
  //   console.log(isDragging);
  //   console.log(clientX.current, touchStartX, clientX.current - touchStartX);
  //   setDragX(clientX.current - touchStartX);
  // }, [isDragging, clientX.current, touchStartX]);

  const threshold = 200;
  useEffect(() => {
    if (dragX > threshold) {
      // goToPrevious();
    } else if (dragX < -threshold) {
      // goToNext();
    }
  }, [dragX]);


  return (
    <>
      {/* Mobile Carousel */}
      <div className="font-good-sans bg-transparent relative w-full bg-red-500">
        {/* Main Image Container with Swipe */}
        <div
          className="relative w-full pt-[135%] overflow-hidden touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >

          {/* Zoom Icon */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-3 left-3 z-10 bg-background rounded-full p-2"
            aria-label="Zoom image"
          >
            <ZoomIn className="w-4 h-4 text-foreground" />
          </button>

          <div
            className="absolute inset-0 duration-300"
            style={{
              transform: `translateX(calc(${-currentIndex * 100}% + ${dragX}px))`,
            }}
          >
            {/* Render all images in a row for carousel effect */}
            <div className="flex h-full">
              {images.map((image, index) => (
                <div key={index} className="flex gap-x-2 min-w-full h-full relative">
                  <Image
                    src={image.url || "/placeholder.svg"}
                    alt={`${productName} - ${image.alt}`}
                    fill
                    className="object-cover cursor-pointer"
                    // onClick={() => setIsFullscreen(true)}
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows & Counter */}
        <div className="flex justify-center items-center gap-3 py-4 bg-transparent">
          <div className="flex gap-x-2 items-center">
            <Button
              onClick={goToPrevious}
              variant="outline"
              className="border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <span className="-ml-2 inline-flex w-8 justify-between text-[10px]">
              <span className="w-2 text-left">{currentIndex + 1}</span>
              <span className="w-3 text-left">/{images.length}</span>
            </span>

            <Button
              onClick={goToNext}
              variant="outline"
              className="border-none outline-none shadow-none bg-transparent hover:bg-transparent hover:text-foreground/60 cursor-pointer font-semibold"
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

          {/* Fullscreen Navigation */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 rounded-full p-3 hover:bg-white/30 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 rounded-full p-3 hover:bg-white/30 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Fullscreen Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <span className="text-sm font-medium text-white/80">
              {currentIndex + 1}/{images.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
