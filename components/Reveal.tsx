"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// ANIMATION_INTERACTION.md Section 3: fade 0->1 + translateY 20-40px as
// elements cross ~75% up the viewport (amount: 0.25 below), finite (no idle
// loop), children staggered 80-120ms apart rather than popping in at once.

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
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={scale ? itemVariantsScale : itemVariants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({
  children,
  className,
  staggerMs = 100,
}: {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerMs / 1000 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  scale = false,
}: {
  children: ReactNode;
  className?: string;
  scale?: boolean;
}) {
  return (
    <motion.div className={className} variants={scale ? itemVariantsScale : itemVariants}>
      {children}
    </motion.div>
  );
}
