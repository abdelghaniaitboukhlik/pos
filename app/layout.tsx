"use client";
import { CartProvider } from "@/components/CartContext";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>  
          {children}
        </CartProvider>
      </body>
    </html>
  );
}