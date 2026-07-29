"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Framer Motion's `whileInView` never fires for elements that are already
 * inside the viewport at mount time in this app (confirmed by direct
 * testing — elements requiring a genuine scroll-into-view transition
 * animate correctly; elements visible from first paint, like hero
 * headlines, stay stuck at their `initial` state forever). Rather than
 * depend on IntersectionObserver's first callback, this checks the
 * element's actual position immediately on mount and only falls back to
 * an observer for content genuinely below the fold.
 */
export function useInViewOnce<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = el.getBoundingClientRect();
    const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
    const ratio = rect.height > 0 ? visible / rect.height : 0;

    if (ratio >= threshold) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
