"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useIsDesktop } from "@/lib/motion/use-is-desktop";

const STEPS = [
  {
    phase: "Phase 01",
    title: "You Reach Out",
    body: "Most conversations start on Instagram and move to WhatsApp. We reply fast — usually inside 15 minutes — and walk you through whether you want the standard piece or a customized one.",
  },
  {
    phase: "Phase 02",
    title: "A Deposit Secures It",
    body: "A 50 AED deposit starts production. From there we source the specific die-cast model from a local Dubai supplier and design your plaque in Canva if you've asked for customization.",
  },
  {
    phase: "Phase 03",
    title: "Hand Assembly",
    body: "Every frame is assembled by hand — the model mounted, the plaque set behind it, the whole thing built and checked before it's ever photographed for you.",
  },
  {
    phase: "Phase 04",
    title: "You Approve, Then It Ships",
    body: "We send photos of the finished piece before anything ships. Pay the remaining balance, and it's couriered at cost or ready for self-collection in Dubai.",
  },
];

function ProcessDesktop() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.max(0, Math.min(STEPS.length - 1, Math.floor(latest * STEPS.length)));
    setActive((prev) => (prev !== idx ? idx : prev));
  });

  const step = STEPS[active];

  return (
    <div
      id="process"
      ref={wrapperRef}
      className="relative bg-on-background grain-overlay scroll-mt-20"
      style={{ height: `${STEPS.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full flex items-center px-margin-desktop overflow-hidden">
        <div className="max-w-[1280px] mx-auto w-full grid grid-cols-12 gap-12 items-center">
          <div className="col-span-4">
            <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-white/50 block mb-6">
              How It&apos;s Made
            </span>
            <div className="flex gap-2">
              {STEPS.map((s, i) => (
                <div key={s.phase} className="h-[2px] flex-1 bg-white/15 overflow-hidden">
                  <motion.div
                    className="h-full bg-primary-container"
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    style={{ transformOrigin: "left" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-data-mono text-primary-container text-lg block mb-4">
                  {step.phase}
                </span>
                <h3 className="font-headline font-black text-display-lg uppercase text-white leading-none mb-6">
                  {step.title}
                </h3>
                <p className="font-body text-xl text-white/60 max-w-lg">{step.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessMobile() {
  return (
    <div id="process" className="bg-on-background grain-overlay py-20 px-margin-mobile scroll-mt-20">
      <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-white/50 block mb-10">
        How It&apos;s Made
      </span>
      <div className="space-y-12">
        {STEPS.map((step) => (
          <div key={step.phase}>
            <span className="font-data-mono text-primary-container block mb-3">{step.phase}</span>
            <h3 className="font-headline font-bold text-2xl uppercase text-white mb-3">
              {step.title}
            </h3>
            <p className="font-body text-white/60 text-lg">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StoryProcess() {
  const isDesktop = useIsDesktop();
  return isDesktop ? <ProcessDesktop /> : <ProcessMobile />;
}
