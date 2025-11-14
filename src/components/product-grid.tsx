import { ProductCard } from "@/components/product-card";
import { ShopifyStorefrontClient } from "@/lib/shopify-client";
import { type Product } from "@/types/shopify.ts";

export async function ProductGrid() {
  const shopify = new ShopifyStorefrontClient();

// 1. Basic products (first page, 10 items)
  const page1 = await shopify.getProducts({ limit: 20 });

// 2. Next page
//   if (page1.hasNextPage && page1.nextCursor) {
//     const page2 = await shopify.getProducts({ cursor: page1.nextCursor });
//   }

// 3. Products in a collection
//   const coll = await shopify.getCollectionProductsByHandle("dresses");
//   if (coll) {
//     console.log(coll.collection.title, coll.items.length);
//   }

// 4. Single product
//   const product = await shopify.getProductByHandle("monica-long-dress");

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 w-screen max-w-none relative left-1/2 right-1/2 -translate-x-1/2">
      {page1.items.map((product: Product) => (
        console.log(product),
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
