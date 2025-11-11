import React from "react";
import { ShopHeader } from "@/components/shop-header";
import { ProductGrid } from "@/components/product-grid";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-background">
      <ShopHeader />
      <main className="container mx-auto px-4 py-8">
        {/*<ProductGrid />*/}
      </main>
    </div>
  );
}
