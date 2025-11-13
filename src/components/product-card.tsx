"use client";

import Image from "next/image";
import { useState } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  hoverImage: string;
  badge: string | null;
}

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);

  const placeholder = "/placeholder.svg";
  const baseImage = product.image || placeholder;
  const hoverImage = product.hoverImage || baseImage;

  return (
    <div
      className="bg-background relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="aspect-[3/4] transition-opacity duration-300 ease-out hover:border hover:border-[var(--foreground)] relative overflow-hidden">
        {/* Base image */}
        <Image
          src={baseImage}
          alt={product.name}
          fill
          className="object-cover"
        />

        {/* Hover image (fades and scales in) */}
        <Image
          src={hoverImage}
          alt={product.name}
          fill
          className={`absolute inset-0 object-cover transition-opacity duration-300 ease-out
            ${isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"}
          `}
        />

        {product.badge && (
          <div className="absolute top-4 right-4 bg-background/90 px-3 py-1 text-xs tracking-wider">
            {product.badge}
          </div>
        )}
      </div>

      {/* --- Sliding Drawer (desktop only) --- */}
      <div
        className="absolute bottom-0 left-0 w-full bg-background/90 backdrop-blur-sm px-4 py-3 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 hidden md:block">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-light tracking-wide">{product.name}</h3>
          <p className="text-sm font-medium">${product.price}</p>
        </div>
      </div>

      {/* --- Mobile static info (always visible) --- */}
      <div className="flex items-center justify-between p-3 md:hidden">
        <h3 className="text-sm font-light">{product.name}</h3>
        <p className="text-sm font-medium">${product.price}</p>
      </div>
    </div>
  );
}
