import ProductInfo from "@/components/product-detail/product-info.tsx";
import ProductGallery from "@/components/product-detail/product-gallery.tsx";
import ProductSpecifications from "@/components/product-detail/product-specifications.tsx";
import { ShopifyClient } from "@/lib/shopify-client.ts";
import { ProductFullData } from "@/types/shopify.ts";

export default async function Page({ params }: { params: Promise<{ handle: string }> }) {
  const resolved = await params;
  const shopify = ShopifyClient.getInstance();

  const product: ProductFullData | null = await shopify.getProductFullOptions(resolved.handle);
  console.log(JSON.stringify(product, null, 2));

  if (!product) return null;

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
