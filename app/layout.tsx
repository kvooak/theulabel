import React, { ReactNode } from 'react';
import './globals.css';
import { ShopHeader } from "@/components/shop-header.tsx";

export const metadata = {
  title: 'The U Label',
  description: 'THE U LABEL™ UNIQUE AS YOU ARE - Online based | Worldwide shipping',
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/abo7eot.css" />
        <title>THE U LABEL SHOP</title>
      </head>
      <body className="bg-background text-foreground">
        <div className="min-h-screen bg-background">
          <ShopHeader />
          {children}
        </div>
      </body>
    </html>
);
}
