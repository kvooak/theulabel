"use client";

import { useState, useRef, useEffect } from "react";
import ProductInfo from "@/components/product-detail/product-info.tsx";
import ProductGallery from "@/components/product-detail/product-gallery.tsx";
import ProductSpecifications from "@/components/product-detail/product-specifications.tsx";

export default function ProductDetail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border px-4 py-4 lg:px-8 lg:py-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Home</a>
          <span>›</span>
          <span className="italic">The Workwear Pant</span>
        </nav>
      </div>

      {/* Main Content */}
      <div ref={containerRef} className={`flex overflow-hidden ${isMobile ? "flex-col" : ""}`}>
        {!isMobile && (
          <ProductInfo />
        )}

        <ProductGallery isMobile={isMobile} />

        {!isMobile && (
          <ProductSpecifications />
        )}

        {isMobile && (
          <div className="flex flex-col">
            <ProductInfo />
            <ProductSpecifications />
          </div>
        )}
      </div>
    </div>
  );
}
