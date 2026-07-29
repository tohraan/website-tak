"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useInViewOnce } from "./useInViewOnce";

const maskVariants: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  show: { clipPath: "inset(0% 0 0 0)" },
};

/**
 * Large editorial text/media reveal: a clip-path wipe from bottom to fully
 * visible, rather than a plain opacity fade — used for headlines and
 * full-bleed imagery where the entrance itself should feel considered.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  duration = 1.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.2);
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={maskVariants}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Word-by-word reveal for hero-scale headlines (line/word granularity per
 * ANIMATION_INTERACTION.md's original guidance — kept because it's still
 * the right call for headline-scale text, just now bigger and bolder). */
export function WordReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.05,
  active = true,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  active?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top mr-[0.28em]">
          <motion.span
            initial={{ y: "110%" }}
            animate={active ? { y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${wordClassName ?? ""}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
