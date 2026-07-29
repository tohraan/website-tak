"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { PHYSICAL_SPEC, VARIANTS, type VariantId } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

const ACCORDION_SECTIONS = [
  {
    icon: "settings_input_component",
    title: "Sourcing & Materials",
    body: "The frame is an IKEA Sannahed shadow-box. The die-cast model is sourced individually from a local shop in Dubai once your order is placed — we don't hold bulk inventory, so it's built to order, not pulled off a shelf.",
  },
  {
    icon: "design_services",
    title: "Customization Options",
    body: "You can change the plaque's background, text, and placement for an extra 50 AED. Everything is designed one order at a time in Canva — just walk us through what you want on WhatsApp.",
  },
  {
    icon: "local_shipping",
    title: "Shipping & Collection",
    body: "We quote you the exact courier cost with no markup — delivery across the UAE typically runs around 20 AED. Prefer to skip it? Self-collection from our Dubai base is available at no extra cost.",
  },
];

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState<VariantId>("standard");
  const [activeImage, setActiveImage] = useState(0);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const variant = VARIANTS.find((v) => v.id === variantId)!;

  function handleAddToCart() {
    addItem(product.slug, variantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <main className="pt-24 pb-16 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <Link href="/catalog" className="font-headline text-sm text-outline uppercase hover:text-primary">
            Products
          </Link>
          <span className="material-symbols-outlined text-xs text-outline">chevron_right</span>
          <span className="font-headline text-sm text-primary uppercase">{product.name}</span>
        </div>
        <h1 className="font-headline text-5xl md:text-6xl uppercase italic tracking-tighter">
          {product.name}
        </h1>
        <p className="font-body text-lg text-secondary max-w-2xl mt-4">
          {product.blurb}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Image + summary */}
        <div className="space-y-gutter">
          <div className="relative aspect-[4/3] bg-surface-container overflow-hidden group border border-outline-variant/30 flex items-center justify-center">
            <Image
              key={product.images[activeImage]}
              src={product.images[activeImage]}
              alt={`${product.name} die-cast model in a wooden shadow-box frame`}
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 aviation-glass border border-white/40 px-4 py-2 flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                precision_manufacturing
              </span>
              <span className="font-data-mono uppercase tracking-tighter text-on-surface text-sm">
                {product.airline} · {product.aircraft}
              </span>
            </div>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 border overflow-hidden ${
                    i === activeImage ? "border-primary" : "border-outline-variant/40"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="p-8 border-l-4 border-primary bg-surface-container-low">
            <h4 className="font-headline text-sm uppercase mb-2 text-primary">
              About This Piece
            </h4>
            <p className="font-body text-base">{product.blurb}</p>
          </div>
        </div>

        {/* Right: specs + variant/add-to-cart */}
        <div className="space-y-4">
          <h3 className="font-headline text-2xl uppercase tracking-tight mb-6 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">architecture</span>
            Physical Spec
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {PHYSICAL_SPEC.map((spec) => (
              <div
                key={spec.label}
                className="p-6 border border-outline-variant/30 bg-surface-container-lowest flex justify-between items-center gap-4"
              >
                <span className="font-headline text-sm text-outline uppercase">{spec.label}</span>
                <span className="font-data-mono text-right text-on-surface">{spec.value}</span>
              </div>
            ))}
          </div>

          {/* Repurposed from the source's fabricated "Stress Analysis
              Telemetry" panel — this exact visual slot (bordered, glowing)
              now holds the one thing the source screen was missing
              entirely: a real way to buy the piece. */}
          <div className="mt-8 p-8 border border-outline-variant/30 bg-surface-container-lowest yellow-glow">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary">sell</span>
              <span className="font-headline text-sm uppercase tracking-widest font-bold">
                Choose Your Build
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  className={`text-left p-4 border transition-colors ${
                    variantId === v.id
                      ? "border-primary bg-primary-container/10"
                      : "border-outline-variant/40 hover:border-outline"
                  }`}
                >
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-headline uppercase text-sm">{v.label}</span>
                    <span className="font-data-mono text-primary">{v.priceAED} AED</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">{v.description}</p>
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
          </div>
        </div>
      </div>

      {/* Accordions */}
      <div className="mt-12 space-y-1">
        {ACCORDION_SECTIONS.map((section, i) => {
          const isOpen = openSection === i;
          return (
            <div
              key={section.title}
              className="border border-outline-variant/30 bg-surface-container-lowest overflow-hidden"
            >
              <button
                onClick={() => setOpenSection(isOpen ? null : i)}
                className="w-full px-8 py-6 flex justify-between items-center hover:bg-surface-container transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                    {section.icon}
                  </span>
                  <h3 className="font-headline text-xl uppercase tracking-tight">
                    {section.title}
                  </h3>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="material-symbols-outlined text-outline"
                >
                  expand_more
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 pb-8 text-secondary font-body max-w-2xl">
                      {section.body}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </main>
  );
}
