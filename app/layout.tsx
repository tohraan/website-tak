import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { CartFlyProvider } from "@/lib/cart-fly-context";
import { PreloaderProvider } from "@/lib/preloader-context";
import { SITE, SITE_URL } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

// `metadataBase` is what makes every relative Open Graph path — the share card
// below, and each product photo in a WhatsApp link preview — resolve to an
// absolute URL. It comes from SITE_URL, which falls back to localhost in dev.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Child routes set only their own name; the template appends the brand, so
  // the suffix is never repeated by hand.
  title: {
    default: `${SITE.name} | Hand-Assembled Aviation Shadow-Box Frames`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Hand-assembled aviation shadow-box frames, built to order in Dubai around the aircraft you actually flew — die-cast models mounted on a custom plaque in a solid wooden frame.",
  applicationName: SITE.name,
  keywords: [
    "aviation shadow box",
    "aircraft model frame",
    "die-cast aircraft display",
    "aviation gift Dubai",
    "pilot gift",
    "cabin crew gift",
    "airline retirement gift",
    "Emirates A380 model",
    "custom aircraft plaque",
    "The Aviator's Keep",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_AE",
    url: SITE_URL,
    title: `${SITE.name} | Hand-Assembled Aviation Shadow-Box Frames`,
    description:
      "Die-cast aircraft mounted on a custom plaque in a solid wooden shadow-box frame. Hand-built to order in Dubai, ordered over WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Hand-Assembled Aviation Shadow-Box Frames`,
    description:
      "Die-cast aircraft mounted on a custom plaque in a solid wooden shadow-box frame. Hand-built to order in Dubai.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "shopping",
  formatDetection: { telephone: false, address: false, email: false },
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
