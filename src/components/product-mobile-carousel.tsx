"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { type ProductImage } from "@/types/shopify.ts";
import { Button } from "@/components/ui/button.tsx";
import { useClientX } from "@/components/hooks/use-client-x.tsx";
import { cn } from "@/lib/utils.ts";

interface ProductImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [touchStartX, setTouchStartX] = useState(0);
  const [dragX, setDragX] = useState(0);
  // const [isDragging, setIsDragging] = useState(false);
  const [translateX, setTranslateX] = useState<number>(100); // percent of image width

  const threshold = useRef<number>(window.innerWidth / 5);

  const clientX = useClientX();

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? prev : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? prev : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    // setIsDragging(true);
    setTouchStartX(Math.round(e.touches[0].clientX));
  };

  const _dragX = useRef<number>(0);
  const atFirst = useRef<boolean>(true);
  const atLast = useRef<boolean>(false);
  
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    clientX.current = e.touches[0].clientX;
    _dragX.current = e.touches[0].clientX - touchStartX;

    atFirst.current = currentIndex === 0;
    atLast.current = currentIndex === images.length - 1;

    if ((atFirst.current && _dragX.current > 0) || (atLast.current && _dragX.current < 0)) {
      return;
    }

    setDragX(_dragX.current * 1.15);
  }, [clientX, _dragX, atFirst, atLast, currentIndex, images.length]);

  const handleTouchEnd = useCallback(() => {
    if (dragX > threshold.current) {
      goToPrevious();
    } else if (dragX < -threshold.current) {
      goToNext();
    }
    setDragX(0);
    // setIsDragging(false);
  }, [dragX, threshold, goToNext, goToPrevious]);

  useEffect(() => {
    // let _imageGapOffsetX;
    //
    // const atFirst = currentIndex === 0;
    // const atLast = currentIndex === images.length - 1;
    //
    // if (atFirst) {
    //   _imageGapOffsetX = 0;
    // } else if (atLast) {
    //   _imageGapOffsetX = -(images.length + 2) * 2;
    // } else {
    //   _imageGapOffsetX = -(currentIndex + 1.5) * 2;
    // }

    // setImageGapOffsetX(_imageGapOffsetX);
    setTranslateX(-currentIndex * 100);
  }, [currentIndex]);

  // useEffect(() => {
  //   if (!isDragging) {
  //     return;
  //   }
  //
  //   if (dragX > threshold) {
  //     setDisplayIndex((prev) => prev === 0 ? 0 : prev - 1);
  //   } else if (dragX < -threshold) {
  //     setDisplayIndex((prev) => prev === images.length - 1 ? prev : prev + 1);
  //   }
  // }, [dragX]);

  // useEffect(() => {
  //   if (!isDragging) {
  //     setDisplayIndex(currentIndex);
  //   }
  // }, [isDragging, currentIndex]);

  return (
    <>
      {/* Mobile Carousel */}
      <div className="font-good-sans bg-transparent relative w-full">
        {/* Main Image Container with Swipe */}
        <div
          className="relative w-full pt-[130%] overflow-hidden touch-none"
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
            className="absolute inset-0 ease-linear duration-50"
            style={{
              transform: `translateX(calc(${translateX}% + ${dragX}px))`,
            }}
          >
            {/* Render all images in a row for carousel effect */}
            <div className="flex h-full w-auto flex-grow">
              {images.map((image, index) => (
                <div key={index} className="flex min-w-full h-full relative">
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
