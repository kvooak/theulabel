// ---------- Raw Shopify Response Types ----------

// @ts-ignore
export enum ShopifyProductOptionsNames {
  COLOR = 'Color',
  SIZE = 'Size',
}

export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

export interface ShopifySelectedOptions {
  name: ShopifyProductOptionsNames;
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
  color: string;
  size: string;
  price: string;
  currency: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  colors: string[];

  featuredImage: ProductImage | null;
  images: ProductImage[];
  variants: ProductVariant[];
}

// ---------- GPT suggested Types ----------

export interface MetaColor {
  color?: string | null; // hex
  image?: string | null; // URL
  baseColor?: string | null;
  basePattern?: string | null;
}

export interface OptionValue {
  name: string;
  value: string;
  meta?: MetaColor | null;
}

export interface ProductOption {
  name: ShopifyProductOptionsNames
  values: OptionValue[];
}

export interface VariantOption {
  name: string;
  value: string;
}

export interface _ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  inventoryQuantity: number | null;
  selectedOptions: VariantOption[];
  image: string | null;
}

export interface ProductFullData {
  id: string;
  title: string;
  options: ProductOption[];
  variants: _ProductVariant[];
  grouped: Record<string, Record<string, _ProductVariant | null>>; // Color → Size → Variant
}
