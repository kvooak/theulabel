// ============================================================================
// SHOPIFY TYPES (Storefront Only + Metaobject Swatch Mapping)
// ============================================================================

// -----------------------------------------------------------------------------
// RAW STOREFRONT RESPONSE TYPES
// -----------------------------------------------------------------------------

// @ts-ignore
export enum ShopifyProductOptionsNames {
  COLOR = "Color",
  SIZE = "Size",
}

// Basic storefront image
export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

// Returned inside variant.selectedOptions
export interface ShopifySelectedOptions {
  name: ShopifyProductOptionsNames | string;
  value: string;
}

// Storefront variant response
export interface ShopifyProductVariantResponse {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;

  price: {
    amount: string;
    currencyCode: string;
  };

  selectedOptions: ShopifySelectedOptions[];

  image: ShopifyImage | null;
}

// Storefront Product response
export interface ShopifyProductResponse {
  id: string;
  title: string;
  handle: string;
  description: string | null;

  featuredImage: ShopifyImage | null;

  images: {
    nodes: ShopifyImage[];
  };

  options: {
    name: string;
    values: string[];
  }[];

  variants: {
    nodes: ShopifyProductVariantResponse[];
  };

  // Swatch metafield reference list (metaobject)
  metafield?: {
    references?: {
      nodes: MetaobjectNode[];
    };
  } | null;
}

// -----------------------------------------------------------------------------
// RAW METAOBJECT TYPE (Storefront API)
// -----------------------------------------------------------------------------

export interface MetaobjectNode {
  __typename: "Metaobject";
  id: string;
  type: string;
  fields: {
    key: string;
    value: string | null;
    reference?: {
      __typename: string;
      image?: {
        url: string;
        altText: string | null;
      } | null;
    } | null;
  }[];
}

// -----------------------------------------------------------------------------
// MAPPED DOMAIN TYPES (Used in your app)
// -----------------------------------------------------------------------------

// A clean image representation
export interface ProductImage {
  url: string;
  alt: string | null;
}

// Metaobject-enriched option metadata (swatch)
export interface MetaColor {
  label?: string | null;
  hex?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  baseColor?: string | null;
  basePattern?: string | null;
}

// One option value inside "Color" or "Size"
export interface OptionValue {
  name: string;
  value: string;
  meta?: MetaColor | null;
}

// A product option (Color or Size)
export interface ProductOption {
  name: ShopifyProductOptionsNames | string;
  values: OptionValue[];
}


// Full variant used for ProductFullData
export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  currency: string;
  available: boolean;
  inventoryQuantity: number | null;
  selectedOptions: ShopifySelectedOptions[];
  image: ShopifyImage | null;
}

// Final mapped product with enriched options + swatches
export interface ProductFullData extends Product {
  options: ProductOption[];
  variants: ProductVariant[];
  // grouped[color][size] = variant | null
  grouped: Record<string, Record<string, ProductVariant | null>>;
}

// -----------------------------------------------------------------------------
// Basic Product mapping type (your simpler list/detail type)
// -----------------------------------------------------------------------------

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
