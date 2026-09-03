"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { getProduct } from "@/data/products";
import { Reveal } from "@/components/Reveal";

/**
 * Three product scenes, each one full-bleed idea with a single thing to look
 * at. The compositions deliberately alternate — dark split, light centre,
 * tinted split — so the page reads as a sequence of rooms rather than a list
 * of rows. Copy stays to a headline and one line; the object carries the rest.
 *
 * Each scene's ground is derived from the product's own livery colour
 * (`accent` in data/products.ts) via the --tint custom property, so the page
 * takes on the aircraft's palette as you scroll rather than repeating one
 * generic section background.
 */

type Scene = {
  slug: string;
  eyebrow: string;
  headline: string;
  copy: string;
  layout: "dark-split" | "centre" | "tint-split";
};

const SCENES: Scene[] = [
  {
    slug: "emirates-a380-crimson",
    eyebrow: "Emirates · Airbus A380",
    headline: "The A380, at 20 centimetres.",
    copy: "Die-cast A380 on a deep crimson plaque, hand-mounted in a black wooden shadow box.",
    layout: "dark-split",
  },
  {
    slug: "concorde-red",
    eyebrow: "Concorde · 1976–2003",
    headline: "Mach 2, standing still.",
    copy: "British Airways heritage livery. The only one in the collection you can no longer fly.",
    layout: "centre",
  },
  {
    slug: "etihad-a380",
    eyebrow: "Etihad · Airbus A380",
    headline: "Your route, on your wall.",
    copy: "Every plaque can carry your own text — a tail number, a date, a city pair.",
    layout: "tint-split",
  },
];

function useParallax(range = 60) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [range, -range]);
  return { ref, y };
}

function DarkSplit({ scene }: { scene: Scene }) {
  const product = getProduct(scene.slug)!;
  const { ref, y } = useParallax(50);

  return (
    <section ref={ref} data-scheme="dark" className="scene ground-ink min-h-[92svh] flex items-center">
      <div className="w-full grid md:grid-cols-2 items-center gap-10 md:gap-0">
        <div className="order-2 md:order-1 px-margin-mobile md:pl-margin-desktop md:pr-10 pb-16 md:pb-0">
          <Reveal>
            <p className="eyebrow eyebrow-on-dark font-headline">{scene.eyebrow}</p>
            <h2 className="font-headline font-semibold text-display-xl text-white mt-4 max-w-[14ch]">
              {scene.headline}
            </h2>
            <p className="font-body text-lg text-gray-400 mt-5 max-w-[42ch]">
              {scene.copy}
            </p>
            <Link
              href={`/product/${product.slug}`}
              className="link-quiet link-quiet-on-dark font-headline mt-8"
            >
              See this frame
            </Link>
          </Reveal>
        </div>

        {/* Runs off the right edge — the object is bigger than its column. */}
        <motion.div
          style={{ y }}
          className="order-1 md:order-2 relative h-[46svh] md:h-[80svh] w-full md:w-[112%] md:-mr-[12%] pt-24 md:pt-0"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-contain object-center md:object-left object-shadow-dark"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Centre({ scene }: { scene: Scene }) {
  const product = getProduct(scene.slug)!;
  const { ref, y } = useParallax(40);

  return (
    <section
      ref={ref}
      className="scene ground-tint min-h-[100svh] flex flex-col items-center justify-center py-20"
      style={{ "--tint": product.accent } as React.CSSProperties}
    >
      <Reveal className="text-center px-margin-mobile md:px-margin-desktop">
        <p className="eyebrow font-headline">{scene.eyebrow}</p>
        <h2 className="font-headline font-semibold text-display-2xl text-black mt-4 max-w-[16ch] mx-auto">
          {scene.headline}
        </h2>
      </Reveal>

      <motion.div
        style={{ y }}
        className="relative w-full max-w-[760px] h-[44svh] md:h-[54svh] mt-10 md:mt-14 px-margin-mobile"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 768px) 60vw, 92vw"
          className="object-contain object-shadow-lg"
        />
      </motion.div>

      <Reveal className="text-center px-margin-mobile md:px-margin-desktop mt-10 md:mt-14">
        <p className="font-body text-lg text-gray-600 max-w-[46ch] mx-auto">
          {scene.copy}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="link-quiet font-headline mt-6"
        >
          See this frame
        </Link>
      </Reveal>
    </section>
  );
}

function TintSplit({ scene }: { scene: Scene }) {
  const product = getProduct(scene.slug)!;
  const { ref, y } = useParallax(50);

  return (
    <section
      ref={ref}
      className="scene ground-tint min-h-[92svh] flex items-center"
      style={{ "--tint": product.accent } as React.CSSProperties}
    >
      <div className="w-full grid md:grid-cols-2 items-center gap-10 md:gap-0">
        {/* Runs off the left edge. */}
        <motion.div
          style={{ y }}
          className="relative h-[46svh] md:h-[78svh] w-full md:w-[112%] md:-ml-[12%] pt-24 md:pt-0"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-contain object-center md:object-right object-shadow-lg"
          />
        </motion.div>

        <div className="px-margin-mobile md:pr-margin-desktop md:pl-10 pb-16 md:pb-0">
          <Reveal>
            <p className="eyebrow font-headline">{scene.eyebrow}</p>
            <h2 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[14ch]">
              {scene.headline}
            </h2>
            <p className="font-body text-lg text-gray-600 mt-5 max-w-[42ch]">
              {scene.copy}
            </p>
            <Link
              href={`/product/${product.slug}`}
              className="link-quiet font-headline mt-8"
            >
              See this frame
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Showcase() {
  return (
    <>
      {SCENES.map((scene) =>
        scene.layout === "dark-split" ? (
          <DarkSplit key={scene.slug} scene={scene} />
        ) : scene.layout === "centre" ? (
          <Centre key={scene.slug} scene={scene} />
        ) : (
          <TintSplit key={scene.slug} scene={scene} />
        )
      )}
    </>
  );
}
