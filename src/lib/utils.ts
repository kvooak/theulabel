import type {
  Product,
  ProductImage,
  ProductVariant,
  ShopifyMedia,
  ShopifyPreviewImage, ShopifyProductResponse,
  ShopifyProductVariantResponse,
} from "@/types/shopify";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function mapPreviewImage(img: ShopifyPreviewImage | null): ProductImage | null {
  if (!img) return null;
  return {
    url: img.url,
    alt: img.altText ?? null,
  };
}

export function mapMedia(media: ShopifyMedia[]): ProductImage[] {
  return media
    .map((m) => m.previewImage)
    .filter((img): img is ShopifyPreviewImage => !!img)
    .map((img) => mapPreviewImage(img) as ProductImage);
}

export function mapVariants(variants: ShopifyProductVariantResponse[]): ProductVariant[] {
  return variants.map((v) => ({
    id: v.id,
    price: v.price.amount,
    currency: v.price.currencyCode,
  }));
}

export function mapProduct(p: ShopifyProductResponse): Product {
  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    description: p.description ?? null,

    featuredImage: mapPreviewImage(p.featuredMedia?.previewImage ?? null),

    images: mapMedia(p.media.nodes),

    variants: mapVariants(p.variants.nodes),
  };
}
