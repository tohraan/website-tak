"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const SECTIONS = [
  {
    title: "Sourcing & Materials",
    body: "The frame is an IKEA Sannahed shadow-box. The die-cast model is sourced individually from a local shop in Dubai once your order is placed — we don't hold bulk inventory, so it's built to order, not pulled off a shelf.",
  },
  {
    title: "Customization Options",
    body: "You can change the plaque's background, text, and placement for an extra 50 AED. Everything is designed one order at a time in Canva — just walk us through what you want on WhatsApp.",
  },
  {
    title: "Shipping & Collection",
    body: "We quote you the exact courier cost with no markup — delivery across the UAE typically runs around 20 AED. Prefer to skip it? Self-collection from our Dubai base is available at no extra cost.",
  },
];

export function ProductStory() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-surface-container-low px-margin-mobile md:px-margin-desktop py-20 md:py-32">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="font-headline font-black text-display-md uppercase text-on-surface leading-none">
            The details.
          </h2>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          {SECTIONS.map((section, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={section.title} delay={i * 0.05}>
                <div className="border-b border-outline-variant">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <h3 className="font-headline text-xl md:text-2xl uppercase text-on-surface group-hover:text-primary transition-colors">
                      {section.title}
                    </h3>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="material-symbols-outlined text-on-surface shrink-0 ml-4"
                    >
                      add
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-on-surface-variant font-body text-lg max-w-xl">
                          {section.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
