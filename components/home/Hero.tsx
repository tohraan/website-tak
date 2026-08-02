"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { WA_MESSAGES, waLink } from "@/data/site";
import { usePreloaderReady } from "@/lib/preloader-context";
import { PRODUCTS } from "@/data/products";
import { WhatsAppIcon } from "@/components/Icon";

// randomRotation draws from Math.random() at render time, which would
// otherwise differ between the server-rendered HTML and the client's
// first render and trip a hydration mismatch — load client-only instead.
const Stack = dynamic(() => import("@/components/Stack"), { ssr: false });
const GradientText = dynamic(() => import("@/components/GradientText"), { ssr: false });

const STACK_SLUGS = [
  "emirates-a380-crimson",
  "etihad-a380",
  "british-airways-a380-red",
  "air-india-a350-white",
  "lufthansa-a380-navy",
  "concorde-red",
];
const stackCards = STACK_SLUGS.map((slug) => {
  const product = PRODUCTS.find((p) => p.slug === slug)!;
  return (
    <img
      key={product.slug}
      src={product.images[0]}
      alt={product.name}
      className="card-image"
    />
  );
});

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
          {ready ? (
            <GradientText
              colors={["#9c9c9c", "#eab308", "#000000"]}
              animationSpeed={8}
              direction="horizontal"
              yoyo
              pauseOnHover={false}
              showBorder={false}
              className="!m-0 !max-w-2xl !w-full !justify-start !rounded-none !cursor-default !backdrop-blur-none !shadow-none !overflow-visible"
            >
              <h1 className="font-headline font-semibold text-display-2xl leading-[1.05] tracking-tight max-w-2xl pb-1">
                The frame that earned its wings.
              </h1>
            </GradientText>
          ) : (
            <h1
              aria-hidden="true"
              className="font-headline font-semibold text-black text-display-2xl leading-[1.05] tracking-tight max-w-2xl pb-1 opacity-0"
            >
              The frame that earned its wings.
            </h1>
          )}
          <p className="font-body text-gray-600 text-lg mt-5 max-w-md">
            Hand-assembled aviation shadow-box frames. Nine liveries, built to
            order in Dubai.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-primary-deep transition-colors"
            >
              <WhatsAppIcon size={18} />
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
          className="relative w-full lg:w-1/2 h-[46vh] lg:h-[78vh] flex items-center justify-center"
        >
          <div className="w-full max-w-[560px] aspect-square">
            <Stack
              cards={stackCards}
              randomRotation
              sendToBackOnClick
              sensitivity={150}
              autoplay
              autoplayDelay={2800}
              pauseOnHover
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
