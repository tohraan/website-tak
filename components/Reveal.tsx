"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { forwardRef, type ReactNode, type Ref } from "react";
import { useInViewOnce } from "@/lib/motion/useInViewOnce";

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") ref(node);
      else (ref as { current: T | null }).current = node;
    }
  };
}

// ANIMATION_INTERACTION.md Section 3: fade 0->1 + translateY 20-40px as
// elements cross up the viewport, finite (no idle loop), children staggered
// 80-120ms apart rather than popping in at once.
//
// The numbers passed to useInViewOnce are the viewport line the element's TOP
// has to cross, not a fraction of the element — see that hook for why a
// fraction-of-element threshold made tall card grids reveal hundreds of
// pixels late. A group starts fractionally lower (0.92) than a lone element
// (0.88) so its first card lands where a lone element would.
//
// Under `prefers-reduced-motion` every one of these renders in its final
// state immediately. This is not just politeness: the hidden variant is
// `opacity: 0`, so a reduced-motion visitor who never triggers the reveal
// is looking at an empty page, not a still one.

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 1, 0.3, 1] } },
};

const itemVariantsScale: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.2, 1, 0.3, 1] },
  },
};

export function Reveal({
  children,
  className,
  scale = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  scale?: boolean;
  delay?: number;
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.88);
  const still = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={still ? "show" : "hidden"}
      animate={still || inView ? "show" : "hidden"}
      variants={scale ? itemVariantsScale : itemVariants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export const RevealGroup = forwardRef<
  HTMLDivElement,
  {
    children: ReactNode;
    className?: string;
    staggerMs?: number;
  }
>(function RevealGroup({ children, className, staggerMs = 100 }, forwardedRef) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.92);
  const still = useReducedMotion();
  return (
    <motion.div
      ref={mergeRefs(ref, forwardedRef)}
      className={className}
      initial={still ? "show" : "hidden"}
      animate={still || inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: still ? 0 : staggerMs / 1000 } },
      }}
    >
      {children}
    </motion.div>
  );
});

export function RevealItem({
  children,
  className,
  scale = false,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  scale?: boolean;
  [key: `data-${string}`]: string | boolean | undefined;
}) {
  return (
    <motion.div className={className} variants={scale ? itemVariantsScale : itemVariants} {...rest}>
      {children}
    </motion.div>
  );
}
