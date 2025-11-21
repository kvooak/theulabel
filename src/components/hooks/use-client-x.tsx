"use client";

import { type RefObject, useEffect, useRef } from "react";

export const useClientX = (): RefObject<number> => {
  const clientXRef = useRef(0);

  useEffect(() => {
    const handleStart = (e: TouchEvent) => {
      clientXRef.current = Math.round(e.touches[0].clientX);
    };

    const handleMove = (e: TouchEvent) => {
      clientXRef.current = Math.round(e.touches[0].clientX);
    };

    window.addEventListener("touchstart", handleStart, { passive: true });
    window.addEventListener("touchmove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleStart);
      window.removeEventListener("touchmove", handleMove);
    };
  }, []);

  return clientXRef;
};
