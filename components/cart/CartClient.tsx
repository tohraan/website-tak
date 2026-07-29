"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { getProduct, VARIANTS } from "@/data/products";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { MaskReveal } from "@/lib/motion/MaskReveal";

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
    <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-12 pt-32">
      <header className="mb-16">
        <MaskReveal>
          <h1 className="font-headline font-black text-display-xl uppercase text-on-surface leading-none">
            Your Flight Bag
          </h1>
        </MaskReveal>
        <Reveal delay={0.2}>
          <p className="text-on-surface-variant font-body text-lg mt-4">
            Clearance for departure: review your manifest below.
          </p>
        </Reveal>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-grow space-y-10">
          {/* Cart Items */}
          <div>
            {!isReady ? null : lines.length === 0 ? (
              <div className="text-center py-24 border-y border-outline-variant">
                <p className="font-body text-xl text-on-surface-variant mb-8">
                  Your flight bag is empty.
                </p>
                <Link
                  href="/catalog"
                  className="yellow-gradient text-on-primary-fixed font-headline uppercase tracking-widest px-8 py-4 font-bold inline-block hover:brightness-110 transition-all active:scale-95"
                >
                  Browse The Fleet
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-outline-variant border-y border-outline-variant">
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
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center py-8">
                          <Link
                            href={`/product/${product.slug}`}
                            className="w-28 h-28 flex-shrink-0 bg-surface-container relative overflow-hidden"
                          >
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </Link>
                          <div className="flex-grow">
                            <span className="font-headline text-xs text-primary mb-1 block uppercase tracking-widest">
                              {variant.label}
                            </span>
                            <Link href={`/product/${product.slug}`}>
                              <h3 className="font-headline text-2xl uppercase text-on-surface hover:text-primary transition-colors">
                                {product.name}
                              </h3>
                            </Link>
                            <p className="text-on-surface-variant text-sm">
                              {variant.description}
                            </p>
                            <div className="flex items-center gap-3 mt-4">
                              <button
                                onClick={() =>
                                  setQuantity(line.slug, line.variantId, line.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-7 h-7 border border-outline-variant flex items-center justify-center hover:border-primary transition-colors"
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
                                className="w-7 h-7 border border-outline-variant flex items-center justify-center hover:border-primary transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-data-mono text-lg text-on-surface">
                              {variant.priceAED * line.quantity} AED
                            </p>
                            <button
                              onClick={() => removeItem(line.slug, line.variantId)}
                              className="text-error font-headline text-xs uppercase mt-2 hover:underline"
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

          {/* Corporate teaser — the full B2B story now lives at /corporate;
              this is just a pointer, not a duplicate of it. */}
          <Reveal>
            <Link
              href="/corporate"
              className="group flex items-center justify-between gap-6 bg-on-background text-white p-8 md:p-10 hover:bg-black transition-colors"
            >
              <div>
                <span className="font-headline text-xs text-primary-container tracking-widest block mb-2 uppercase">
                  B2B &amp; Corporate
                </span>
                <h2 className="font-headline text-2xl md:text-3xl uppercase">
                  Ordering for a team or organization?
                </h2>
              </div>
              <span className="material-symbols-outlined text-2xl shrink-0 group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Order Summary */}
        <aside className="w-full lg:w-96">
          <div className="bg-surface-container-low p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-headline text-2xl uppercase text-on-surface mb-6 border-b border-outline-variant pb-4">
              Order Summary
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-on-surface-variant font-headline text-xs uppercase">
                  Subtotal
                </span>
                <span className="font-data-mono text-on-surface">{subtotalAED} AED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant font-headline text-xs uppercase">
                  Shipping (UAE)
                </span>
                <span className="font-data-mono text-on-surface">
                  ~{SITE.shippingUAEAED} AED, quoted on WhatsApp
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant font-headline text-xs uppercase">
                  Self-Collection
                </span>
                <span className="font-data-mono text-on-surface">Free — Dubai</span>
              </div>
            </div>
            <div className="border-t-2 border-on-surface pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-headline text-xs uppercase font-bold text-on-surface">
                  Total Manifest
                </span>
                <motion.span
                  key={subtotalAED}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  className="font-data-mono text-2xl text-primary"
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
                className={`w-full block text-center yellow-gradient text-black font-headline py-5 uppercase font-bold tracking-widest transition-all shadow-xl ${
                  lines.length === 0
                    ? "opacity-50 pointer-events-none"
                    : "hover:brightness-110 active:scale-95"
                }`}
              >
                Checkout via WhatsApp
              </a>
              <p className="text-center text-on-surface-variant font-headline text-[10px] uppercase tracking-tighter">
                Confirmed over WhatsApp — no payment is taken on this site
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
