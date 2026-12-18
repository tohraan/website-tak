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
import { Analytics } from "@/components/Analytics";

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
    default: `${SITE.name} | Framed Aircraft Models & Aviation Gifts, Dubai`,
    template: `%s | ${SITE.name}`,
  },
  description:
    `Framed die-cast aircraft models, hand-assembled to order in Dubai. Gifts for pilots, cabin crew and aviation enthusiasts from ${SITE.standardPriceAED} AED. Order on WhatsApp.`,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_AE",
    url: SITE_URL,
    title: `${SITE.name} | Framed Aircraft Models & Aviation Gifts, Dubai`,
    description:
      "Die-cast aircraft mounted on a custom plaque in a wooden shadow-box frame. Hand-built to order in Dubai, ordered over WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Framed Aircraft Models & Aviation Gifts, Dubai`,
    description:
      "Die-cast aircraft mounted on a custom plaque in a wooden shadow-box frame. Hand-built to order in Dubai.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Off until the owner adds the codes in Vercel.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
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
        <Analytics />
      </body>
    </html>
  );
}
