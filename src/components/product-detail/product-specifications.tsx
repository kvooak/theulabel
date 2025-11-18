import { Button } from "@/components/ui/button";
import type { ProductFullData, ProductVariant } from "@/types/shopify.ts";
import { formatPrice } from "@/lib/utils.ts";

interface ProductSpecificationsProps {
  product: ProductFullData;
}

export default function ProductSpecifications({ product }: ProductSpecificationsProps) {
  console.log(JSON.stringify(product, null, 2));

  const colorNames: string[] = [];
  Object.entries(product.grouped).forEach(([colorName, variants]: [string, ProductVariant[]]) => {
    colorNames.push(colorName);
  });


  return (
    <div
      className="hidden lg:flex flex-col w-1/3 px-8 py-12 overflow-y-auto scrollable-container bg-background border-l border-border gap-8">
      {/* Product Title and ID */}
      <div className="font-serif flex flex-col gap-1">
        <h1 className="text-4xl italic font-light text-foreground">{product.title}</h1>
      </div>

      {/* Color Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Color</p>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-foreground">{colorNames.join(" / ")}</p>
          <div className="flex gap-2">
            {colorNames.map((colorName: string) => (
              <div key={colorName.toLowerCase()}
                   className={`w-10 h-10 bg-${product.grouped[colorName][0].colorHex} border border-border`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Size Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Size</p>
        <div className="flex gap-2">
          {product.variants.map((v: ProductVariant) => v.size).map((size) => (
            <Button
              key={`${product.title.toLowerCase()}-size-${size}`}
              variant="outline"
              className="w-10 h-10 p-0 font-semibold text-sm"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="font-good-sans flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Price</p>
        <p className="text-2xl font-semibold text-foreground">
          {product.variants[1].currency}{formatPrice(product.variants[0].price)}
        </p>
      </div>

      {/* Pre-order Button */}
      <Button
        className="font-good-sans w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full">
        BUY
      </Button>
    </div>
  )
    ;
}
