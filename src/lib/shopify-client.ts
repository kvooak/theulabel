import { GraphQLClient } from "graphql-request";
import { mapProduct, mapProductOptions, mapVariant, ShopifyProductOptionsName } from "@/lib/utils";
import type {
  ProductVariant,
  Product,
  ProductFullData,
  ShopifyProductResponse, ProductOption,
} from "@/types/shopify";
import { PRODUCT_BY_HANDLE_QUERY, PRODUCT_BY_LIMIT_QUERY } from "@/lib/shopify-queries.ts";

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
    const grouped: Record<string, Record<string, ProductVariant | null>> = {};

    for (const color of options.colors) {
      grouped[color.name] = {};

      for (const size of options.sizes) {
        const match = variants.find((v) => {
          return (
            v.selectedOptions.some((o: any) => o.name.toLowerCase() === ShopifyProductOptionsName.COLOR && o.value === color.name)
            && v.selectedOptions.some((o: any) => o.name.toLowerCase() === ShopifyProductOptionsName.SIZE && o.value === size.name)
          );
        });

        grouped[color.name][size.name] = match ?? null;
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
