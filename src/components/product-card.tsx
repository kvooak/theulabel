"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils.ts";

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
        className="w-full block aspect-[3/4] relative transition-opacity duration-300 ease-out border border-transparent hover:border-[var(--foreground)] overflow-hidden">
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
          className={cn(
            "absolute inset-0 object-cover transition-opacity duration-300 ease-out",
            isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100",
          )}
        />

        {product.badge && (
          <div className="font-serif absolute top-4 right-4 px-3 py-1 text-lg tracking-wider text-background bg-foreground/100 transition-colors duration-300 group-hover:bg-foreground/40">
            {product.badge}
          </div>
        )}
      </div>

      {/* --- Sliding Drawer (desktop only) --- */}
      <div
        className="absolute bottom-0 left-0 w-full bg-none px-4 py-3 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:opacity-100 hidden md:block">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-serif tracking-wide">{product.name}</h3>
          <p className="text-xs font-good-sans underline-offset-5 underline">${product.price}</p>
        </div>
      </div>

      {/* --- Mobile static info (always visible) --- */}
      <div className="flex items-start lg:items-center justify-between p-3 lg:hidden">
        <h3 className="w-20 lg:w-auto text-sm lg:text-2xl font-serif leading-none">
          {product.name}
        </h3>
        <p
          className="text-[8px] lg:text-xs font-good-sans underline-offset-2 lg:underline-offset-5 underline leading-none">
          ${product.price}
        </p>
      </div>
    </div>
  );
}
