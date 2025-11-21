"use client";

import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { type CartItem, useCart } from "@/lib/card-context.tsx";
import Image from "next/image";
import useItemCount from "@/components/hooks/use-item-count.tsx";
import Link from "next/link";
import { cn } from "@/lib/utils.ts";

interface CartNotificationProps {
  item: CartItem | null;
  isVisible: boolean;
  onClose: () => void;
}

export function CartNotification({ item, isVisible, onClose }: CartNotificationProps) {
  const [_autoClose, setAutoClose] = useState(false);
  const { items } = useCart();
  const itemCount = useItemCount(items);

  useEffect(() => {
    if (isVisible) {
      setAutoClose(false);
      const timer = setTimeout(() => {
        setAutoClose(true);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isVisible || !item) return null;

  return (
    <>
      {isVisible && (
        <div className="fixed inset-0 bg-foreground/0 z-40" onClick={onClose} />
      )}

      <div
        className={`fixed top-12 self-center md:self-auto md:top-30 md:right-6 lg:top-32 lg:right-16 w-90 bg-background border-2 border-foreground/68 shadow-none z-50 transition-all duration-300 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span className="text-xs">ITEM ADDED TO YOUR BAG</span>
          </div>
          <Button variant={"link"} className="hover:cursor-pointer absolute top-2 right-2" onClick={onClose}>
            <X width={16} height={16} />
          </Button>
        </div>

        {/* Product Details */}
        <div className="pt-2 pb-6 px-8 space-y-4">
          <div className="flex gap-4">
            <div className="w-20 h-32 flex-shrink-0 overflow-hidden">
              <Image width={400} height={600} src={item.image || "/placeholder.svg"} alt={item.name}
                     className="w-full h-full object-cover" />
            </div>

            <div className="text-xs flex-1 space-y-1">
              <h3 className="font-semibold tracking-wide">{item.name}</h3>
              <p className="tracking-wide">Size: {item.size}</p>
              <p className="tracking-wide">Color: {item.color}</p>
              <p className="tracking-wide font-semibold">Available</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-2">
            <Link
              className={cn(
                buttonVariants({ variant: 'default'}),
                "w-full border border-foreground hover:border-foreground/95 hover:text-muted-foreground/95 uppercase transition-none font-good-sans font-thin text-[10px] bg-background cursor-pointer hover:bg-background/85 text-foreground tracking-wide py-6 rounded-full"
              )}
              href="/cart"
            >
              VIEW MY BAG ({itemCount})
            </Link>
            <Button
              className="w-full uppercase transition-none font-good-sans font-thin text-[10px] bg-foreground cursor-pointer hover:bg-primary/85 text-background tracking-wide py-6 rounded-full"
            >
              CHECK OUT
            </Button>
            <Button variant={"link"}
                    className="hover:cursor-pointer hover:text-muted-foreground w-full text-center text-[10px] tracking-wider underline"
                    onClick={onClose}>
              Continue shopping
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
