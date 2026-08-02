"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/data/products";
import { PRODUCTS, PHYSICAL_SPEC, VARIANTS, type VariantId } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { useCartFly } from "@/lib/cart-fly-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { ProductImage } from "@/components/ProductImage";
import { Icon, type IconName } from "@/components/Icon";

const DETAILS = [
  {
    title: "Customization",
    body: "Change the plaque's background, text, and placement for +50 AED. Designed one order at a time — walk us through what you want on WhatsApp.",
  },
  {
    title: "Shipping & collection",
    body: "Courier cost passed through at no markup, quoted on WhatsApp based on your location. Self-collection from our Dubai base is free.",
  },
];

const SPEC_ICONS: Record<string, IconName> = {
  Frame: "frame",
  Model: "plane",
  Plaque: "tag",
  Assembly: "tool",
};

const TRUST_POINTS = [
  { icon: "tool" as const, text: "Hand-assembled in Dubai" },
  { icon: "chat" as const, text: "Confirmed on WhatsApp — no payment taken here" },
  { icon: "shield" as const, text: "Photos sent for approval before it ships" },
];

// "Shipping & collection" (index 1) opens by default — Customization
// stays collapsed.
const DEFAULT_OPEN_DETAIL = 1;

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { flyToCart } = useCartFly();
  const galleryRef = useRef<HTMLDivElement>(null);
  const [variantId, setVariantId] = useState<VariantId>("standard");
  const [activeImage, setActiveImage] = useState(0);
  const [openDetail, setOpenDetail] = useState<number | null>(DEFAULT_OPEN_DETAIL);
  const [justAdded, setJustAdded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const variant = VARIANTS.find((v) => v.id === variantId)!;
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);
  const customizedExampleImage = product.images[1];

  function handleAddToCart() {
    addItem(product.slug, variantId, 1);
    if (galleryRef.current) {
      flyToCart(product.images[activeImage], galleryRef.current);
    }
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  // window.location.origin isn't available during the initial server render,
  // and nothing else forces a re-render after hydration to pick it up — so
  // read it in an effect instead of directly in the render body, otherwise
  // the WhatsApp link silently ships a relative (broken) URL.
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const productUrl = `${origin}/product/${product.slug}`;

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
          <div
            ref={galleryRef}
            className="relative overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={product.images[activeImage]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: isZoomed ? 1.12 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
              >
                <ProductImage
                  src={product.images[activeImage]}
                  alt={product.name}
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </motion.div>
            </AnimatePresence>
            <span
              className={`absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/90 text-black text-xs font-headline px-2.5 py-1.5 pointer-events-none transition-opacity ${
                isZoomed ? "opacity-100" : "opacity-0"
              }`}
            >
              <Icon name="zoom_in" size={14} />
            </span>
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
              {VARIANTS.map((v) => {
                const selected = v.id === variantId;
                return (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    aria-pressed={selected}
                    className={`relative text-left p-4 border-2 transition-colors ${
                      selected
                        ? "border-black bg-black/[0.03]"
                        : "border-gray-300 hover:border-gray-500"
                    }`}
                  >
                    {v.id === "standard" && (
                      <span className="absolute -top-2.5 left-3 bg-primary text-on-primary text-[10px] font-headline font-semibold uppercase tracking-wide px-2 py-0.5">
                        Recommended
                      </span>
                    )}
                    <div className="flex justify-between items-baseline mb-1 pr-7">
                      <span className="font-headline text-sm">{v.label}</span>
                      <span className="font-data-mono text-sm">{v.priceAED} AED</span>
                    </div>
                    <p className="text-xs text-gray-600 pr-7">{v.description}</p>
                    <span
                      className={`absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        selected ? "bg-black" : "bg-transparent"
                      }`}
                    >
                      {selected && <Icon name="check" size={12} className="text-white" strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>

            {variantId === "customized" && customizedExampleImage && (
              <button
                onClick={() => setActiveImage(1)}
                className="mt-3 flex items-center gap-3 text-left group"
              >
                <span className="relative w-12 h-12 bg-gray-50 border border-gray-200 shrink-0 overflow-hidden">
                  <Image
                    src={customizedExampleImage}
                    alt="Example of a customized plaque"
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </span>
                <span className="font-headline text-xs text-gray-600 group-hover:text-black transition-colors underline underline-offset-2">
                  See an example of a customized plaque
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide py-4 hover:bg-primary-deep transition-colors"
            >
              {justAdded ? "Added ✓" : "Add to Cart"}
            </button>
            <a
              href={waLink(WA_MESSAGES.product(product.name, variant.label, variant.priceAED, productUrl))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center border border-black font-headline text-sm font-semibold tracking-wide py-4 hover:bg-black hover:text-white transition-colors"
            >
              Customize on WhatsApp
            </a>
          </div>

          <ul className="space-y-2 mb-10">
            {TRUST_POINTS.map((point) => (
              <li key={point.text} className="flex items-center gap-2.5 text-sm text-black font-body">
                <Icon name={point.icon} size={16} className="text-primary-deep shrink-0" />
                {point.text}
              </li>
            ))}
          </ul>

          {/* Specs — promoted to an icon-led module, equal or greater
              visual weight than the accordions below. */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {PHYSICAL_SPEC.map((spec) => (
              <div key={spec.label} className="border border-gray-200 p-4">
                <Icon name={SPEC_ICONS[spec.label] ?? "tag"} size={20} className="text-black mb-2" />
                <p className="font-headline text-sm text-black mb-0.5">{spec.label}</p>
                <p className="text-xs text-gray-600 leading-snug">{spec.value}</p>
              </div>
            ))}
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
                      className="text-black"
                    >
                      <Icon name="add" size={18} />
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
        </Reveal>
      </div>

      {/* Related — compact, not a huge separate section */}
      <Reveal className="mt-16 md:mt-20">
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
