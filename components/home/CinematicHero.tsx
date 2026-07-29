"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { WA_MESSAGES, waLink } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { usePreloaderReady } from "@/lib/preloader-context";
import { WordReveal } from "@/lib/motion/MaskReveal";

const heroProduct = PRODUCTS.find((p) => p.slug === "emirates-a380")!;
const heroImage = "/images/hero/emirates-a380-hero.jpeg";

export function CinematicHero() {
  const ready = usePreloaderReady();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // The whole hero settles/recedes as you begin to scroll — image scales
  // down slightly and dims, text lifts and fades — a single considered
  // exit rather than a dozen competing effects.
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.15]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", prefersReducedMotion ? "0%" : "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-[100svh] w-full overflow-hidden bg-on-background">
      <motion.div style={{ scale: imageScale, opacity: imageOpacity }} className="absolute inset-0">
        <Image
          src={heroImage}
          alt={`${heroProduct.name} die-cast model in a wooden shadow-box frame`}
          fill
          priority
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 min-h-[100svh] w-full flex flex-col justify-end px-margin-mobile md:px-margin-desktop pt-32 pb-10 md:pb-24"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="font-headline text-eyebrow uppercase tracking-[0.3em] text-white/70 mb-4 md:mb-6 block"
        >
          Hand-Built to Order — Dubai
        </motion.span>

        <h1 className="font-headline font-black uppercase text-white leading-[0.95] text-[11vw] md:text-[9vw] lg:text-[7.5vw] tracking-tight max-w-[18ch]">
          <WordReveal text="The frame that" active={ready} delay={0.1} />
          <br />
          <WordReveal
            text="earned its wings."
            active={ready}
            delay={0.35}
            wordClassName="text-primary-container"
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8"
        >
          <p className="font-body text-white/80 text-base md:text-lg max-w-md">
            Hand-assembled shadow frames, built around the aircraft you
            actually flew — or the one you can&apos;t stop thinking about.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="yellow-gradient-soft px-8 py-4 font-headline text-sm uppercase tracking-widest text-on-primary-fixed transition-transform hover:scale-[1.02] active:scale-[0.98] text-center"
            >
              Order on WhatsApp
            </a>
            <Link
              href="/catalog"
              className="border border-white/40 text-white px-8 py-4 font-headline text-sm uppercase tracking-widest transition-colors hover:bg-white hover:text-black text-center"
            >
              View the Collection
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="absolute top-8 right-margin-mobile md:right-margin-desktop z-10 text-right hidden sm:block"
      >
        <span className="font-data-mono text-[11px] text-white/60 uppercase tracking-widest block">
          {heroProduct.name}
        </span>
        <span className="font-data-mono text-[11px] text-primary-container uppercase tracking-widest">
          From 250 AED
        </span>
      </motion.div>
    </section>
  );
}
