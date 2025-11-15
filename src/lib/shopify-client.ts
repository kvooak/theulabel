import { GraphQLClient, gql } from "graphql-request";
import { mapProduct, metaobjectToRecord } from "@/lib/utils";
import type {
  _ProductVariant,
  OptionValue,
  Product,
  ProductFullData,
  ProductOption,
  ShopifyProductResponse,
} from "@/types/shopify";

// -----------------------------------------------------------------------------
// GRAPHQL QUERIES (ALL MOVED TO TOP)
// -----------------------------------------------------------------------------

export const PRODUCT_STOREFRONT_QUERY = gql`
  query ProductByHandle($handle: String!) {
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
      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
          price {
            amount
          }
          image {
            url
          }
          selectedOptions {
            name
            value
          }
        }
      }
      options {
        name
        values
      }
    }
  }
`;

export const PRODUCT_OPTIONS_ADMIN_QUERY = gql`
  query ProductOptions($id: ID!) {
    product(id: $id) {
      id
      title
      options(first: 20) {
        name
        optionValues(first: 50) {
          id
          name
          value
          linkedMetafieldValue {
            __typename
            ... on Metaobject {
              id
              type
              fields {
                key
                value
                reference {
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
      }
    }
  }
`;

export const VARIANT_INVENTORY_QUERY = gql`
  query VariantInventory($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        inventoryQuantity
      }
    }
  }
`;

export const PRODUCTS_QUERY = gql`
  query Products($limit: Int!, $cursor: String) {
    products(first: $limit, after: $cursor) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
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
        variants(first: 20) {
          nodes {
            id
            price {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
  }
`;

export const COLLECTION_PRODUCTS_QUERY = gql`
  query CollectionProducts($handle: String!, $limit: Int!, $cursor: String) {
    collectionByHandle(handle: $handle) {
      id
      title
      description
      products(first: $limit, after: $cursor) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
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
          variants(first: 20) {
            nodes {
              id
              price {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  }
`;

