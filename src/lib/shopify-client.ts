import { GraphQLClient, gql } from "graphql-request";
import { mapProduct, mapVariant, metaobjectToRecord } from "@/lib/utils";
import type {
  ProductVariant,
  OptionValue,
  Product,
  ProductFullData,
  ProductOption,
  ShopifyProductResponse,
} from "@/types/shopify";

// -----------------------------------------------------------------------------
// GRAPHQL QUERIES (STOREFRONT ONLY)
// -----------------------------------------------------------------------------

export const PRODUCT_BY_TAG_QUERY = gql`
query ProductsByTagStorefront($tag: String!, $limit: Int!) {
  products(first: $limit, query: $tag) {
    edges {
      node {
        id
        title
        handle
        description
        tags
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
          optionValues {
            id
            name
            swatch {
              color
              image {
                previewImage {
                  url
                  altText
                }
                alt
              }
            }
          }
        }
        variants(first: 50) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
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
  }
}
`;

export const PRODUCT_BY_HANDLE_QUERY = gql`
  query ProductFullStorefront($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      tags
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
        optionValues {
          id
          name
          swatch {
            color
            image {
              previewImage {
                url
                altText
              }
              alt    
            }
          }
        }
      }
      variants(first: 100) {
        nodes {
          id
          title
          sku
          availableForSale
          quantityAvailable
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

export const PRODUCT_BY_LIMIT_QUERY = gql`
  query ProductsByLimitStorefront($limit: Int!, $cursor: String) {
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
        options {
          name
          values
        }
        variants(first: 100) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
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
        metafield(namespace: "custom", key: "swatches") {
          references(first: 100) {
            nodes {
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
// SHOPIFY CLIENT CLASS (STOREFRONT ONLY)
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

  // ---------------------------------------------------------------------------
  // INTERNAL API WRAPPER
  // ---------------------------------------------------------------------------

  private async sfRequest<T>(
    query: string,
    variables?: Record<string, any>,
  ): Promise<T> {
    try {
      return await this.storefront.request<T>(query, variables);
    } catch (err: any) {
      console.error("Storefront GraphQL Error:", err.response?.errors || err);
      throw new Error("Storefront API request failed");
    }
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT: get product by handle (simple mapped Product)
  // ---------------------------------------------------------------------------

  async getProductByHandle(handle: string): Promise<Product | null> {
    const data = await this.sfRequest<{ product: ShopifyProductResponse | null }>(
      PRODUCT_BY_HANDLE_QUERY,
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
    }>(PRODUCT_BY_LIMIT_QUERY, { limit, cursor });

    const { pageInfo, nodes } = data.products;

    return {
      items: nodes.map(mapProduct),
      nextCursor: pageInfo.endCursor,
      hasNextPage: pageInfo.hasNextPage,
    };
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT — Full product with options + variants + swatch metaobjects
  // ---------------------------------------------------------------------------

  async getProductFullOptions(handle: string): Promise<ProductFullData | null> {
    const sf = await this.sfRequest<{ product: ShopifyProductResponse }>(
      PRODUCT_BY_HANDLE_QUERY,
      { handle },
    );

    const product = sf.product;
    if (!product) return null;

    // --- 1) Build variants with Storefront inventory (quantityAvailable) ----
    const variants: ProductVariant[] = product.variants.nodes.map(mapVariant);

    // --- 2) Swatches via product metafield → metaobjects ---------------------
    const metaOptionsMap: Record<string, OptionValue[]> = {};

    const swatchMetafield = product.metafield;
    const swatchNodes: any[] =
      swatchMetafield?.references?.nodes?.filter(
        (n: any) => n && n.__typename === "Metaobject",
      ) ?? [];

    for (const node of swatchNodes) {
      const record = metaobjectToRecord(node) ?? {};

      const optionName = record.option_name as string | undefined;
      const optionValue = record.option_value as string | undefined;

      if (!optionName || !optionValue) continue;

      if (!metaOptionsMap[optionName]) {
        metaOptionsMap[optionName] = [];
      }

      metaOptionsMap[optionName].push({
        name: optionValue,
        value: optionValue,
        meta: record,
      });
    }

    // --- 3) Build options array, merging Storefront options + swatch meta ----
    const options: ProductOption[] = product.options.map((o: any) => {
      const metaValues = metaOptionsMap[o.name];

      if (!metaValues || metaValues.length === 0) {
        // No metaobjects for this option → plain values
        return {
          name: o.name,
          values: o.values.map(
            (val: string): OptionValue => ({
              name: val,
              value: val,
            }),
          ),
        };
      }

      // Index swatch meta by value for quick lookup
      const byValue = new Map<string, OptionValue>();
      for (const mv of metaValues) {
        byValue.set(mv.value, mv);
      }

      // Preserve Storefront order, inject meta if we have it
      const values: OptionValue[] = o.values.map((val: string) => {
        const metaVal = byValue.get(val);
        if (metaVal) return metaVal;
        return { name: val, value: val };
      });

      return { name: o.name, values };
    });

    // --- 4) Grouped: Color → Size → Variant (same structure as before) ------
    const grouped: Record<string, Record<string, ProductVariant | null>> = {};

    const colorOption = options.find(
      (o) => o.name.toLowerCase() === "color",
    );
    const sizeOption = options.find((o) => o.name.toLowerCase() === "size");

    if (colorOption && sizeOption) {
      for (const color of colorOption.values) {
        grouped[color.value] = {};

        for (const size of sizeOption.values) {
          const match = variants.find((v) => {
            return (
              v.selectedOptions.some((o: any) => o.name === "Color" && o.value === color.value)
              && v.selectedOptions.some((o: any) => o.name === "Size" && o.value === size.value)
            );
          });

          grouped[color.value][size.value] = match ?? null;
        }
      }
    }

    return {
      ...mapProduct(product),
      options,
      variants,
      grouped,
    };
  }
}
