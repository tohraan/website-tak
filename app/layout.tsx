import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { CartFlyProvider } from "@/lib/cart-fly-context";
import { PreloaderProvider } from "@/lib/preloader-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

// Required for per-page Open Graph images (e.g. product photos in WhatsApp
// link previews) to resolve to absolute URLs. Falls back to localhost for
// local dev — set NEXT_PUBLIC_SITE_URL to the real domain before deploying,
// otherwise those previews will point at localhost.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-on-surface"
        suppressHydrationWarning
      >
        <PreloaderProvider>
          <CartProvider>
            <CartFlyProvider>
              <Preloader />
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </CartFlyProvider>
          </CartProvider>
        </PreloaderProvider>
      </body>
    </html>
  );
}
