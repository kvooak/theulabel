import React, { ReactNode } from "react";
import "./globals.css";
import { ShopHeader } from "@/components/shop-header.tsx";
import { CartProvider } from "@/lib/card-context.tsx";
import { cn } from "@/lib/utils.ts";

export const metadata = {
  title: "The U Label",
  description: "THE U LABEL™ UNIQUE AS YOU ARE - Online based | Worldwide shipping",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
    <head>
      <title>THE U LABEL SHOP</title>
    </head>
    <body
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
      className={cn(
        "font-good-sans subpixel-antialiased overflow-y-scroll bg-background text-foreground",
        "min-h-screen bg-background",
      )}
    >
    <style>
      {`
          ::-webkit-scrollbar {
            display: none;
          }
        `}
    </style>
    <CartProvider>
      <ShopHeader />
      {children}
    </CartProvider>
    </body>
    </html>
  );
}
