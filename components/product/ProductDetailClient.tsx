"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/data/products";
import { PRODUCTS, PHYSICAL_SPEC, VARIANTS, productAlt, relatedProducts, type VariantId } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { useCartFly } from "@/lib/cart-fly-context";
import { collectionFor } from "@/data/collections";
import { FRAME_SIZE, SITE, WA_MESSAGES, waLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { ProductImage } from "@/components/ProductImage";
import { Icon, type IconName } from "@/components/Icon";

const DETAILS = [
  {
    title: "Size, materials & lead time",
    body: `${FRAME_SIZE}. A 20cm die-cast aircraft on a printed plaque, behind glass, in a wooden shadow-box frame. Made to order and ready ${SITE.leadTime} after the ${SITE.depositAED} AED deposit.`,
  },
  {
    title: "Customization",
    body: "Change the plaque's background, text, and placement for +50 AED. Designed one order at a time — walk us through what you want on WhatsApp.",
  },
  {
    title: "Shipping & collection",
    body: "Courier cost passed through at no markup, quoted on WhatsApp based on your location. Self-collection from BurJuman, Dubai is free.",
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

// Size and lead time open by default: the two things people ask first.
const DEFAULT_OPEN_DETAIL = 0;

/**
 * Composed as a product page, not a product record: the piece gets a full
 * screen of its own on a ground washed with its livery colour, and everything
 * needed to buy it sits underneath in one narrow centred column. Nothing is
 * boxed except where a box carries meaning.
 */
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
  const related = relatedProducts(product);
  const collection = collectionFor(product);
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
    <div>
      {/* ---- The piece, full screen, on its own livery colour ---- */}
      <section
        className="scene ground-tint min-h-[100svh] flex flex-col items-center pt-32 md:pt-36 pb-16"
        style={{ "--tint": product.accent } as React.CSSProperties}
      >
        <Reveal className="text-center px-margin-mobile md:px-margin-desktop">
          <p className="eyebrow font-headline">{product.airline}</p>
          <h1 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[16ch] mx-auto">
            {product.name}
          </h1>
          <p className="font-body text-lg text-gray-600 mt-4">
            {variant.priceAED} AED
          </p>
        </Reveal>

        <div
          ref={galleryRef}
          className="relative w-full max-w-[820px] flex-1 min-h-[38svh] md:min-h-[52svh] mt-8 md:mt-10 px-margin-mobile cursor-zoom-in"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={product.images[activeImage]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: isZoomed ? 1.08 : 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.35,
                scale: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
              }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[activeImage]}
                alt={productAlt(product)}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 92vw"
                className="object-contain object-shadow-lg"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {product.images.length > 1 && (
          <div className="flex items-center gap-4 mt-8">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative w-14 h-14 transition-opacity duration-300 ease-apple ${
                  i === activeImage ? "opacity-100" : "opacity-40 hover:opacity-75"
                }`}
              >
                <Image src={src} alt="" fill sizes="56px" className="object-contain" />
                <span
                  className={`absolute -bottom-3 left-1/2 -translate-x-1/2 h-px bg-black transition-all duration-300 ease-apple ${
                    i === activeImage ? "w-6" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>
        )}

        <nav
          aria-label="Breadcrumb"
          className="font-body text-sm text-gray-600 mt-10 flex flex-wrap justify-center gap-x-2"
        >
          <Link href="/catalog" className="hover:text-black transition-colors">
            ‹ All {PRODUCTS.length} designs
          </Link>
          {collection && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={`/collections/${collection.slug}`}
                className="hover:text-black transition-colors"
              >
                All {product.airline} frames
              </Link>
            </>
          )}
        </nav>
      </section>

      {/* ---- Everything you need to buy it, in one column ---- */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop section-rhythm">
        <div className="max-w-[680px] mx-auto">
          <Reveal>
            <p className="font-body text-xl text-black text-center leading-snug">
              {product.blurb}
            </p>
          </Reveal>

          <Reveal className="mt-16">
            <p className="eyebrow font-headline text-center mb-6">
              Personalization
            </p>
            <div className="border-t border-gray-200">
              {VARIANTS.map((v) => {
                const selected = v.id === variantId;
                return (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    aria-pressed={selected}
                    className="w-full flex items-start gap-4 py-5 border-b border-gray-200 text-left group"
                  >
                    <span
                      className={`w-[18px] h-[18px] mt-1 rounded-full shrink-0 flex items-center justify-center transition-colors duration-300 ease-apple ${
                        selected
                          ? "bg-black"
                          : "border border-gray-400 group-hover:border-black"
                      }`}
                    >
                      {selected && (
                        <Icon name="check" size={11} className="text-white" strokeWidth={3} />
                      )}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-headline text-black">
                          {v.label}
                          {v.id === "standard" && (
                            <span className="font-body text-sm text-gray-500 ml-3">
                              Recommended
                            </span>
                          )}
                        </span>
                        <span className="font-data-mono text-gray-600 shrink-0">
                          {v.priceAED} AED
                        </span>
                      </span>
                      <span className="block font-body text-sm text-gray-500 mt-1 max-w-[46ch]">
                        {v.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {variantId === "customized" && customizedExampleImage && (
              <button
                onClick={() => setActiveImage(1)}
                className="mt-5 flex items-center gap-3 text-left group mx-auto"
              >
                <span className="relative w-12 h-12 shrink-0">
                  <Image
                    src={customizedExampleImage}
                    alt="Example of a customized plaque"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </span>
                <span className="font-body text-sm text-gray-600 group-hover:text-black transition-colors underline underline-offset-2">
                  See an example of a customized plaque
                </span>
              </button>
            )}
          </Reveal>

          <Reveal className="mt-12 flex flex-col sm:flex-row gap-3">
            <button onClick={handleAddToCart} className="btn btn-primary flex-1">
              {justAdded ? "Added ✓" : "Add to Cart"}
            </button>
            <a
              href={waLink(WA_MESSAGES.product(product.name, variant.label, variant.priceAED, productUrl))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary flex-1"
            >
              Customize on WhatsApp
            </a>
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {TRUST_POINTS.map((point) => (
              <span
                key={point.text}
                className="flex items-center gap-2 font-body text-sm text-gray-600"
              >
                <Icon name={point.icon} size={15} className="text-primary-deep shrink-0" />
                {point.text}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Spec band ---- */}
      <section className="bg-gray-100 px-margin-mobile md:px-margin-desktop section-rhythm-tight">
        <Reveal className="max-w-[1080px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {PHYSICAL_SPEC.map((spec) => (
            <div key={spec.label} className="text-center">
              <Icon
                name={SPEC_ICONS[spec.label] ?? "tag"}
                size={26}
                className="text-black mx-auto mb-4"
              />
              <p className="font-headline text-black">{spec.label}</p>
              <p className="font-body text-sm text-gray-600 mt-1.5 leading-snug">
                {spec.value}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ---- Details ---- */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop section-rhythm-tight">
        <div className="max-w-[680px] mx-auto border-t border-gray-200">
          {DETAILS.map((detail, i) => {
            const isOpen = openDetail === i;
            return (
              <div key={detail.title} className="border-b border-gray-200">
                <button
                  onClick={() => setOpenDetail(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="font-headline text-black">{detail.title}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.24 }}
                    className="text-black"
                  >
                    <Icon name="add" size={18} />
                  </motion.span>
                </button>
                {/* Always rendered, only collapsed: the text has to be in the
                    HTML for search engines and find-in-page. */}
                <motion.div
                  initial={false}
                  animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  aria-hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-gray-600 font-body">{detail.body}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---- Gift guidance and the questions that block an order ---- */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop pb-20 md:pb-28">
        <Reveal className="max-w-[680px] mx-auto text-center">
          <h2 className="font-headline font-semibold text-display-md text-black">
            Buying it as a gift?
          </h2>
          <p className="font-body text-lg text-gray-600 mt-4">
            Choose the aircraft they fly, flew or trained for. For{" "}
            {SITE.customizationAddOnAED} AED more we can put their name, a date or a
            route on the plaque.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-6">
            <Link href="/pilot-gifts" className="link-quiet font-headline">
              Pilot and aviation gifts
            </Link>
            <Link href="/delivery-and-ordering" className="link-quiet font-headline">
              Delivery and ordering
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---- More from the collection ---- */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop pb-28 md:pb-40">
        <Reveal className="max-w-[1280px] mx-auto">
          <h2 className="font-headline font-semibold text-display-md text-black text-center mb-16 md:mb-20">
            More from the collection
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-14 md:gap-x-12">
            {related.map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="group block">
                <ProductImage
                  src={p.images[0]}
                  alt={productAlt(p)}
                  className="transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 22vw, 46vw"
                />
                <div className="text-center mt-5">
                  <h3 className="font-headline text-black">{p.name}</h3>
                  <p className="font-body text-sm text-gray-500 mt-1">From {SITE.standardPriceAED} AED</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
