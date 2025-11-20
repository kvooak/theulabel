"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { type ProductImage } from "@/types/shopify.ts";

interface ProductImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Mobile Carousel */}
      <div className="relative w-full bg-gray-100">
        {/* Zoom Icon */}
        <button
          onClick={() => setIsFullscreen(true)}
          className="absolute top-4 left-4 z-10 bg-white rounded-full p-3 shadow-md hover:shadow-lg transition-shadow"
          aria-label="Zoom image"
        >
          <ZoomIn className="w-5 h-5 text-gray-700" />
        </button>

        {/* Main Image */}
        <div className="relative w-full pt-[100%]">
          <Image
            src={images[currentIndex].url || "/placeholder.svg"}
            alt={`${productName} image ${currentIndex + 1}`}
            fill
            className="object-cover cursor-pointer"
            onClick={() => setIsFullscreen(true)}
            priority={currentIndex === 0}
          />
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>

        {/* Counter */}
        <div className="flex justify-center items-center gap-3 py-4 bg-white">
          <ChevronLeft className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">
            {currentIndex + 1}/{images.length}
          </span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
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
