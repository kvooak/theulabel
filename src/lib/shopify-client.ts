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
// GRAPHQL QUERIES (STOREFRONT ONLY)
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
      # Swatch metaobjects linked via product metafield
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
`;

/**
 * Generic metaobjects-by-ID query using Storefront API.
 * You may or may not need this elsewhere; it’s not used inside getProductFullOptions now,
 * but it’s valid with your `unauthenticated_read_metaobjects` scope.
 */
export const METAOBJECTS_BY_ID_QUERY = gql`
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
  // STOREFRONT: variant pickup availability
  // ---------------------------------------------------------------------------

  async getVariantAvailability(variantId: string) {
    const data = await this.sfRequest<{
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
  // STOREFRONT: metaobjects by ID (generic helper)
  // ---------------------------------------------------------------------------

  async getMetaobjectsById(ids: string[]) {
    if (ids.length === 0) return {};

    const res = await this.sfRequest<{ nodes: any[] }>(
      METAOBJECTS_BY_ID_QUERY,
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
  // STOREFRONT — Full product with options + variants + swatch metaobjects
  // ---------------------------------------------------------------------------

  async getProductFullOptions(handle: string): Promise<ProductFullData | null> {
    const sf = await this.sfRequest<{ product: any }>(
      PRODUCT_STOREFRONT_QUERY,
      { handle },
    );

    const product = sf.product;
    if (!product) return null;

    // --- 1) Build variants with Storefront inventory (quantityAvailable) ----
    const variants: _ProductVariant[] = product.variants.nodes.map((v: any) => ({
      id: v.id,
      title: v.title,
      price: parseFloat(v.price.amount),
      available: v.availableForSale,
      inventoryQuantity:
        typeof v.quantityAvailable === "number" ? v.quantityAvailable : null,
      selectedOptions: v.selectedOptions,
      image: v.image?.url ?? null,
    }));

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
    const grouped: Record<string, Record<string, _ProductVariant | null>> = {};

    const colorOption = options.find(
      (o) => o.name.toLowerCase() === "color",
    );
    const sizeOption = options.find((o) => o.name.toLowerCase() === "size");

    if (colorOption && sizeOption) {
      for (const color of colorOption.values) {
        grouped[color.value] = {};

        for (const size of sizeOption.values) {
          const match = variants.find(
            (v) =>
              v.selectedOptions.some(
                (o: any) => o.name === "Color" && o.value === color.value,
              ) &&
              v.selectedOptions.some(
                (o: any) => o.name === "Size" && o.value === size.value,
              ),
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
