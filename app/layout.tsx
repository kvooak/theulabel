import { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'The U Label',
  description: '',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/abo7eot.css" />
      </head>
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
