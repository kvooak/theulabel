import ProductInfo from "@/components/product-info.tsx";
import ProductGallery from "@/components/product-gallery.tsx";
import ProductSpecifications from "@/components/product-specifications.tsx";
import { ShopifyClient } from "@/lib/shopify-client.ts";
import { ProductFullData } from "@/types/shopify.ts";

export default async function Page({ params }: { params: Promise<{ handle: string }> }) {
  const resolved = await params;
  const shopify = ShopifyClient.getInstance();

  const product: ProductFullData | null = await shopify.getFullProduct(resolved.handle);

  if (!product) return null;

  const { items: productsBySku } = await shopify.getProductsByTag({ tag: product.tags[0] || "" });

  return (
    <div
      className="container md:gap-x-12 grid grid-cols-13 mt-0 mb-12 md:mb-0 md:mt-28 mx-auto min-h-screen bg-background">
      <div className="col-span-13 md:col-span-4">
        <ProductInfo />
      </div>

      <div className="col-span-13 md:col-span-5">
        <ProductGallery product={product} />
      </div>

      <div className="col-span-13 md:col-span-4">
        <ProductSpecifications product={product} productsBySku={productsBySku} />
      </div>
    </div>
  );
}
