"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/data/products";
import { PRODUCTS, PHYSICAL_SPEC, VARIANTS, type VariantId } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { ProductImage } from "@/components/ProductImage";

const DETAILS = [
  {
    title: "Sourcing & materials",
    body: "IKEA Sannahed shadow-box frame. The die-cast model is sourced individually from a local Dubai shop once your order is placed — nothing is held as bulk inventory.",
  },
  {
    title: "Customization",
    body: "Change the plaque's background, text, and placement for +50 AED. Designed one order at a time in Canva — walk us through what you want on WhatsApp.",
  },
  {
    title: "Shipping & collection",
    body: "Courier cost passed through at no markup — around 20 AED within the UAE. Self-collection from our Dubai base is free.",
  },
];

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState<VariantId>("standard");
  const [activeImage, setActiveImage] = useState(0);
  const [openDetail, setOpenDetail] = useState<number | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const variant = VARIANTS.find((v) => v.id === variantId)!;
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  function handleAddToCart() {
    addItem(product.slug, variantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <main className="pt-24 pb-20 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
      <div className="flex items-center gap-2 text-gray-600 font-headline text-sm mb-8">
        <Link href="/catalog" className="hover:text-black transition-colors">
          Collection
        </Link>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <Reveal>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.images[activeImage]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProductImage
                  src={product.images[activeImage]}
                  alt={product.name}
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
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
                  className={`relative w-16 h-16 bg-gray-50 overflow-hidden transition-opacity ${
                    i === activeImage ? "opacity-100 ring-1 ring-black" : "opacity-50 hover:opacity-80"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={src} alt="" fill sizes="64px" className="object-contain p-1.5" />
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {/* Info */}
        <Reveal delay={0.1}>
          <span className="font-headline text-eyebrow uppercase tracking-widest text-gray-600 block mb-2">
            {product.airline}
          </span>
          <h1 className="font-headline font-semibold text-display-lg text-black mb-2">
            {product.name}
          </h1>
          <p className="font-headline text-xl text-black mb-6">{variant.priceAED} AED</p>
          <p className="font-body text-gray-600 mb-8 max-w-md">{product.blurb}</p>

          <div className="mb-8">
            <span className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
              Personalization
            </span>
            <div className="grid grid-cols-2 gap-3">
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  className={`text-left p-4 border transition-colors ${
                    v.id === variantId
                      ? "border-black bg-gray-50"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-headline text-sm">{v.label}</span>
                    <span className="font-data-mono text-sm">{v.priceAED} AED</span>
                  </div>
                  <p className="text-xs text-gray-600">{v.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide py-4 hover:bg-primary-deep transition-colors"
            >
              {justAdded ? "Added ✓" : "Add to Cart"}
            </button>
            <a
              href={waLink(WA_MESSAGES.product(product.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center border border-black font-headline text-sm font-semibold tracking-wide py-4 hover:bg-black hover:text-white transition-colors"
            >
              Customize on WhatsApp
            </a>
          </div>

          {/* Product details */}
          <div className="border-t border-gray-200">
            {DETAILS.map((detail, i) => {
              const isOpen = openDetail === i;
              return (
                <div key={detail.title} className="border-b border-gray-200">
                  <button
                    onClick={() => setOpenDetail(isOpen ? null : i)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-headline text-sm text-black">{detail.title}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="material-symbols-outlined text-black text-lg"
                    >
                      add
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-gray-600 font-body text-sm max-w-md">
                          {detail.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {PHYSICAL_SPEC.map((spec) => (
              <div key={spec.label}>
                <span className="text-gray-600">{spec.label}: </span>
                <span className="text-black">{spec.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Related — compact, not a huge separate section */}
      <Reveal className="mt-20 md:mt-28">
        <h2 className="font-headline font-semibold text-xl text-black mb-6">
          You may also like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {related.map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="group block">
              <ProductImage
                src={p.images[0]}
                alt={p.name}
                className="mb-3 transition-opacity group-hover:opacity-80"
                sizes="25vw"
              />
              <h3 className="font-headline text-sm text-black">{p.name}</h3>
              <p className="font-data-mono text-sm text-gray-600">250 AED</p>
            </Link>
          ))}
        </div>
      </Reveal>
    </main>
  );
}
