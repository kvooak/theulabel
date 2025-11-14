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

export class ShopifyStorefrontClient {
  private client: GraphQLClient;

  constructor() {
    // @ts-ignore
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    // @ts-ignore
    const token = process.env.SHOPIFY_STOREFRONT_TOKEN;

    if (!domain) throw new Error("Missing SHOPIFY_STORE_DOMAIN");
    if (!token) throw new Error("Missing SHOPIFY_STOREFRONT_TOKEN");

    this.client = new GraphQLClient(
      `https://${domain}/api/2025-10/graphql.json`,
      {
        headers: {
          "X-Shopify-Storefront-Access-Token": token,
          "Content-Type": "application/json",
        },
      },
    );
  }

  private async request<T>(
    query: string,
    variables?: Record<string, any>,
  ): Promise<T> {
    try {
      return await this.client.request<T>(query, variables);
    } catch (err: any) {
      console.error("Shopify GraphQL Error:", err.response?.errors || err);
      throw new Error("Shopify API request failed");
    }
  }

  // -------------------------------------------------------------------------
  // Single product by handle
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
            }
          }
        }
      }
    `;

    const data = await this.request<{
      product: ShopifyProductResponse | null;
    }>(query, { handle });

    if (!data.product) return null;
    return mapProduct(data.product);
  }

  // -------------------------------------------------------------------------
  // Paginated products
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

    const data = await this.request<{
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
  // Collection → products by handle (paginated)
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

    const data = await this.request<{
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
}
