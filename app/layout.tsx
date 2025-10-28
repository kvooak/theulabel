import { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'The U Label',
  description: '',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
