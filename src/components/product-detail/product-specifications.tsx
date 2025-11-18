import { Button } from "@/components/ui/button";
import type { ProductFullData, ProductVariant } from "@/types/shopify.ts";
import { cn, formatPrice } from "@/lib/utils.ts";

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
      className="lg:flex flex-col w-1/3 px-8 py-12 overflow-y-auto scrollable-container border-l border-border gap-8">
      {/* Product Title and ID */}
      <div className="font-serif flex flex-col gap-1">
        <h1 className="text-4xl italic font-light text-foreground">{product.title}</h1>
      </div>

      {/* Color Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-xs text-foreground uppercase">Color</p>
        <div className="flex flex-col gap-2">
          <p className="text-xs text-foreground">{colorNames.join(" / ")}</p>
          <div className="flex gap-2">
            {colorNames.map((colorName: string) => (
              <div
                key={colorName.toLowerCase()}
                className={cn(
                  "w-10 h-10 border border-border",
                  `bg-[${product.grouped[colorName][0].colorHex}]`,
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Size Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-xs text-foreground uppercase">Size</p>
        <div className="flex gap-2">
          {product.variants.map((v: ProductVariant) => v.size).map((size) => (
            <Button
              key={`${product.title.toLowerCase()}-size-${size}`}
              variant="outline"
              className="w-10 h-10 p-0 border-foreground hover:bg-background transition-none hover:font-semibold hover:underline hover:underline-offset-2 cursor-pointer text-sm"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="font-good-sans flex flex-col gap-2">
        <p className="text-xs text-foreground uppercase">Price</p>
        <p
          className="text-[8px] lg:text-xs font-good-sans underline-offset-2 lg:underline-offset-5 underline leading-none">
          {product.variants[1].currency}{formatPrice(product.variants[0].price)}
        </p>
      </div>

      <Button
        className="font-good-sans text-sm w-2/3 bg-primary cursor-pointer hover:bg-primary/85 text-primary-foreground tracking-wider py-6 duration-300 rounded-full">
        ORDER
      </Button>
    </div>
  )
    ;
}
