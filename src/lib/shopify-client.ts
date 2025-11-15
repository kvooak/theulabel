import { GraphQLClient, gql } from "graphql-request";
import { mapProduct } from "@/lib/utils";
import type { Product, ShopifyProductResponse } from "@/types/shopify";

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
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    // @ts-ignore
    const sf_token = process.env.SHOPIFY_STOREFRONT_TOKEN;
    // @ts-ignore
    const admin_token = process.env.SHOPIFY_ADMIN_TOKEN;

    if (!domain) throw new Error("Missing SHOPIFY_STORE_DOMAIN");
    if (!sf_token) throw new Error("Missing SHOPIFY_STOREFRONT_TOKEN");
    if (!admin_token) throw new Error("Missing SHOPIFY_ADMIN_TOKEN");

    // Storefront (public data)
    this.storefront = new GraphQLClient(
      `https://${domain}/api/2025-10/graphql.json`,
      {
        headers: {
          "X-Shopify-Storefront-Access-Token": sf_token,
          "Content-Type": "application/json",
        },
      },
    );

    // Admin (private data)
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

  // -------------------------------------------------------------------------
  // Internal requester: Safe unified wrapper
  // -------------------------------------------------------------------------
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

  // -------------------------------------------------------------------------
  // Storefront API — Products
  // -------------------------------------------------------------------------
  async getProductByHandle(handle: string): Promise<Product | null> {
    const query = gql`
      query Product($handle: String!) {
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
    `;

    const data = await this.sfRequest<{ product: ShopifyProductResponse | null }>(
      query,
      { handle },
    );

    if (!data.product) return null;
    return mapProduct(data.product);
  }

  // -------------------------------------------------------------------------
  // Storefront API — Paginated products
  // -------------------------------------------------------------------------
  async getProducts(
    { limit = 10, cursor = null }: PaginationArgs = {},
  ): Promise<PaginatedResult<Product>> {
    const query = gql`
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

    const data = await this.sfRequest<{
      products: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        nodes: ShopifyProductResponse[];
      };
    }>(query, { limit, cursor });

    const { pageInfo, nodes } = data.products;

    return {
      items: nodes.map(mapProduct),
      nextCursor: pageInfo.endCursor,
      hasNextPage: pageInfo.hasNextPage,
    };
  }

  // -------------------------------------------------------------------------
  // Storefront API — Collection → products
  // -------------------------------------------------------------------------
  async getCollectionProductsByHandle(
    handle: string,
    { limit = 10, cursor = null }: PaginationArgs = {},
  ): Promise<CollectionProductsResult | null> {
    const query = gql`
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
    }>(query, { handle, limit, cursor });

    if (!data.collectionByHandle) return null;

    const { id, title, description, products } = data.collectionByHandle;

    return {
      collection: { id, title, description },
      items: products.nodes.map(mapProduct),
      nextCursor: products.pageInfo.endCursor,
      hasNextPage: products.pageInfo.hasNextPage,
    };
  }

  // -------------------------------------------------------------------------
  // ADMIN API — storeAvailability for a variant
  // -------------------------------------------------------------------------
  async getVariantAvailability(variantId: string) {
    const query = gql`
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

    const data = await this.adminRequest<{
      productVariant: {
        id: string;
        storeAvailability: {
          pickupEnabled: boolean;
          available: boolean;
          location: { name: string; address: { city: string; country: string } };
        }[];
      };
    }>(query, { id: variantId });

    return data.productVariant.storeAvailability;
  }

// -------------------------------------------------------------------------
// ADMIN API — Get product options for a product
// -------------------------------------------------------------------------
  async getProductOptions(productId: string) {
    const query = gql`
      query GetProductOptions($id: ID!) {
        product(id: $id) {
          id
          title

          options {
            id
            name
            optionValues {
              id
              name
              value

              metafields(first: 10) {
                edges {
                  node {
                    namespace
                    key
                    type
                    value
                  }
                }
              }

              image {
                url
                altText
              }
            }
          }
        }
      }
    `;

    const data = await this.adminRequest<{
      productVariant: {
        id: string;
        storeAvailability: {
          pickupEnabled: boolean;
          available: boolean;
          location: { name: string; address: { city: string; country: string } };
        }[];
      };
    }>(query, { id: productId });

    return data.productVariant.storeAvailability;
  }
}


