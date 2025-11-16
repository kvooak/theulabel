import {
  type Product,
  type ProductImage,
  type ProductVariant,
  type ShopifyImage,
  type ShopifyProductResponse,
  type ShopifyProductVariantResponse,
  type MetaColor,
} from "@/types/shopify";

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function metaobjectToRecord(meta: any): MetaColor | null {
  if (!meta || meta.__typename !== "Metaobject") return null;

  const out: any = {};

  for (const f of meta.fields) {
    if (f.reference?.image?.url) out[f.key] = f.reference.image.url;
    else out[f.key] = f.value;
  }

  return out;
}

export function formatPrice(value: string | number): string {
  // Convert to number safely
  const num = typeof value === "string" ? parseFloat(value) : value;

  if (isNaN(num)) return "0";

  // Format with commas
  return num.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  });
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

export function mapVariant(v: ShopifyProductVariantResponse): ProductVariant {
  return ({
    id: v.id,
    title: v.title,
    price: parseFloat(v.price.amount),
    currency: v.price.currencyCode,
    available: v.availableForSale,
    inventoryQuantity: v.quantityAvailable,
    selectedOptions: v.selectedOptions,
    image: v.image,
  });
}

// ------------------------
//  Color Mapper
// ------------------------

export function mapColors(
  variants: ShopifyProductVariantResponse[],
): string[] {
  const colors = variants
    .map(v => v.selectedOptions.find(o => o.name === "Color")?.value)
    .filter(Boolean);

  return Array.from(new Set(colors));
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
    colors: mapColors(p.variants.nodes),

    // Featured image (Storefront API)
    featuredImage: mapPreviewImage(p.featuredImage ?? null),

    // All product images (Storefront API)
    images: mapImages(p.images.nodes),

    // Full variants details
    variants: p.variants.nodes.map(mapVariant),
  };
}
