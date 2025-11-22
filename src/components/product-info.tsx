"use client";

import useMobile from "@/components/hooks/use-mobile.tsx";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils.ts";

export default function ProductInfo() {

  const [isMobile] = useMobile();
  const [lastY, setLastY] = useState(0);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastY;
      const scrollingUp = currentY < lastY;

      // Stage 2 threshold (main nav)
      if (!isMobile) {
        if (scrollingDown && currentY > 112) setIsFixed(true);
        if (scrollingUp && currentY < 112) setIsFixed(false);
      }

      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY, isMobile]);

  return (
    <div className={cn(
      "hidden lg:flex flex-col w-full h-full gap-12",
      isFixed ? "md:fixed md:top-26 px-12" : "",
    )}>
      {/* Description Section */}
      <div className="font-good-sans flex flex-col gap-4">
        <h3 className="text-[10px] text-foreground uppercase">
          Care
        </h3>
        <p className="text-xs leading-relaxed text-foreground">
          Hand wash only.
        </p>
      </div>
    </div>
  );
}
