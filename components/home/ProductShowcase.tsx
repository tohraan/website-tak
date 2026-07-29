"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { useIsDesktop } from "@/lib/motion/use-is-desktop";

function clampIndex(i: number) {
  return Math.max(0, Math.min(PRODUCTS.length - 1, i));
}

function ShowcaseFrame({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={product.slug}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain md:object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
    </div>
  );
}

function ShowcaseDesktop() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = clampIndex(Math.floor(latest * PRODUCTS.length));
    setActive((prev) => (prev !== idx ? idx : prev));
  });

  const product = PRODUCTS[active];

  return (
    <div
      ref={wrapperRef}
      className="relative bg-on-background"
      style={{ height: `${PRODUCTS.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ShowcaseFrame product={product} />

        <div className="relative z-10 h-full w-full flex flex-col justify-between px-margin-desktop py-16">
          <div className="flex justify-between items-start">
            <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-white/70">
              The Collection
            </span>
            <span className="font-data-mono text-xs text-white/70">
              {String(active + 1).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-end justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary-container block mb-2">
                  {product.airline}
                </span>
                <h3 className="font-headline font-black text-white text-display-xl leading-none uppercase">
                  {product.aircraft}
                </h3>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col items-end gap-4">
              <span className="font-data-mono text-white text-lg">From 250 AED</span>
              <Link
                href={`/product/${product.slug}`}
                className="link-underline font-headline text-sm uppercase tracking-widest text-white"
              >
                View This Piece →
              </Link>
            </div>
          </div>

          <div className="flex gap-2 mt-8">
            {PRODUCTS.map((p, i) => (
              <div key={p.slug} className="h-[2px] flex-1 bg-white/20 overflow-hidden">
                <motion.div
                  className="h-full bg-primary-container"
                  animate={{ scaleX: i <= active ? 1 : 0 }}
                  style={{ transformOrigin: "left" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShowcaseMobile() {
  return (
    <div className="bg-on-background py-16 px-margin-mobile">
      <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-white/70 block mb-8">
        The Collection
      </span>
      <div className="flex flex-col gap-4">
        {PRODUCTS.map((product) => (
          <Link
            key={product.slug}
            href={`/product/${product.slug}`}
            className="relative aspect-[4/5] overflow-hidden block group"
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-active:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary-container block mb-1">
                {product.airline}
              </span>
              <h3 className="font-headline font-bold text-white text-2xl uppercase">
                {product.aircraft}
              </h3>
              <span className="font-data-mono text-white/80 text-sm">From 250 AED</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const isDesktop = useIsDesktop();
  return isDesktop ? <ShowcaseDesktop /> : <ShowcaseMobile />;
}
