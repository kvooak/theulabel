import ProductInfo from "@/components/product-detail/product-info.tsx";
import ProductGallery from "@/components/product-detail/product-gallery.tsx";
import ProductSpecifications from "@/components/product-detail/product-specifications.tsx";
import { ShopifyClient } from "@/lib/shopify-client.ts";

export default async function Page({ params }: { params: Promise<{ handle: string }> }) {
  const resolved = await params;
  const shopify = ShopifyClient.getInstance();

  const product = await shopify.getProductByHandle(resolved.handle);
  // console.log(product);

  if (!product) return null;
  const fullOptions = await shopify.getProductFullOptions(product.handle);
  console.log(JSON.stringify(fullOptions, null, 2));
  
  return (
    <div className="min-h-screen bg-background">
      <div className="flex overflow-hidden">
        <ProductInfo product={product} />
        <ProductGallery product={product} isMobile={false} />
        <ProductSpecifications product={product} />
      </div>
    </div>
  );
}
