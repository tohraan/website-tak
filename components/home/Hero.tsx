"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";
import { usePreloaderReady } from "@/lib/preloader-context";
import { WhatsAppIcon } from "@/components/Icon";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * One idea, one object. The type sits at the top of the frame and the piece
 * itself is the largest thing on screen, anchored to the bottom edge so it
 * runs off the fold — the composition says "keep scrolling" instead of a
 * scroll cue having to say it.
 */
export function Hero() {
  const ready = usePreloaderReady();

  return (
    <section className="scene ground-mist h-[100svh] min-h-[680px] flex flex-col">
      <div className="relative z-10 shrink-0 px-margin-mobile md:px-margin-desktop pt-28 md:pt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
          className="eyebrow font-headline"
        >
          Pilot and aviation gifts, hand-assembled in Dubai
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 0.06 }}
          className="font-headline font-semibold text-display-2xl text-black max-w-[13ch] mx-auto mt-4"
        >
          The frame that earned its wings.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 0.14 }}
          className="font-body text-gray-600 text-lg mt-5 max-w-[46ch] mx-auto"
        >
          A die-cast airliner, mounted by hand in a shadow-box frame. Nine
          liveries, built to order from {SITE.standardPriceAED} AED.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 0.22 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-8"
        >
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsAppIcon size={18} />
            Order on WhatsApp
          </a>
          <Link href="/catalog" className="link-quiet font-headline">
            Shop the collection
          </Link>
        </motion.div>
      </div>

      {/* The object. Anchored bottom so it bleeds past the fold. */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 1.1, ease: EASE, delay: 0.18 }}
        className="relative flex-1 min-h-0 w-full mt-8 -mb-[7svh]"
      >
        <Image
          src="/images/hero/emirates-a380-hero.png"
          alt="Emirates A380 shadow-box frame"
          fill
          priority
          sizes="(min-width: 768px) 60vw, 92vw"
          className="object-contain object-bottom object-shadow-lg"
        />
      </motion.div>
    </section>
  );
}
