import { type Product } from "@/types/shopify.ts";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <div
      className="hidden lg:flex flex-col w-1/3 pb-12 pl-3.5 pr-16 overflow-y-auto scrollable-container gap-12">
      {/* Description Section */}
      <div className="font-good-sans flex flex-col gap-4">
        <h3 className="text-[10px] text-foreground uppercase">
          Description
        </h3>
        <p className="text-xs leading-relaxed text-foreground">
          {product.description}
        </p>
      </div>
    </div>
  );
}
