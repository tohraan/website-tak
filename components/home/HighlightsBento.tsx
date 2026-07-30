"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { MagicBentoItem } from "@/components/MagicBento";

const MagicBento = dynamic(() => import("@/components/MagicBento"), { ssr: false });

const items: MagicBentoItem[] = [
  { image: "/images/lifestyle/lifestyle-1.jpeg" },
  { image: "/images/lifestyle/lifestyle-2.jpeg" },
  { image: "/images/lifestyle/lifestyle-3.jpeg" },
  { image: "/images/lifestyle/lifestyle-4.jpeg" },
  { image: "/images/lifestyle/lifestyle-5.jpeg" },
  { image: "/images/lifestyle/lifestyle-6.jpeg" },
];

export function HighlightsBento() {
  const router = useRouter();

  return (
    <section className="bg-black px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="mb-10 md:mb-14 flex items-end justify-between flex-wrap gap-4">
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

        <div className="flex justify-center">
          <MagicBento
            items={items}
            textAutoHide={false}
            enableStars
            enableSpotlight
            enableBorderGlow
            enableTilt
            enableMagnetism
            clickEffect
            spotlightRadius={300}
            particleCount={10}
            mediaFit="cover"
            onCardSelect={() => router.push("/our-story#process")}
          />
        </div>
      </div>
    </section>
  );
}
