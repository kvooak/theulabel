// ---------- Raw Shopify Response Types ----------

// @ts-ignore
export enum ShopifySelectedOptionsNames {
  COLOR = 'Color',
  SIZE = 'Size',
}

export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

export interface ShopifySelectedOptions {
  name: ShopifySelectedOptionsNames;
  value: string;
}

export interface ShopifyProductVariantResponse {
  id: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  selectedOptions: ShopifySelectedOptions[];
}

export interface ShopifyProductResponse {
  id: string;
  title: string;
  handle: string;
  description: string | null;

  featuredImage: ShopifyImage | null;

  images: {
    nodes: ShopifyImage[];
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
  size: string;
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
