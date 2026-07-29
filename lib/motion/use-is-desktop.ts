"use client";

import { useEffect, useState } from "react";

/**
 * Heavy pinned/scrubbed sections are a desktop-hover-class indulgence —
 * on small viewports they cost more (janky scroll-jacking on touch,
 * layout thrash) than they add. Sections should check this and fall back
 * to a simpler stacked layout with ordinary reveal animation below the
 * threshold, per the "intentional mobile layouts, not shrunk desktop"
 * requirement.
 */
export function useIsDesktop(breakpointPx = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpointPx]);

  return isDesktop;
}
