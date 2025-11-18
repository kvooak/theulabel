import { Button } from "@/components/ui/button";
import type { ProductFullData, ProductVariant } from "@/types/shopify.ts";
import { cn, formatPrice } from "@/lib/utils.ts";
import Link from "next/link";

interface ProductSpecificationsProps {
  product: ProductFullData;
  productsBySku: ProductFullData[];
}

export default function ProductSpecifications({ product, productsBySku }: ProductSpecificationsProps) {
  const colors = productsBySku.map((product: ProductFullData) => {
    return ({
      name: product.options.colors[0].name,
      hex: product.options.colors[0].hex,
    });
  });

  // console.log("product", product);
  // console.log("productsBySku", productsBySku);
  // console.log('colors', colors);

  return (
    <div
      className="lg:flex flex-col w-1/3 pl-16 pr-8 pb-12 overflow-y-auto scrollable-container gap-8">
      {/* Product Title and ID */}
      <div className="font-serif flex flex-col gap-1">
        <h1 className="text-4xl italic font-light text-foreground">{product.title}</h1>
      </div>

      {/* Color Selection */}
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-[10px] text-foreground uppercase">Color</p>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            {colors.map((color) => (
              <Link
                href={`/products/${productsBySku.find((product) => product.options.colors[0].name === color.name)?.handle || "/#"}`}
                key={color.name.toLowerCase()}
              >
                <div
                  style={{ backgroundColor: color.hex }}
                  className={
                    cn("hover:border-muted-foreground hover:border-3 border w-10 h-10 border-foreground transition-none cursor-pointer")
                  }
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Size Selection */
      }
      <div className="font-good-sans flex flex-col gap-4">
        <p className="text-[10px] text-foreground uppercase">Size</p>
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

      <div className="font-good-sans flex flex-col gap-2">
        <p className="text-[10px] text-foreground uppercase">Price</p>
        <p
          className="text-[8px] lg:text-xs font-good-sans underline-offset-2 lg:underline-offset-5 underline leading-none">
          {product.variants[1].currency}{formatPrice(product.variants[0].price)}
        </p>
      </div>

      <Button
        className="font-good-sans text-sm w-2/3 bg-foreground cursor-pointer hover:bg-primary/85 text-primary-foreground tracking-wider py-6 duration-300 rounded-full">
        ORDER
      </Button>
    </div>
  )
    ;
}
