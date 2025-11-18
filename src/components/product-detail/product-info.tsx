import { type Product } from "@/types/shopify.ts";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <div
      className="hidden lg:flex flex-col w-1/3 px-8 py-12 overflow-y-auto scrollable-container bg-background border-r border-border gap-12">
      {/* Description Section */}
      <div className="font-good-sans flex flex-col gap-4">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Description
        </h3>
        <p className="text-sm leading-relaxed text-foreground">
          {product.description}
        </p>
      </div>
    </div>
  );
}
