import { GraphQLClient, gql } from "graphql-request";
import { type ShopifyProductResponse, type Product } from "@/types/shopify";
import { mapProduct } from "@/lib/utils.ts";

export class ShopifyStorefrontClient {
  private client: GraphQLClient;

  constructor() {
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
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

  private async request<T>(query: string, variables?: any): Promise<T> {
    try {
      return await this.client.request<T>(query, variables);
    } catch (err: any) {
      console.error("Shopify GraphQL Error:", err.response?.errors || err);
      throw new Error("Shopify API request failed");
    }
  }

  // -------------------------------------------------------------------------
  // Get multiple products
  // -------------------------------------------------------------------------
  async getProducts(limit = 20): Promise<Product[]> {
    const query = gql`
      query Products($limit: Int!) {
        products(first: $limit) {
          nodes {
            id
            title
            handle
            description
            featuredMedia {
              previewImage {
                url
                altText
              }
            }
            media(first: 10) {
              nodes {
                previewImage {
                  url
                  altText
                }
              }
            }
            variants(first: 10) {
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
    `;

    const data = await this.request<{ products: { nodes: ShopifyProductResponse[] } }>(
      query,
      { limit },
    );

    return data.products.nodes.map(mapProduct);
  }

  // -------------------------------------------------------------------------
  // Get a single product by handle
  // -------------------------------------------------------------------------
  async getProduct(handle: string): Promise<Product | null> {
    const query = gql`
      query Product($handle: String!) {
        product(handle: $handle) {
          id
          title
          handle
          description
          featuredMedia {
            previewImage {
              url
              altText
            }
          }
          media(first: 50) {
            nodes {
              previewImage {
                url
                altText
              }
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

    const data = await this.request<{ product: ShopifyProductResponse | null }>(
      query,
      { handle },
    );

    return data.product ? mapProduct(data.product) : null;
  }

  // -------------------------------------------------------------------------
  // Search products
  // -------------------------------------------------------------------------
  async searchProducts(queryText: string): Promise<Product[]> {
    const query = gql`
      query Search($query: String!) {
        products(query: $query, first: 20) {
          nodes {
            id
            title
            handle
            description
            featuredMedia {
              previewImage {
                url
                altText
              }
            }
            media(first: 50) {
              nodes {
                previewImage {
                  url
                  altText
                }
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
    `;

    const data = await this.request<{ products: { nodes: ShopifyProductResponse[] } }>(
      query,
      { query: queryText },
    );

    return data.products.nodes.map(mapProduct);
  }
}
