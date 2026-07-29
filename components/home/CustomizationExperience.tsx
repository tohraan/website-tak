"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { VARIANTS } from "@/data/products";
import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

const PREVIEWS: Record<string, { image: string; caption: string }> = {
  standard: {
    image: "/images/etihad/etihad-a380-1.jpeg",
    caption: "Fixed plaque design — the standard, ready as shown.",
  },
  customized: {
    image: "/images/etihad/etihad-a380-4.jpeg",
    caption: "Background, text, and placement — redesigned around you.",
  },
};

export function CustomizationExperience() {
  const [variantId, setVariantId] = useState<"standard" | "customized">("standard");
  const preview = PREVIEWS[variantId];

  return (
    <section className="bg-surface-container-low py-24 md:py-[var(--spacing-section)] px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Reveal className="relative aspect-[4/5] overflow-hidden order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={variantId}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image src={preview.image} alt={preview.caption} fill className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary mb-4 block">
              Make It Yours
            </span>
            <h2 className="font-headline font-black text-display-lg uppercase text-on-surface leading-[1.02] mb-8">
              Two ways to <br />own one.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-3 mb-8">
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                onClick={() => setVariantId(v.id)}
                className={`w-full text-left p-6 border transition-colors ${
                  variantId === v.id
                    ? "border-on-surface bg-white"
                    : "border-outline-variant/50 hover:border-outline"
                }`}
              >
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-headline uppercase text-lg">{v.label}</span>
                  <span className="font-data-mono text-primary text-lg">{v.priceAED} AED</span>
                </div>
                <p className="text-on-surface-variant text-sm">{v.description}</p>
              </button>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block yellow-gradient text-on-primary-fixed font-headline text-sm uppercase tracking-widest px-8 py-4 font-bold hover:brightness-110 transition-all active:scale-95"
            >
              Start On WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
