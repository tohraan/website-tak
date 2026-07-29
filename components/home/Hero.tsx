"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { WA_MESSAGES, waLink } from "@/data/site";
import { usePreloaderReady } from "@/lib/preloader-context";

const heroImage = "/images/hero/emirates-a380-hero.png";

export function Hero() {
  const ready = usePreloaderReady();

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-white">
      {/* Solid white base with a soft gradient — no background photo. */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(245,197,24,0.08),transparent_60%)]" />

      <div className="relative z-10 min-h-[100svh] w-full flex flex-col lg:flex-row items-center px-margin-mobile md:px-margin-desktop py-28 lg:py-0 gap-10 lg:gap-0">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full lg:w-1/2 lg:pr-8"
        >
          <h1 className="font-headline font-semibold text-black text-display-2xl leading-[1.02] max-w-2xl">
            The frame that earned its wings.
          </h1>
          <p className="font-body text-gray-600 text-lg mt-5 max-w-md">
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
              className="border border-black/20 text-black px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-black hover:text-white transition-colors"
            >
              Shop the Collection
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative w-full lg:w-1/2 h-[42vh] lg:h-[70vh] flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[520px] aspect-[555/635]">
            <Image
              src={heroImage}
              alt="Emirates A380 die-cast model in a wooden shadow-box frame"
              fill
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
