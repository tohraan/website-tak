"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, VARIANTS, type VariantId } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { useCart } from "@/lib/cart-context";
import { useCartFly } from "@/lib/cart-fly-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

const stepVariants = {
  hidden: { opacity: 0, y: 12, height: 0 },
  show: { opacity: 1, y: 0, height: "auto" },
};

export function CustomizationPreview() {
  const { addItem } = useCart();
  const { flyToCart } = useCartFly();
  const previewRef = useRef<HTMLDivElement>(null);
  const [productSlug, setProductSlug] = useState<string | null>(null);
  const [variantId, setVariantId] = useState<VariantId | null>(null);
  const [plaqueText, setPlaqueText] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const product = productSlug ? PRODUCTS.find((p) => p.slug === productSlug)! : null;
  const variant = variantId ? VARIANTS.find((v) => v.id === variantId)! : null;

  function selectProduct(slug: string) {
    setProductSlug(slug);
    setVariantId(null);
    setPlaqueText("");
  }

  function handleAddToCart() {
    if (!product || !variant) return;
    addItem(product.slug, variant.id, 1);
    if (previewRef.current) {
      flyToCart(product.images[0], previewRef.current);
    }
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <div ref={previewRef} className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              {product ? (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  <ProductImage src={product.images[0]} alt={product.name} sizes="(min-width: 1024px) 40vw, 90vw" />
                </motion.div>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-headline text-sm text-gray-400 px-8 text-center"
                >
                  Pick an aircraft to preview your frame
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="font-headline text-eyebrow uppercase tracking-widest text-gray-600 block mb-3">
            Make it yours
          </span>
          <h2 className="font-headline font-semibold text-display-lg text-black mb-8">
            Build your frame
          </h2>

          {/* Step 1 */}
          <div className="mb-6">
            <span className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
              1. Choose aircraft
            </span>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
              {PRODUCTS.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => selectProduct(p.slug)}
                  aria-pressed={p.slug === productSlug}
                  className={`px-4 py-2 font-headline text-sm border transition-colors ${
                    p.slug === productSlug
                      ? "border-black bg-black text-white"
                      : "border-gray-300 text-black hover:border-black"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 — appears once an aircraft is picked */}
          <AnimatePresence>
            {product && (
              <motion.div
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={stepVariants}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mb-6">
                  <span className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
                    2. Personalization
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {VARIANTS.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setVariantId(v.id)}
                        aria-pressed={v.id === variantId}
                        className={`text-left p-4 border transition-colors ${
                          v.id === variantId
                            ? "border-black bg-gray-50"
                            : "border-gray-300 hover:border-black"
                        }`}
                      >
                        <div className="flex justify-between items-baseline">
                          <span className="font-headline text-sm">{v.label}</span>
                          <span className="font-data-mono text-sm">{v.priceAED} AED</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2b — plaque text, only for the customized path */}
                <AnimatePresence>
                  {variantId === "customized" && (
                    <motion.div
                      initial="hidden"
                      animate="show"
                      exit="hidden"
                      variants={stepVariants}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden mb-6"
                    >
                      <label className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
                        What should the plaque say?
                      </label>
                      <textarea
                        value={plaqueText}
                        onChange={(e) => setPlaqueText(e.target.value)}
                        placeholder="e.g. names, a date, a route — whatever you want on it"
                        rows={2}
                        className="w-full border border-gray-300 p-3 text-sm font-body focus:outline-none focus:border-black resize-none"
                      />
                      <a
                        href={waLink(WA_MESSAGES.deepCustomization(product.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 font-headline text-xs text-gray-600 underline underline-offset-2 hover:text-black transition-colors"
                      >
                        Need more than text? Talk to us about a fully custom layout →
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Step 3 — appears once personalization is picked */}
                <AnimatePresence>
                  {variant && (
                    <motion.div
                      initial="hidden"
                      animate="show"
                      exit="hidden"
                      variants={stepVariants}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden flex flex-col sm:flex-row gap-3"
                    >
                      <button
                        onClick={handleAddToCart}
                        className="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-primary-deep transition-colors"
                      >
                        {justAdded ? "Added ✓" : `3. Add to Cart — ${variant.priceAED} AED`}
                      </button>
                      {variant.id === "customized" && (
                        <a
                          href={waLink(WA_MESSAGES.customPlaque(product.name, plaqueText || "(to be discussed)"))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full sm:w-auto border border-black text-black px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-black hover:text-white transition-colors"
                        >
                          <Icon name="chat" size={16} />
                          Confirm on WhatsApp
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
