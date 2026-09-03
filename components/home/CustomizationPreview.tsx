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

/**
 * The configurator, composed as a product scene rather than a form: the frame
 * is the largest thing on screen, the whole ground washes with the livery's
 * own colour as you pick one, and the aircraft selector is a row of colour
 * swatches instead of 29 bordered chips.
 */
export function CustomizationPreview() {
  const { addItem } = useCart();
  const { flyToCart } = useCartFly();
  const previewRef = useRef<HTMLDivElement>(null);
  // Opens on a real piece rather than an empty stage — the scene should
  // always have an object in it.
  const [productSlug, setProductSlug] = useState<string | null>(PRODUCTS[0].slug);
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
    <section className="scene bg-white min-h-[100svh] flex items-center section-rhythm">
      {/* The livery wash. Crossfades between colours as the selection changes. */}
      <AnimatePresence>
        <motion.div
          key={product?.slug ?? "none"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 ground-tint"
          style={{ "--tint": product?.accent ?? "#f5c518" } as React.CSSProperties}
        />
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        <Reveal>
          <div
            ref={previewRef}
            className="relative aspect-square w-full max-w-[620px] mx-auto flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              {product ? (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <ProductImage
                    src={product.images[0]}
                    alt={product.name}
                    sizes="(min-width: 1024px) 45vw, 90vw"
                  />
                </motion.div>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-headline text-lg text-gray-400 px-8 text-center"
                >
                  Pick a livery to see it framed
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow font-headline">Make it yours</p>
          <h2 className="font-headline font-semibold text-display-xl text-black mt-4 mb-10">
            Build your frame.
          </h2>

          {/* Step 1 — liveries as swatches, not a wall of chips. */}
          <div className="mb-10">
            <div className="flex flex-wrap gap-3">
              {PRODUCTS.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => selectProduct(p.slug)}
                  aria-pressed={p.slug === productSlug}
                  aria-label={p.name}
                  title={p.name}
                  className={`w-9 h-9 rounded-full transition-transform duration-300 ease-apple hover:scale-110 ${
                    p.slug === productSlug
                      ? "outline outline-[1.5px] outline-offset-[3px] outline-black scale-110"
                      : ""
                  }`}
                  style={{
                    backgroundColor: p.accent,
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.14)",
                  }}
                />
              ))}
            </div>
            <p className="font-headline text-lg text-black mt-5 min-h-[25px]">
              {product ? product.name : "Nine liveries, 29 designs"}
            </p>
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
                <div className="mb-8 border-t border-gray-200">
                  {VARIANTS.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVariantId(v.id)}
                      aria-pressed={v.id === variantId}
                      className="w-full flex items-center gap-4 py-4 border-b border-gray-200 text-left group"
                    >
                      <span
                        className={`w-[18px] h-[18px] rounded-full shrink-0 transition-colors duration-300 ease-apple ${
                          v.id === variantId
                            ? "bg-black"
                            : "bg-transparent border border-gray-400 group-hover:border-black"
                        }`}
                      />
                      <span className="font-headline text-black flex-1">{v.label}</span>
                      <span className="font-data-mono text-gray-600">{v.priceAED} AED</span>
                    </button>
                  ))}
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
                      className="overflow-hidden mb-8"
                    >
                      <label className="eyebrow font-headline block mb-3">
                        What should the plaque say?
                      </label>
                      <textarea
                        value={plaqueText}
                        onChange={(e) => setPlaqueText(e.target.value)}
                        placeholder="e.g. names, a date, a route — whatever you want on it"
                        rows={2}
                        className="field w-full resize-none"
                      />
                      <a
                        href={waLink(WA_MESSAGES.deepCustomization(product.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-3 font-headline text-sm text-gray-600 underline underline-offset-2 hover:text-black transition-colors"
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
                        className="btn btn-primary w-full sm:w-auto"
                      >
                        {justAdded ? "Added ✓" : `Add to cart — ${variant.priceAED} AED`}
                      </button>
                      {variant.id === "customized" && (
                        <a
                          href={waLink(WA_MESSAGES.customPlaque(product.name, plaqueText || "(to be discussed)"))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary w-full sm:w-auto"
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
