// ============================================================================
// SHOPIFY TYPES (Storefront Only + Metaobject Swatch Mapping)
// ============================================================================

// -----------------------------------------------------------------------------
// RAW STOREFRONT RESPONSE TYPES
// -----------------------------------------------------------------------------

// Basic storefront image
export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

// Returned inside variant.selectedOptions
export interface ShopifySelectedOption {
  name: string;
  value: string;
}

// Storefront variant response
export interface ShopifyProductVariantResponse {
  id: string;
  title: string;
  price: {
    amount: string;
    currencyCode: string;
  };

  sku?: string | null;
  availableForSale?: boolean;
  quantityAvailable?: number | null;
  selectedOptions?: ShopifySelectedOption[];
  image?: ShopifyImage | null;
}

// Storefront Product response
export interface ShopifyProductResponse {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  tags: string[];

  featuredImage: ShopifyImage | null;

  images: {
    nodes: ShopifyImage[];
  };

  options: ShopifyProductOption[];

  variants: {
    nodes: ShopifyProductVariantResponse[];
  };
}

// -----------------------------------------------------------------------------
// MAPPED DOMAIN TYPES (Used in your app)
// -----------------------------------------------------------------------------

// A clean image representation
export interface ProductImage {
  url: string;
  alt: string | null;
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  image: string | null;
}

export interface ProductSize {
  id: string;
  name: string;
}

export interface ProductOption {
  colors: ProductColor[];
  sizes: ProductSize[];
}

export type ProductGroupedVariants = Record<string, Array<ProductVariant>>;

export interface ShopifySwatch {
  color: string;
  image: {
    previewImage: ShopifyImage;
    alt: string;
  } | null;
}

export interface ShopifyProductOptionValue {
  id: string;
  name: string;
  swatch: ShopifySwatch | null;
}

export interface ShopifyProductOption {
  name: string;
  optionValues: ShopifyProductOptionValue[];
}

// Full variant used for ProductFullData
export interface ProductVariant {
  id: string;
  title: string;
  colorName: string;
  colorHex: string | null;
  size: string;
  price: number;
  currency: string;
  available: boolean;
  inventoryQuantity: number | null;
  image: ShopifyImage | null;
}

// Final mapped product with enriched options + swatches
export interface ProductFullData extends Product {
  variants: ProductVariant[];
  grouped: ProductGroupedVariants;
}

// -----------------------------------------------------------------------------
// Basic Product mapping type (your simpler list/detail type)
// -----------------------------------------------------------------------------

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  tags: string[];
  currency: string | null;

  options: ProductOption;
  featuredImage: ProductImage | null;
  images: ProductImage[];
  variants: ProductVariant[];
}
