import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopWave — Modern E-Commerce",
  description: "Discover the latest products at ShopWave. Premium items, fast delivery, unbeatable prices.",
  keywords: ["e-commerce", "shop", "products", "ShopWave"],
  openGraph: {
    title: "ShopWave — Modern E-Commerce",
    description: "Discover the latest products at ShopWave.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
