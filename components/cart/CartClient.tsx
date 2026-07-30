"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { getProduct, VARIANTS, PRODUCTS } from "@/data/products";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

const TRUST_POINTS = [
  { icon: "tool" as const, text: "Hand-assembled in Dubai" },
  { icon: "chat" as const, text: "Confirmed on WhatsApp — no payment taken here" },
  { icon: "shield" as const, text: "Photos sent for approval before it ships" },
];

export function CartClient() {
  const { lines, removeItem, setQuantity, subtotalAED, isReady } = useCart();

  // See ProductDetailClient for why this is read in an effect rather than
  // directly in the render body.
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);

  const checkoutMessage = () => {
    const lineTexts = lines.map((line) => {
      const product = getProduct(line.slug);
      const variant = VARIANTS.find((v) => v.id === line.variantId);
      if (!product || !variant) return "";
      return `• ${product.name} (${variant.label}) x${line.quantity} — ${
        variant.priceAED * line.quantity
      } AED`;
    });
    // One link per product page — WhatsApp typically only renders a link
    // preview image for the first URL in a message, but every link is still
    // tappable, so the rest still get the recipient to a photo in one tap.
    const urls = lines
      .map((line) => getProduct(line.slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => `${origin}/product/${p.slug}`);
    return WA_MESSAGES.cart(lineTexts, subtotalAED, urls);
  };

  const cartSlugs = new Set(lines.map((l) => l.slug));
  const crossSell = PRODUCTS.filter((p) => !cartSlugs.has(p.slug)).slice(0, 3);

  return (
    <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-12 pt-28">
      <Reveal>
        <h1 className="font-headline font-semibold text-display-lg text-black">Your Cart</h1>
      </Reveal>

      <div className="flex flex-col lg:flex-row gap-12 mt-10">
        <div className="flex-grow">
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
                          className="w-32 h-32 flex-shrink-0 bg-gray-50 relative overflow-hidden border border-gray-200 shadow-sm"
                        >
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="128px"
                            className="object-contain p-3"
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
                              className="w-10 h-10 border border-gray-400 flex items-center justify-center text-lg hover:border-black hover:bg-black hover:text-white transition-colors"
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
                              className="w-10 h-10 border border-gray-400 flex items-center justify-center text-lg hover:border-black hover:bg-black hover:text-white transition-colors"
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
                            aria-label={`Remove ${product.name} from cart`}
                            className="flex items-center gap-1.5 text-gray-600 font-headline text-xs mt-3 ml-auto hover:text-black transition-colors group"
                          >
                            <Icon
                              name="trash"
                              size={14}
                              className="group-hover:text-black transition-colors"
                            />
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

          {isReady && lines.length > 0 && crossSell.length > 0 && (
            <Reveal className="mt-10">
              <h2 className="font-headline text-sm uppercase tracking-widest text-gray-600 mb-4">
                Complete your set
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {crossSell.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/product/${p.slug}`}
                    className="group block border border-gray-200 p-3 hover:border-black transition-colors"
                  >
                    <div className="relative aspect-square bg-gray-50 mb-2">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="150px"
                        className="object-contain p-2 group-hover:opacity-80 transition-opacity"
                      />
                    </div>
                    <p className="font-headline text-sm text-black">{p.name}</p>
                    <p className="font-data-mono text-xs text-gray-600">From 250 AED</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {/* Order Summary */}
        <aside className="w-full lg:w-96">
          <div className="bg-gray-50 p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-headline text-lg text-black mb-6 border-b border-gray-200 pb-4">
              Order Summary
            </h2>

            {lines.length > 0 && (
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                {lines.map((line) => {
                  const product = getProduct(line.slug);
                  const variant = VARIANTS.find((v) => v.id === line.variantId);
                  if (!product || !variant) return null;
                  return (
                    <div key={`${line.slug}-${line.variantId}`} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 flex-shrink-0 bg-white border border-gray-200">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="font-headline text-xs text-black truncate">
                          {product.name}
                          {line.quantity > 1 ? ` ×${line.quantity}` : ""}
                        </p>
                        <p className="text-xs text-gray-600">{variant.label}</p>
                      </div>
                      <span className="font-data-mono text-xs text-black shrink-0">
                        {variant.priceAED * line.quantity} AED
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-600 font-body text-sm">Subtotal</span>
                <span className="font-data-mono text-black">{subtotalAED} AED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-body text-sm">Shipping (UAE)</span>
                <span className="font-data-mono text-black text-sm">
                  Quoted on WhatsApp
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
            <div className="space-y-5">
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

              <ul className="space-y-2.5">
                {TRUST_POINTS.map((point) => (
                  <li key={point.text} className="flex items-center gap-2.5 text-sm text-black font-body">
                    <Icon name={point.icon} size={16} className="text-primary-deep shrink-0" />
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <Reveal className="mt-16">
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
          <Icon
            name="arrow_forward"
            size={28}
            className="shrink-0 group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </Reveal>
    </main>
  );
}
