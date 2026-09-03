"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePreloaderMarkReady } from "@/lib/preloader-context";

const SESSION_KEY = "tak-preloader-shown";
const EXIT_MS = 500;
// Safety net in case the video's `ended` event never fires (slow network,
// autoplay quietly blocked, etc.) — the trimmed+2x clip runs ~3.1s.
const MAX_WAIT_MS = 5500;

/** Apple's phone/tablet split, matching `--breakpoint-md`. */
const MOBILE_QUERY = "(max-width: 734px)";

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Does this visitor look like they are paying for, or waiting on, every byte?
 * Save-Data is an explicit request; 2g/3g is the browser's own read of the
 * link. Either one means a splash video is the wrong thing to spend the
 * first second of the page on.
 */
function onACarefulConnection() {
  const c = (navigator as Navigator & { connection?: Connection }).connection;
  if (!c) return false;
  if (c.saveData) return true;
  return c.effectiveType === "slow-2g" || c.effectiveType === "2g" || c.effectiveType === "3g";
}

export function Preloader() {
  const markReady = usePreloaderMarkReady();
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState<boolean | null>(null);
  // Which encode to fetch. Decided on the client, after mount, so the markup
  // the server sent never contains a <video> the visitor will not use —
  // and so the decision cannot desync between server and client.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const alreadyShown =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1";
    setIsMobile(window.matchMedia(MOBILE_QUERY).matches);
    setSkip(
      Boolean(alreadyShown) ||
        Boolean(prefersReducedMotion) ||
        onACarefulConnection()
    );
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
      className="fixed inset-0 z-[10000] bg-black"
      initial={{ y: 0 }}
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: EXIT_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
    >
      <video
        ref={videoRef}
        // Phones get an 854x480 encode — 59KB against the desktop file's
        // 980KB. The master is 1920x1080 at 2.5Mbps, which is a megabyte
        // spent before a phone has painted a single word of the site, to
        // fill a screen a fraction of that width.
        src={
          isMobile
            ? "/video/tak-logo-reveal-mobile.mp4"
            : "/video/tak-logo-reveal.mp4"
        }
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        // `object-cover` on a portrait phone crops a 16:9 frame to about a
        // quarter of its width, which throws away most of the animation.
        // Contained and centred on the black ground keeps the whole reveal.
        className="absolute inset-0 w-full h-full object-contain md:object-cover"
      />
    </motion.div>
  );
}
