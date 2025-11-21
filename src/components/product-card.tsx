"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn, formatPrice } from "@/lib/utils.ts";
import { type Product } from "@/types/shopify.ts";
import useMobile from "@/components/hooks/use-mobile.tsx";

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);

  const [isMobile] = useMobile();

  const placeholder = "/placeholder.svg";
  const baseImage = product.featuredImage?.url || placeholder;
  const hoverImage = product.images[1]?.url || baseImage;

  return (
    <Link href={`/products/${product.handle}`}>
      <div
        className="bg-background relative group cursor-pointer"
        onMouseEnter={() => {
          if (!isMobile) {
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className="w-full block aspect-[1/1.8] relative transition-opacity duration-500 ease-out border-2 border-transparent hover:border-[var(--foreground)] overflow-hidden">
          {/* Base image */}
          <Image
            src={baseImage || "/placeholder.svg"}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover"
          />

          {/* Hover image (fades and scales in) */}
          <Image
            src={hoverImage || "/placeholder.svg"}
            alt={product.featuredImage?.alt || product.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className={cn(
              "absolute inset-0 object-cover transition-opacity duration-500 ease-out",
              isHovered ? "opacity-100" : "opacity-0 scale-100",
            )}
          />

          {/*{product.badge && (*/}
          {/*  <div className="font-serif absolute top-4 right-4 px-3 py-1 text-lg tracking-wider text-background bg-foreground/100 transition-colors duration-300 group-hover:bg-foreground/40">*/}
          {/*    {product.badge}*/}
          {/*  </div>*/}
          {/*)}*/}
        </div>

        {/* --- Sliding Drawer (desktop only) --- */
        }
        <div
          className="absolute bottom-0 left-0 w-full bg-none px-4 py-3 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:opacity-100 hidden md:block">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl italic font-thin font-serif tracking-wide">{product.title}</h3>
            <p
              className="text-xs font-good-sans underline-offset-5 underline">{product.variants[0].currency}{formatPrice(product.variants[0].price)}</p>
          </div>
        </div>

        {/* --- Mobile static info (always visible) --- */
        }
        <div className="flex items-start lg:items-center justify-between p-3 lg:hidden">
          <h3 className="w-20 lg:w-auto text-sm lg:text-2xl italic font-serif leading-none">
            {product.title}
          </h3>
          <p
            className="text-[8px] lg:text-xs font-good-sans underline-offset-2 lg:underline-offset-5 underline leading-none">
            {product.currency}{formatPrice(product.variants[0].price)}
          </p>
        </div>
      </div>
    </Link>
  )
    ;
}
