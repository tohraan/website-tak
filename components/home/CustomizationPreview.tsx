"use client";

import { useState } from "react";
import { PRODUCTS, VARIANTS, type VariantId } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { useCart } from "@/lib/cart-context";
import { Reveal } from "@/components/Reveal";

export function CustomizationPreview() {
  const { addItem } = useCart();
  const [productSlug, setProductSlug] = useState(PRODUCTS[0].slug);
  const [variantId, setVariantId] = useState<VariantId>("standard");
  const [justAdded, setJustAdded] = useState(false);

  const product = PRODUCTS.find((p) => p.slug === productSlug)!;
  const variant = VARIANTS.find((v) => v.id === variantId)!;

  function handleAddToCart() {
    addItem(product.slug, variantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <ProductImage src={product.images[0]} alt={product.name} sizes="(min-width: 1024px) 40vw, 90vw" />
        </Reveal>

        <Reveal delay={0.1}>
          <span className="font-headline text-eyebrow uppercase tracking-widest text-gray-600 block mb-3">
            Make it yours
          </span>
          <h2 className="font-headline font-semibold text-display-lg text-black mb-8">
            Build your frame
          </h2>

          <div className="mb-6">
            <span className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
              1. Choose aircraft
            </span>
            <div className="flex flex-wrap gap-2">
              {PRODUCTS.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => setProductSlug(p.slug)}
                  className={`px-4 py-2 font-headline text-sm border transition-colors ${
                    p.slug === productSlug
                      ? "border-black bg-black text-white"
                      : "border-gray-300 text-black hover:border-black"
                  }`}
                >
                  {p.airline}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <span className="font-headline text-xs uppercase tracking-widest text-gray-600 block mb-3">
              2. Personalization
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
                  <div className="flex justify-between items-baseline">
                    <span className="font-headline text-sm">{v.label}</span>
                    <span className="font-data-mono text-sm">{v.priceAED} AED</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-primary-deep transition-colors"
          >
            {justAdded ? "Added ✓" : `3. Add to Cart — ${variant.priceAED} AED`}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
