"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { getProduct, VARIANTS } from "@/data/products";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function CartClient() {
  const { lines, removeItem, setQuantity, subtotalAED, isReady } = useCart();

  const checkoutMessage = () => {
    const lineTexts = lines.map((line) => {
      const product = getProduct(line.slug);
      const variant = VARIANTS.find((v) => v.id === line.variantId);
      if (!product || !variant) return "";
      return `• ${product.name} (${variant.label}) x${line.quantity} — ${
        variant.priceAED * line.quantity
      } AED`;
    });
    return WA_MESSAGES.cart(lineTexts, subtotalAED);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-12 pt-28">
      <Reveal>
        <h1 className="font-headline font-semibold text-display-lg text-black">Your Cart</h1>
      </Reveal>

      <div className="flex flex-col lg:flex-row gap-12 mt-10">
        <div className="flex-grow space-y-10">
          <div>
            {!isReady ? null : lines.length === 0 ? (
              <div className="text-center py-24 border-y border-gray-200">
                <p className="font-body text-lg text-gray-600 mb-8">Your cart is empty.</p>
                <Link
                  href="/catalog"
                  className="bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide px-8 py-4 inline-block hover:bg-primary-deep transition-colors"
                >
                  Browse the Collection
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                <AnimatePresence initial={false}>
                  {lines.map((line) => {
                    const product = getProduct(line.slug);
                    const variant = VARIANTS.find((v) => v.id === line.variantId);
                    if (!product || !variant) return null;
                    return (
                      <motion.div
                        key={`${line.slug}-${line.variantId}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center py-8">
                          <Link
                            href={`/product/${product.slug}`}
                            className="w-24 h-24 flex-shrink-0 bg-gray-50 relative overflow-hidden"
                          >
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-contain p-2"
                            />
                          </Link>
                          <div className="flex-grow">
                            <span className="font-headline text-xs text-gray-600 mb-1 block">
                              {variant.label}
                            </span>
                            <Link href={`/product/${product.slug}`}>
                              <h3 className="font-headline text-lg text-black hover:text-gray-600 transition-colors">
                                {product.name}
                              </h3>
                            </Link>
                            <div className="flex items-center gap-3 mt-4">
                              <button
                                onClick={() =>
                                  setQuantity(line.slug, line.variantId, line.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-7 h-7 border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                              >
                                −
                              </button>
                              <span className="font-data-mono w-6 text-center">
                                {line.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  setQuantity(line.slug, line.variantId, line.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="w-7 h-7 border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-data-mono text-black">
                              {variant.priceAED * line.quantity} AED
                            </p>
                            <button
                              onClick={() => removeItem(line.slug, line.variantId)}
                              className="text-gray-600 font-headline text-xs mt-2 hover:text-black hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          <Reveal>
            <Link
              href="/corporate"
              className="group flex items-center justify-between gap-6 bg-black text-white p-8"
            >
              <div>
                <span className="font-headline text-xs text-primary tracking-widest block mb-2">
                  Corporate
                </span>
                <h2 className="font-headline text-xl">Ordering for a team or organization?</h2>
              </div>
              <span className="material-symbols-outlined text-2xl shrink-0 group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Order Summary */}
        <aside className="w-full lg:w-96">
          <div className="bg-gray-50 p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-headline text-lg text-black mb-6 border-b border-gray-200 pb-4">
              Order Summary
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-600 font-body text-sm">Subtotal</span>
                <span className="font-data-mono text-black">{subtotalAED} AED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-body text-sm">Shipping (UAE)</span>
                <span className="font-data-mono text-black text-sm">
                  ~{SITE.shippingUAEAED} AED, quoted on WhatsApp
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-body text-sm">Self-collection</span>
                <span className="font-data-mono text-black text-sm">Free — Dubai</span>
              </div>
            </div>
            <div className="border-t-2 border-black pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-headline text-sm font-semibold text-black">Total</span>
                <motion.span
                  key={subtotalAED}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  className="font-data-mono text-xl text-black"
                >
                  {subtotalAED} AED
                </motion.span>
              </div>
            </div>
            <div className="space-y-4">
              <a
                href={waLink(checkoutMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={lines.length === 0}
                onClick={(e) => {
                  if (lines.length === 0) e.preventDefault();
                }}
                className={`w-full block text-center bg-primary text-on-primary font-headline font-semibold py-4 tracking-wide transition-colors ${
                  lines.length === 0
                    ? "opacity-50 pointer-events-none"
                    : "hover:bg-primary-deep"
                }`}
              >
                Checkout via WhatsApp
              </a>
              <p className="text-center text-gray-600 font-body text-xs">
                Confirmed over WhatsApp — no payment is taken on this site
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
