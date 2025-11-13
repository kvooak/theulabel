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

      <div className="p-4">
        <h3 className="text-xl font-light mb-1">{product.name}</h3>
        <p className="text-md text-muted-foreground">${product.price}</p>
      </div>
    </div>
  );
}
