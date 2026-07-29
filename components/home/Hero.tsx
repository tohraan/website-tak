"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { WA_MESSAGES, waLink } from "@/data/site";
import { usePreloaderReady } from "@/lib/preloader-context";

const heroImage = "/images/hero/emirates-a380-hero.jpeg";

export function Hero() {
  const ready = usePreloaderReady();

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">
      <Image
        src={heroImage}
        alt="Emirates A380 die-cast model in a wooden shadow-box frame"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/20" />

      <div className="relative z-10 h-full w-full flex flex-col justify-end px-margin-mobile md:px-margin-desktop pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-headline font-semibold text-white text-display-2xl leading-[1.02] max-w-2xl">
            The frame that earned its wings.
          </h1>
          <p className="font-body text-white/70 text-lg mt-5 max-w-md">
            Hand-assembled aviation shadow-box frames. Six aircraft, built to
            order in Dubai.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-primary-deep transition-colors"
            >
              Order on WhatsApp
            </a>
            <Link
              href="/catalog"
              className="border border-white/40 text-white px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-white hover:text-black transition-colors"
            >
              Shop the Collection
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
