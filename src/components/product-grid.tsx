import { ProductCard } from "@/components/product-card";
import { ShopifyStorefrontClient } from "@/lib/shopify-client";
import { type Product } from "@/types/shopify.ts";

export async function ProductGrid() {
  const shopify = new ShopifyStorefrontClient();
  const products: Product[] = await shopify.getProducts(20);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-border">
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
