// ---------- Raw Shopify Response Types ----------

export interface ShopifyPreviewImage {
  url: string;
  altText?: string | null;
}

export interface ShopifyMedia {
  previewImage: ShopifyPreviewImage | null;
}

export interface ShopifyProductVariantResponse {
  id: string;
  price: {
    amount: string;
    currencyCode: string;
  };
}

export interface ShopifyProductResponse {
  id: string;
  title: string;
  handle: string;
  description: string | null;

  featuredMedia: {
    previewImage: ShopifyPreviewImage | null;
  } | null;

  media: {
    nodes: ShopifyMedia[];
  };

  variants: {
    nodes: ShopifyProductVariantResponse[];
  };
}

// ---------- Processed (Frontend) Types ----------

export interface ProductImage {
  url: string;
  alt: string | null;
}

export interface ProductVariant {
  id: string;
  price: string;
  currency: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  featuredImage: ProductImage | null;
  images: ProductImage[];
  variants: ProductVariant[];
}
