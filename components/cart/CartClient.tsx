"use client";

import Image from "next/image";
import Link from "next/link";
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
      <header className="mb-12">
        <h1 className="font-headline text-5xl md:text-6xl text-primary uppercase tracking-tighter">
          Your Flight Bag
        </h1>
        <p className="text-on-surface-variant font-body">
          Clearance for departure: review your manifest below.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-gutter">
        <div className="flex-grow space-y-gutter">
          {/* Cart Items */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-8">
            {!isReady ? null : lines.length === 0 ? (
              <div className="text-center py-16">
                <p className="font-body text-on-surface-variant mb-6">
                  Your flight bag is empty.
                </p>
                <Link
                  href="/catalog"
                  className="yellow-gradient text-on-primary-fixed font-headline uppercase tracking-widest px-6 py-3 font-bold inline-block"
                >
                  Browse The Fleet
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                {lines.map((line, i) => {
                  const product = getProduct(line.slug);
                  const variant = VARIANTS.find((v) => v.id === line.variantId);
                  if (!product || !variant) return null;
                  return (
                    <div key={`${line.slug}-${line.variantId}`}>
                      {i > 0 && <hr className="border-outline-variant mb-8" />}
                      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                        <Link
                          href={`/product/${product.slug}`}
                          className="w-32 h-32 flex-shrink-0 border border-outline-variant bg-surface relative overflow-hidden"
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
                          <div className="flex items-center gap-3 mt-3">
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
                            Remove Item
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Corporate Fleet Solutions — real B2B2C context (context_document.md
              Section 1). Source screen fabricated a testimonial quoting the
              fictional watch product; removed rather than replaced, since
              CONTENT.md is explicit: do not fabricate testimonials. */}
          <Reveal>
            <section
              id="corporate"
              className="bg-on-background text-surface p-8 md:p-12 border-l-4 border-primary relative overflow-hidden scroll-mt-24"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary opacity-10 rounded-full blur-3xl" />
              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="font-headline text-xs text-primary-container tracking-widest block mb-2 uppercase">
                    B2B &amp; Corporate
                  </span>
                  <h2 className="font-headline text-3xl md:text-4xl uppercase text-white mb-4">
                    Corporate &amp; Bulk Orders
                  </h2>
                  <p className="text-surface-variant font-body text-lg mb-8 max-w-md">
                    For teams, events, retirement gifts, or corporate
                    recognition programs — message us directly on WhatsApp to
                    talk specifics.
                  </p>
                  <a
                    href={waLink(WA_MESSAGES.corporate)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-primary-container text-on-primary-container font-headline text-sm px-8 py-4 uppercase font-bold hover:bg-primary hover:text-white transition-all active:scale-95 yellow-glow"
                  >
                    Talk To Us About Corporate Orders
                  </a>
                </div>
                <div className="hidden md:block">
                  <div className="border border-outline-variant/30 p-8 aviation-glass bg-opacity-10">
                    <div className="flex items-center gap-4 mb-4">
                      <span
                        className="material-symbols-outlined text-primary-container"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        flight_takeoff
                      </span>
                      <span className="font-headline text-xs text-surface uppercase tracking-widest">
                        Every Piece Customizable
                      </span>
                    </div>
                    <p className="text-surface-variant font-body text-sm">
                      Recognition gifts, retirement commissions, event
                      favors — every corporate order gets the same hand-built
                      standard as an individual piece, just at volume.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        </div>

        {/* Order Summary */}
        <aside className="w-full lg:w-96">
          <div className="bg-surface-container-low border border-outline-variant p-6 md:p-8 lg:sticky lg:top-28">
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
                <span className="font-data-mono text-2xl text-primary">{subtotalAED} AED</span>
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
