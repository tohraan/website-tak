"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePreloaderMarkReady } from "@/lib/preloader-context";

const SESSION_KEY = "tak-preloader-shown";
const EXIT_MS = 500;
// Safety net in case the video's `ended` event never fires (slow network,
// autoplay quietly blocked, etc.) — the trimmed+2x clip runs ~3.1s.
const MAX_WAIT_MS = 5500;

export function Preloader() {
  const markReady = usePreloaderMarkReady();
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState<boolean | null>(null);

  useEffect(() => {
    const alreadyShown =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1";
    setSkip(Boolean(alreadyShown) || Boolean(prefersReducedMotion));
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (skip === null) return;
    if (skip) {
      markReady();
      setDone(true);
      return;
    }
    window.sessionStorage.setItem(SESSION_KEY, "1");

    const exit = () => {
      setExiting(true);
      setTimeout(() => {
        setDone(true);
        markReady();
      }, EXIT_MS);
    };

    const safety = setTimeout(exit, MAX_WAIT_MS);
    const video = videoRef.current;
    video?.addEventListener("ended", exit);
    video?.play().catch(() => {
      // Autoplay was blocked — don't strand the visitor behind a frozen
      // preloader, just skip straight to the site.
      exit();
    });

    return () => {
      clearTimeout(safety);
      video?.removeEventListener("ended", exit);
    };
  }, [skip, markReady]);

  if (skip === null || skip === true || done) return null;

  return (
    <motion.div
      className="fixed inset-0 z-100 flex items-center justify-center bg-background"
      initial={{ y: 0 }}
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: EXIT_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
    >
      <video
        ref={videoRef}
        src="/video/tak-logo-reveal.mp4"
        muted
        playsInline
        preload="auto"
        className="w-full h-full max-w-[900px] max-h-[70vh] object-contain"
      />
    </motion.div>
  );
}
