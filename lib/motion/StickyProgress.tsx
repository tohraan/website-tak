"use client";

import { useRef, type ReactNode } from "react";
import { useScroll, type MotionValue } from "framer-motion";

/**
 * The core "pin and scrub" primitive used across the cinematic sections.
 *
 * A tall wrapper (heightVh) scrolls normally; a `position: sticky` inner
 * frame stays pinned to the viewport for that entire scroll distance.
 * `progress` is a Framer Motion value from 0->1 across that distance,
 * driving whatever transforms the section needs (scale, clip-path, x, etc).
 *
 * Deliberately uses native `sticky` rather than GSAP's pin:true — it's one
 * less thing to keep in sync with Lenis, and Framer's useScroll already
 * gives smooth, resize-safe progress tracking.
 */
export function StickyProgress({
  heightVh = 300,
  className,
  children,
}: {
  heightVh?: number;
  className?: string;
  children: (progress: MotionValue<number>) => ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className ?? ""}`}
      style={{ height: `${heightVh}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {children(scrollYProgress)}
      </div>
    </div>
  );
}
