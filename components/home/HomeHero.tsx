"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { WA_MESSAGES, waLink } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { usePreloaderReady } from "@/lib/preloader-context";

// Hero product: Emirates A380, using the dedicated hero photograph.
const heroProduct = PRODUCTS.find((p) => p.slug === "emirates-a380")!;
const heroImage = "/images/hero/emirates-a380-hero.jpeg";

export function HomeHero() {
  const ready = usePreloaderReady();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Subtle parallax: image drifts at most ~18% of scroll distance while the
  // Hero is in view (ANIMATION_INTERACTION.md caps this at 15-20%).
  const y = useTransform(scrollYProgress, [0, 1], ["0%", prefersReducedMotion ? "0%" : "18%"]);

  return (
    <section ref={sectionRef} className="relative h-screen w-full flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent z-10" />
        <motion.div style={{ y }} className="absolute inset-0 -top-[10%] h-[120%]">
          <Image
            src={heroImage}
            alt={`${heroProduct.name} die-cast model in a wooden shadow-box frame`}
            fill
            priority
            className="object-cover"
          />
        </motion.div>
      </div>

      <div className="relative z-20 px-margin-mobile md:px-margin-desktop max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 bg-on-surface text-white px-3 py-1 font-headline text-xs uppercase tracking-widest"
        >
          <span className="material-symbols-outlined text-[14px]">flight_takeoff</span>
          Hand-Built to Order — Dubai
        </motion.div>

        <h1 className="font-headline text-[44px] md:text-[76px] leading-[1.05] mb-6 uppercase text-on-surface">
          {"The frame that".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
          <br />
          {"earned its wings.".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.05 }}
              className="inline-block mr-[0.25em] text-primary-container"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="font-body text-lg text-on-surface-variant mb-8 max-w-xl"
        >
          Hand-assembled shadow frames, built around the aircraft you actually
          flew — or the one you can&apos;t stop thinking about.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="yellow-gradient-soft px-8 md:px-10 py-4 font-headline text-lg uppercase tracking-widest text-on-primary-fixed transition-all hover:brightness-105 active:scale-95"
          >
            Order on WhatsApp
          </a>
          <Link
            href="/our-story"
            className="border-2 border-on-surface px-8 md:px-10 py-4 font-headline text-lg uppercase tracking-widest hover:bg-on-surface hover:text-white transition-all active:scale-95"
          >
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* Live Telemetry panel, repurposed honestly: real spec for the hero piece */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="absolute right-margin-desktop bottom-margin-desktop z-20 hidden lg:block"
      >
        <div className="aviation-glass border border-white/40 p-6 w-80 aviation-border">
          <div className="flex justify-between items-center mb-6">
            <span className="font-headline text-xs uppercase tracking-widest text-on-surface-variant">
              This Piece
            </span>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Aircraft</span>
              <span className="font-data-mono text-on-surface">{heroProduct.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Scale</span>
              <span className="font-data-mono text-on-surface">20cm</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">From</span>
              <span className="font-data-mono text-primary">250 AED</span>
            </div>
          </div>
          <Link
            href={`/product/${heroProduct.slug}`}
            className="mt-4 block text-center font-headline text-xs uppercase tracking-widest text-primary hover:underline"
          >
            View This Piece →
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-on-surface-variant"
      >
        <span className="font-headline text-xs uppercase tracking-widest">
          See the collection
        </span>
        <motion.span
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="material-symbols-outlined"
        >
          keyboard_arrow_down
        </motion.span>
      </motion.div>
    </section>
  );
}
