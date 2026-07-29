"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { PHYSICAL_SPEC, VARIANTS, type VariantId } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ProductGalleryBuilder({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState<VariantId>("standard");
  const [activeImage, setActiveImage] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const variant = VARIANTS.find((v) => v.id === variantId)!;

  function handleAddToCart() {
    addItem(product.slug, variantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <section className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-32">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-square bg-surface-container overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.images[activeImage]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.name} die-cast model in a wooden shadow-box frame`}
                  fill
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-20 overflow-hidden transition-opacity ${
                    i === activeImage ? "opacity-100 ring-1 ring-on-surface" : "opacity-50 hover:opacity-80"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Spec + Builder */}
        <div>
          <Reveal>
            <p className="font-body text-xl text-on-surface-variant mb-10 max-w-md">
              {product.blurb}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="grid grid-cols-2 gap-x-6 gap-y-6 mb-12 pb-12 border-b border-outline-variant">
            {PHYSICAL_SPEC.map((spec) => (
              <div key={spec.label}>
                <span className="font-headline text-eyebrow uppercase tracking-widest text-on-surface-variant block mb-1">
                  {spec.label}
                </span>
                <span className="font-body text-on-surface">{spec.value}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary mb-4 block">
              Choose Your Build
            </span>
            <div className="space-y-3 mb-6">
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  className={`w-full text-left p-5 border transition-colors ${
                    variantId === v.id
                      ? "border-on-surface bg-surface-container-low"
                      : "border-outline-variant/50 hover:border-outline"
                  }`}
                >
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-headline uppercase text-base">{v.label}</span>
                    <span className="font-data-mono text-primary">{v.priceAED} AED</span>
                  </div>
                  <p className="text-sm text-on-surface-variant">{v.description}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 yellow-gradient text-on-primary-fixed font-headline uppercase tracking-widest py-4 font-bold hover:brightness-110 transition-all active:scale-95"
              >
                {justAdded ? "Added ✓" : `Add to Flight Bag — ${variant.priceAED} AED`}
              </button>
              <a
                href={waLink(WA_MESSAGES.product(product.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center border-2 border-on-surface font-headline uppercase tracking-widest py-4 hover:bg-on-surface hover:text-white transition-all active:scale-95"
              >
                Customize on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
