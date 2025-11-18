import { ProductCard } from "@/components/product-card";
import { type Product } from "@/types/shopify.ts";
import { ShopifyClient } from "@/lib/shopify-client.ts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";

export async function ProductGrid() {
  const shopify = ShopifyClient.getInstance();
  const page = await shopify.getProducts({ limit: 30 });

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
    <>
      {/* Filter bar */}
      <div className="font-good-sans py-6 md:py-8">
        <div className="flex items-center gap-5">
          <span className="text-xs">SIZE:</span>
          <Select defaultValue="all">
            <SelectTrigger className="data-[size=default]:h-5 w-[68px] gap-4 border-black text-xs px-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="text-xs" value="all">
                ALL
              </SelectItem>
              <SelectItem className="text-xs" value="os">
                OS
              </SelectItem>
              <SelectItem className="text-xs" value="s">
                S
              </SelectItem>
              <SelectItem className="text-xs" value="m">
                M
              </SelectItem>
              <SelectItem className="text-xs" value="l">
                L
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2px] w-screen max-w-none relative left-1/2 right-1/2 -translate-x-1/2">
        {page.items.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
