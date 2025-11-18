import { GraphQLClient } from "graphql-request";
import { mapProduct, mapProductOptions, mapVariant } from "@/lib/utils";
import type {
  ProductVariant,
  Product,
  ProductFullData,
  ShopifyProductResponse, ProductOption, ProductGroupedVariants,
} from "@/types/shopify";
import { PRODUCT_BY_HANDLE_QUERY, PRODUCT_BY_LIMIT_QUERY, PRODUCT_BY_TAG_QUERY } from "@/lib/shopify-queries.ts";

// -----------------------------------------------------------------------------
// SUPPORT TYPES
// -----------------------------------------------------------------------------

interface PaginationArgs {
  limit?: number;
  cursor?: string | null;
}

interface SearchByTagArgs {
  limit?: number;
  tag: string;
}

type Result<T> = {
  items: T[];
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

  async getProduct(handle: string): Promise<Product | null> {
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
  // STOREFRONT: Get Full Products By Tags
  // ---------------------------------------------------------------------------

  async getProductsByTag({ limit = 10, tag }: SearchByTagArgs): Promise<Result<ProductFullData>> {
    if (tag === "") {
      return {
        items: [],
      };
    }

    const data = await this.sfRequest<{
      products: {
        edges: { node: ShopifyProductResponse }[];
      };
    }>(PRODUCT_BY_TAG_QUERY, { limit, tag });

    const { edges } = data.products;

    const items = edges
      .map((edge) => edge.node)
      .map((node) => {
        const variants: ProductVariant[] = node.variants.nodes.map(mapVariant);
        const options: ProductOption = mapProductOptions(node.options);

        // Grouped: Color → Size → Variant
        const grouped: ProductGroupedVariants = {};

        for (const color of options.colors) {
          grouped[color.name] = [];

          for (const size of options.sizes) {
            const match = variants.find((v) => v.colorName === color.name && v.size === size.name);

            if (match) {
              grouped[color.name].push({ ...match, colorHex: color.hex });
            }
          }
        }
        return ({
          ...mapProduct(node),
          options,
          variants,
          grouped,
        });
      });

    return { items };
  }

  // ---------------------------------------------------------------------------
  // STOREFRONT — Full product with options + variants + swatch
  // ---------------------------------------------------------------------------

  async getFullProduct(handle: string): Promise<ProductFullData | null> {
    const sf = await this.sfRequest<{ product: ShopifyProductResponse }>(
      PRODUCT_BY_HANDLE_QUERY,
      { handle },
    );

    const product = sf.product;
    if (!product) return null;

    const variants: ProductVariant[] = product.variants.nodes.map(mapVariant);

    const options: ProductOption = mapProductOptions(product.options);

    // Grouped: Color → Size → Variant
    const grouped: ProductGroupedVariants = {};

    for (const color of options.colors) {
      grouped[color.name] = [];

      for (const size of options.sizes) {
        const match = variants.find((v) => v.colorName === color.name && v.size === size.name);

        if (match) {
          grouped[color.name].push({ ...match, colorHex: color.hex });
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
