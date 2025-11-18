import ProductInfo from "@/components/product-detail/product-info.tsx";
import ProductGallery from "@/components/product-detail/product-gallery.tsx";
import ProductSpecifications from "@/components/product-detail/product-specifications.tsx";
import { ShopifyClient } from "@/lib/shopify-client.ts";
import { ProductFullData } from "@/types/shopify.ts";

export default async function Page({ params }: { params: Promise<{ handle: string }> }) {
  const resolved = await params;
  const shopify = ShopifyClient.getInstance();

  const product: ProductFullData | null = await shopify.getFullProduct(resolved.handle);

  if (!product) return null;

  const { items: productsBySku } = await shopify.getProductsByTag({ tag: product.tags[0] || "" });

  return (
    <div className="container mt-27 mx-auto min-h-screen bg-background">
      <div className="flex overflow-hidden">
        <ProductInfo product={product} />
        <ProductGallery product={product} />
        <ProductSpecifications product={product} productsBySku={productsBySku} />
      </div>
    </div>
  );
}
