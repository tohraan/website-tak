import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { PreloaderProvider } from "@/lib/preloader-context";
import { LenisProvider } from "@/lib/motion/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "The Aviator's Keep | Hand-Assembled Aviation Shadow-Box Frames",
  description:
    "Hand-assembled shadow frames, built around the aircraft you actually flew — or the one you can't stop thinking about. Dubai-based, hand-built to order.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-surface">
        <LenisProvider>
          <PreloaderProvider>
            <CartProvider>
              <Preloader />
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </CartProvider>
          </PreloaderProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
