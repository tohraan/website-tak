"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fires once, when the top of an element crosses a line near the bottom of
 * the viewport.
 *
 * The trigger is a LINE, not a fraction of the element. The previous version
 * asked IntersectionObserver for `{ threshold }` — the fraction of the
 * *target* that must be visible — which quietly breaks for anything taller
 * than the viewport. A 4000px catalogue grid in a 900px window can never be
 * more than ~22% visible, so at a 0.15 threshold it did not reveal until the
 * reader had already scrolled 600px into it: the first two rows of cards
 * scrolled past while still invisible, and then the whole group staggered in
 * at once, well below where it should have started. That is the stagger
 * "glitch" — the grid's height, not the scroll speed, decided when it fired.
 *
 * Anchoring to the element's top instead makes the reveal behave identically
 * for a one-line heading and a thirty-card grid.
 *
 * Framer Motion's own `whileInView` is not used here: it never fires for
 * elements already inside the viewport at mount, so hero-level content stays
 * stuck at its `initial` state forever. The mount-time check below covers
 * that case directly.
 *
 * @param revealAt Fraction of viewport height at which the element's top
 *   triggers the reveal. 0.85 means "when the top rises above the lowest 15%
 *   of the screen".
 */
export function useInViewOnce<T extends HTMLElement>(revealAt = 0.85) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const vh = window.innerHeight || document.documentElement.clientHeight;

    // Already at or above the trigger line at mount — reveal without waiting
    // for an observer callback that may never come.
    if (el.getBoundingClientRect().top < vh * revealAt) {
      setInView(true);
      return;
    }

    // Pull the root's bottom edge up to the trigger line, then fire on any
    // intersection at all. `threshold: 0` keeps the element's own height out
    // of the decision entirely.
    const bottomInset = -Math.round((1 - revealAt) * 100);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: `0px 0px ${bottomInset}% 0px`, threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealAt]);

  return { ref, inView };
}