export const VARIANT_AVAILABILITY_QUERY = gql`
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

export type CollectionSummary = {
  id: string;
  title: string;
  description: string | null;
};

export type CollectionProductsResult = PaginatedResult<Product> & {
  collection: CollectionSummary;
};

// -----------------------------------------------------------------------------
// SHOPIFY CLIENT CLASS
// -----------------------------------------------------------------------------

export class ShopifyClient {
  private storefront: GraphQLClient;
  private admin: GraphQLClient;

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
    // @ts-ignore
    const admin_token = process.env.SHOPIFY_ADMIN_TOKEN!;

    if (!domain) throw new Error("Missing SHOPIFY_STORE_DOMAIN");
    if (!sf_token) throw new Error("Missing SHOPIFY_STOREFRONT_TOKEN");
    if (!admin_token) throw new Error("Missing SHOPIFY_ADMIN_TOKEN");

    // Storefront
    this.storefront = new GraphQLClient(
      `https://${domain}/api/2025-10/graphql.json`,
      {
        headers: {
          "X-Shopify-Storefront-Access-Token": sf_token,
          "Content-Type": "application/json",
        },
      },
    );

    // Admin
    this.admin = new GraphQLClient(
      `https://${domain}/admin/api/2025-01/graphql.json`,
      {
        headers: {
          "X-Shopify-Access-Token": admin_token,
          "Content-Type": "application/json",
        },
      },
    );
  }

  // ---------------------------------------------------------------------------
  // INTERNAL API WRAPPERS
  // ---------------------------------------------------------------------------

  private async sfRequest<T>(query: string, variables?: Record<string, any>): Promise<T> {
    try {
      return await this.storefront.request<T>(query, variables);
    } catch (err: any) {
      console.error("Storefront GraphQL Error:", err.response?.errors || err);
      throw new Error("Storefront API request failed");
    }
  }

  private async adminRequest<T>(query: string, variables?: Record<string, any>): Promise<T> {
    try {
      return await this.admin.request<T>(query, variables);
    } catch (err: any) {
      console.error("Admin GraphQL Error:", err.response?.errors || err);
      throw new Error("Admin API request failed");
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
  // STOREFRONT: paginated products
  // ---------------------------------------------------------------------------

  async getProducts(
    { limit = 10, cursor = null }: PaginationArgs = {},
  ): Promise<PaginatedResult<Product>> {
    const data = await this.sfRequest<{
      products: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        nodes: ShopifyProductResponse[];
      };
    }>(PRODUCTS_QUERY, { limit, cursor });

    const { pageInfo, nodes } = data.products;

    return {
      items: nodes.map(mapProduct),
      nextCursor: pageInfo.endCursor,
      hasNextPage: pageInfo.hasNextPage,
    };
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT: collection → products
  // ---------------------------------------------------------------------------

  async getCollectionProductsByHandle(
    handle: string,
    { limit = 10, cursor = null }: PaginationArgs = {},
  ): Promise<CollectionProductsResult | null> {
    const data = await this.sfRequest<{
      collectionByHandle: {
        id: string;
        title: string;
        description: string | null;
        products: {
          pageInfo: { hasNextPage: boolean; endCursor: string | null };
          nodes: ShopifyProductResponse[];
        };
      } | null;
    }>(COLLECTION_PRODUCTS_QUERY, { handle, limit, cursor });

    if (!data.collectionByHandle) return null;

    const { id, title, description, products } = data.collectionByHandle;

    return {
      collection: { id, title, description },
      items: products.nodes.map(mapProduct),
      nextCursor: products.pageInfo.endCursor,
      hasNextPage: products.pageInfo.hasNextPage,
    };
  }

  // ---------------------------------------------------------------------------
  // ADMIN: variant availability
  // ---------------------------------------------------------------------------

  async getVariantAvailability(variantId: string) {
    const data = await this.adminRequest<{
      productVariant: {
        id: string;
        storeAvailability: {
          pickupEnabled: boolean;
          available: boolean;
          location: { name: string; address: { city: string; country: string } };
        }[];
      };
    }>(VARIANT_AVAILABILITY_QUERY, { id: variantId });

    return data.productVariant.storeAvailability;
  }

  // ---------------------------------------------------------------------------
  // ADMIN: full metafield-linked options + full product data
  // ---------------------------------------------------------------------------

  async getProductFullOptions(handle: string): Promise<ProductFullData | null> {
    const storefront = await this.sfRequest<{ product: any }>(
      PRODUCT_STOREFRONT_QUERY,
      { handle },
    );

    const product = storefront.product;
    if (!product) return null;

    const productId = product.id;

    // Get option metaobjects
    const adminOpts = await this.adminRequest<{ product: any }>(
      PRODUCT_OPTIONS_ADMIN_QUERY,
      { id: productId },
    );

    const metaOptionsMap: Record<string, OptionValue[]> = {};

    for (const opt of adminOpts.product.options) {
      metaOptionsMap[opt.name] = opt.optionValues.map((ov: any) => ({
        name: ov.name,
        value: ov.value,
        meta: metaobjectToRecord(ov.linkedMetafieldValue),
      }));
    }

    // Variant inventory
    const variantIds = product.variants.nodes.map((v: any) => v.id);
    const adminInv = await this.adminRequest<{ nodes: any[] }>(
      VARIANT_INVENTORY_QUERY,
      { ids: variantIds },
    );

    const invMap: Record<string, number> = {};
    for (const node of adminInv.nodes) {
      if (node?.id) invMap[node.id] = node.inventoryQuantity;
    }

    // Construct variant objects
    const variants: _ProductVariant[] = product.variants.nodes.map((v: any) => ({
      id: v.id,
      title: v.title,
      price: parseFloat(v.price.amount),
      available: v.availableForSale,
      inventoryQuantity: invMap[v.id] ?? null,
      selectedOptions: v.selectedOptions,
      image: v.image?.url ?? null,
    }));

    // Build options list with metaobjects
    const options: ProductOption[] = product.options.map((o: any) => ({
      name: o.name,
      values: metaOptionsMap[o.name] ?? o.values.map((v: string) => ({ name: v, value: v })),
    }));

    // Grouped: Color → Size → Variant
    const grouped: Record<string, Record<string, _ProductVariant | null>> = {};

    const colorOption = options.find(o => o.name.toLowerCase() === "color");
    const sizeOption = options.find(o => o.name.toLowerCase() === "size");

    if (colorOption && sizeOption) {
      for (const color of colorOption.values) {
        grouped[color.value] = {};

        for (const size of sizeOption.values) {
          const matching = variants.find(v =>
            v.selectedOptions.some(o => o.name === "Color" && o.value === color.value) &&
            v.selectedOptions.some(o => o.name === "Size" && o.value === size.value),
          );

          grouped[color.value][size.value] = matching ?? null;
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
