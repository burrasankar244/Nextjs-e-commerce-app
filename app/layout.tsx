import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import "./globals.css";
import { Playfair_Display, DM_Sans } from "next/font/google";

export const metadata: Metadata = {
  title: "MyStore — Modern E-Commerce",
  description: "description here",
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en"  className={`${playfair.variable} ${dmSans.variable}`}>
      <body className={dmSans.className}>
      <CartProvider> 
        <Header />     
        
        <div className="max-w-7xl mx-auto">{children}</div>
        <Footer />

      </CartProvider>      
      </body>
    </html>
  );
}