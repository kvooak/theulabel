import {
  type Product,
  type ProductImage,
  type ProductOption,
  type ProductVariant,
  type ShopifyImage,
  type ShopifyProductOption,
  type ShopifyProductOptionValue,
  type ShopifyProductResponse,
  type ShopifyProductVariantResponse,
  type ShopifySelectedOption,
} from "@/types/shopify";

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// @ts-ignore
export enum ShopifyProductOptionName {
  COLOR = "color",
  SIZE = "size",
}

// Utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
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
    colorName: v.selectedOptions?.find((option: ShopifySelectedOption) => option.name.toLowerCase() === ShopifyProductOptionName.COLOR)?.value || '',
    colorHex: null,
    size:v.selectedOptions?.find((option: ShopifySelectedOption) => option.name.toLowerCase() === ShopifyProductOptionName.SIZE)?.value || '',
    price: parseFloat(v.price.amount),
    currency: v.price.currencyCode,
    available: v.availableForSale || true,
    inventoryQuantity: v.quantityAvailable || null,
    image: v.image || null,
  });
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
    tags: p.tags,
    currency: p.variants.nodes[0].price.currencyCode,

    // Here to comply with the Full Product Data type. TODO fix this
    options: {
      colors: [],
      sizes: []
    },

    // Featured image (Storefront API)
    featuredImage: mapPreviewImage(p.featuredImage ?? null),

    // All product images (Storefront API)
    images: mapImages(p.images.nodes),

    // Full variants details
    variants: p.variants.nodes.map(mapVariant),
  };
}

// ------------------------
//  Product Option Mapper
// ------------------------

export function mapProductOptions(options: ShopifyProductOption[]): ProductOption {
  const option: ProductOption = {
    colors: [],
    sizes: [],
  };

  options.forEach((o: ShopifyProductOption) => {
    switch (o.name.toLowerCase()) {
      case ShopifyProductOptionName.COLOR:
        o.optionValues.map((color: ShopifyProductOptionValue) => {
          option.colors.push({
            id: color.id,
            name: color.name,
            hex: color.swatch?.color || '',
            image: color.swatch?.image?.previewImage.url ?? null,
          });
        });
        break;
      case ShopifyProductOptionName.SIZE:
        o.optionValues.map((color: ShopifyProductOptionValue) => {
          option.sizes.push({
            id: color.id,
            name: color.name,
          });
        });
        break;
      default:
        break;
    }
  });

  return option;
}
