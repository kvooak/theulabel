import type {
  Product,
  ProductImage,
  ProductVariant,
  ShopifyImage,
  ShopifyProductResponse,
  ShopifyProductVariantResponse,
} from "@/types/shopify";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ------------------------
//  Image Mappers
// ------------------------

export function mapPreviewImage(img: ShopifyImage | null): ProductImage | null {
  if (!img) return null;
  return {
    url: img.url,
    alt: img.altText ?? null,
  };
}

export function mapImages(images: ShopifyImage[]): ProductImage[] {
  return images.map((img) => ({
    url: img.url,
    alt: img.altText ?? null,
  }));
}

// ------------------------
//  Variant Mapper
// ------------------------

export function mapVariants(
  variants: ShopifyProductVariantResponse[]
): ProductVariant[] {
  return variants.map((v) => ({
    id: v.id,
    price: v.price.amount,
    currency: v.price.currencyCode,
  }));
}

// ------------------------
//  Product Mapper
// ------------------------

export function mapProduct(p: ShopifyProductResponse): Product {
  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    description: p.description ?? null,

    // Featured image (Storefront API)
    featuredImage: mapPreviewImage(p.featuredImage ?? null),

    // All product images (Storefront API)
    images: mapImages(p.images.nodes),

    variants: mapVariants(p.variants.nodes),
  };
}
