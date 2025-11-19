"use client";

import { useEffect, useState } from "react";
import { type CartItem } from "@/lib/card-context.tsx";

const useItemCount = (items: CartItem[]) => {
  const [itemCount, setItemCount] = useState<number>(0);

  useEffect(() => {
    let count = 0;
    items.forEach((item) => count += item.quantity);
    setItemCount(count);
  }, [items]);

  return itemCount;
};

export default useItemCount;
