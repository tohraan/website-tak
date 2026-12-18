"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const LIFESTYLE_IMAGES = Array.from({ length: 16 }, (_, i) => `/images/lifestyle/lifestyle-${i + 1}.jpeg`);

// Samples the shared pool with a per-column stride so each column drifts
// through a different, overlapping order of the same 16 photos.
function sampleColumn(startIndex: number, count: number) {
  return Array.from({ length: count }, (_, i) => LIFESTYLE_IMAGES[(startIndex + i * 3) % LIFESTYLE_IMAGES.length]);
}

const COLUMNS = [
  { images: sampleColumn(0, 8), direction: "up" as const },
  { images: sampleColumn(3, 8), direction: "down" as const },
  { images: sampleColumn(6, 8), direction: "up" as const },
];

function FeedColumn({
  images,
  direction,
  progress,
}: {
  images: string[];
  direction: "up" | "down";
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Doubling the strip and animating exactly half its height produces a
  // seamless loop — the second copy lines up perfectly with the first, so
  // there's never a visible "jump" back to the start, however long the
  // pinned scroll range lasts.
  const y = useTransform(progress, [0, 1], direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"]);
  const doubled = [...images, ...images];

  return (
    <div className="relative flex-1 overflow-hidden h-full">
      <motion.div style={{ y }} className="flex flex-col gap-4">
        {doubled.map((src, i) => (
          <Link
            key={`${src}-${i}`}
            href="/our-story#process"
            aria-label="See how the frames are made"
            className="relative block aspect-[4/5] shrink-0 overflow-hidden rounded-xl bg-gray-900"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 768px) 22vw, 60vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

function PinnedFeed() {
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });

  return (
    <div ref={pinRef} className="relative hidden md:block" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div className="flex gap-4 w-full h-[85vh] max-w-[1280px] mx-auto px-margin-desktop">
          {COLUMNS.map((col, i) => (
            <FeedColumn key={i} images={col.images} direction={col.direction} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileFeed() {
  return (
    <div className="md:hidden flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-margin-mobile px-margin-mobile">
      {LIFESTYLE_IMAGES.map((src) => (
        <Link
          key={src}
          href="/our-story#process"
          aria-label="See how the frames are made"
          className="relative block w-[46vw] aspect-[4/5] shrink-0 overflow-hidden rounded-xl bg-gray-900 snap-start"
        >
          <Image src={src} alt="" fill sizes="46vw" className="object-cover" />
        </Link>
      ))}
    </div>
  );
}

export function HighlightsBento() {
  const reduceMotion = useReducedMotion();

  return (
    <section data-scheme="dark" className="bg-black">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop pt-16 md:pt-[var(--spacing-section)] pb-10">
        <Reveal className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-headline font-semibold text-display-lg text-white">
              From your message to your wall
            </h2>
            <p className="font-body text-gray-400 text-lg mt-2 max-w-lg">
              A deposit on WhatsApp, hand-assembly in Dubai, then it&apos;s
              yours — wherever you put it.
            </p>
          </div>
          <Link
            href="/our-story#process"
            className="link-underline font-headline text-sm text-white shrink-0"
          >
            How it works
          </Link>
        </Reveal>
      </div>

      <div className="pb-16 md:pb-[var(--spacing-section)]">
        <div className="px-margin-mobile md:px-0">
          <MobileFeed />
        </div>
        {reduceMotion ? (
          <div className="hidden md:grid max-w-[1280px] mx-auto px-margin-desktop grid-cols-3 gap-4">
            {sampleColumn(0, 9).map((src, i) => (
              <Link
                key={i}
                href="/our-story#process"
                aria-label="See how the frames are made"
                className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-gray-900"
              >
                <Image src={src} alt="" fill sizes="22vw" className="object-cover" />
              </Link>
            ))}
          </div>
        ) : (
          <PinnedFeed />
        )}
      </div>
    </section>
  );
}
