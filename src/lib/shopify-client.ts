import { GraphQLClient, gql } from "graphql-request";
import { mapProduct } from "@/lib/utils";
import type {
  _ProductVariant,
  Product,
  ProductFullData,
  ProductOption,
  ShopifyProductResponse,
} from "@/types/shopify";

// -----------------------------------------------------------------------------
// STOREFRONT QUERIES (valid with your permissions)
// -----------------------------------------------------------------------------

export const PRODUCT_STOREFRONT_QUERY = gql`
  query ProductFullStorefront($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      featuredImage {
        url
        altText
      }
      images(first: 50) {
        nodes {
          url
          altText
        }
      }
      options {
        name
        values
      }
      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
          quantityAvailable   # Storefront inventory (OK)
          price {
            amount
            currencyCode
          }
          image {
            url
            altText
          }
          selectedOptions {
            name
            value
          }
        }
      }
    }
  }
`;

export const METAOBJECTS_BY_ID_STOREFRONT = gql`
  query MetaobjectsById($ids: [ID!]!) {
    nodes(ids: $ids) {
      __typename
      ... on Metaobject {
        id
        type
        fields {
          key
          value
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

export const VARIANT_AVAILABILITY_STOREFRONT = gql`
  query VariantAvailability($id: ID!) {
    productVariant(id: $id) {
      id
      storeAvailability(first: 20) {
        pickupEnabled
        available
        location {
          name
          address {
            city
            country
          }
        }
      }
    }
  }
`;

// -----------------------------------------------------------------------------
// SUPPORT TYPES
// -----------------------------------------------------------------------------

type PaginationArgs = {
  limit?: number;
  cursor?: string | null;
};

type PaginatedResult<T> = {
  items: T[];
  nextCursor: string | null;
  hasNextPage: boolean;
};

// -----------------------------------------------------------------------------
// SHOPIFY CLIENT (Storefront-only)
// -----------------------------------------------------------------------------

export class ShopifyClient {
  private storefront: GraphQLClient;
  private static instance: ShopifyClient;

  static getInstance() {
    if (!ShopifyClient.instance) {
      ShopifyClient.instance = new ShopifyClient();
    }
    return ShopifyClient.instance;
  }

  private constructor() {
    // @ts-ignore
    const domain = process.env.SHOPIFY_STORE_DOMAIN!;
    // @ts-ignore
    const sf_token = process.env.SHOPIFY_STOREFRONT_TOKEN!;

    if (!domain) throw new Error("Missing SHOPIFY_STORE_DOMAIN");
    if (!sf_token) throw new Error("Missing SHOPIFY_STOREFRONT_TOKEN");

    this.storefront = new GraphQLClient(
      `https://${domain}/api/2025-10/graphql.json`,
      {
        headers: {
          "X-Shopify-Storefront-Access-Token": sf_token,
          "Content-Type": "application/json",
        },
      },
    );
  }

  // Shared wrapper
  private async sfRequest<T>(query: string, variables?: Record<string, any>): Promise<T> {
    try {
      return await this.storefront.request<T>(query, variables);
    } catch (err: any) {
      console.error("Storefront GraphQL Error:", err.response?.errors || err);
      throw new Error("Storefront API request failed");
    }
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT: get product by handle
  // ---------------------------------------------------------------------------

  async getProductByHandle(handle: string): Promise<Product | null> {
    const data = await this.sfRequest<{ product: ShopifyProductResponse | null }>(
      PRODUCT_STOREFRONT_QUERY,
      { handle },
    );

    if (!data.product) return null;
    return mapProduct(data.product);
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT: metaobjects (Storefront)
  // ---------------------------------------------------------------------------

  async getMetaobjectsById(ids: string[]) {
    if (ids.length === 0) return {};

    const res = await this.sfRequest<{ nodes: any[] }>(
      METAOBJECTS_BY_ID_STOREFRONT,
      { ids },
    );

    const out: Record<string, any> = {};
    for (const node of res.nodes) {
      if (node?.__typename === "Metaobject") {
        out[node.id] = node;
      }
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT: variant pickup availability
  // ---------------------------------------------------------------------------

  async getVariantAvailability(variantId: string) {
    const data = await this.sfRequest<{
      productVariant: {
        storeAvailability: Array<{
          pickupEnabled: boolean;
          available: boolean;
          location: { name: string; address: { city: string; country: string } };
        }>;
      };
    }>(VARIANT_AVAILABILITY_STOREFRONT, { id: variantId });

    return data.productVariant.storeAvailability;
  }

  // ---------------------------------------------------------------------------
  // NEW: Full product with Storefront inventory + metaobjects
  // ---------------------------------------------------------------------------

  async getProductFullOptions(handle: string): Promise<ProductFullData | null> {
    const sf = await this.sfRequest<{ product: any }>(
      PRODUCT_STOREFRONT_QUERY,
      { handle },
    );

    const product = sf.product;
    if (!product) return null;

    // variant inventory via Storefront
    const variants: _ProductVariant[] = product.variants.nodes.map((v: any) => ({
      id: v.id,
      title: v.title,
      price: parseFloat(v.price.amount),
      available: v.availableForSale,
      inventoryQuantity: v.quantityAvailable ?? null,
      selectedOptions: v.selectedOptions,
      image: v.image?.url ?? null,
    }));

    // basic options (no Admin metafields anymore)
    const options: ProductOption[] = product.options.map((o: any) => ({
      name: o.name,
      values: o.values.map((v: string) => ({ name: v, value: v })),
    }));

    // grouped Color → Size → Variant
    const grouped: Record<string, Record<string, _ProductVariant | null>> = {};

    const colorOption = options.find((o) => o.name.toLowerCase() === "color");
    const sizeOption = options.find((o) => o.name.toLowerCase() === "size");

    if (colorOption && sizeOption) {
      for (const color of colorOption.values) {
        grouped[color.value] = {};
        for (const size of sizeOption.values) {
          const match = variants.find(
            (v) =>
              v.selectedOptions.some((o) => o.name === "Color" && o.value === color.value) &&
              v.selectedOptions.some((o) => o.name === "Size" && o.value === size.value),
          );
          grouped[color.value][size.value] = match ?? null;
        }
      }
    }

    return {
      id: product.id,
      title: product.title,
      options,
      variants,
      grouped,
    };
  }
}
