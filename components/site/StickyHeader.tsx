"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Scrolling down this far before the bar gets out of the way. */
const THRESHOLD = 72;
/** Ignore sub-pixel jitter and rubber-banding. */
const DEADZONE = 2;

/**
 * Keeps the bar at the top of the viewport and out of the way: it fades out once you
 * are scrolling down the page, and comes straight back the moment you scroll up.
 *
 * Only the class flips through React. Direction is tracked in refs from scroll
 * position deltas, read once per animation frame. The bar's own content is passed
 * in as children, so it stays a server component.
 */
export default function StickyHeader({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const queued = useRef(false);
  const hiddenNow = useRef(false);

  useEffect(() => {
    lastY.current = Math.max(0, scrollY);

    const read = () => {
      queued.current = false;
      const y = Math.max(0, scrollY);
      const dy = y - lastY.current;
      if (Math.abs(dy) < DEADZONE) return;
      lastY.current = y;
      // Down past the threshold hides it; any upward movement, at any position,
      // brings it back. The top of the page always shows it.
      const next = dy > 0 && y > THRESHOLD;
      if (next !== hiddenNow.current) { hiddenNow.current = next; setHidden(next); }
    };

    const onScroll = () => {
      if (queued.current) return;
      queued.current = true;
      requestAnimationFrame(read);
    };

    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Snapped sections need to clear the bar: publish its height as scroll padding.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty("--site-header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => { ro.disconnect(); root.style.removeProperty("--site-header-h"); };
  }, []);

  return (
    <div className={hidden ? "site-header site-header--hidden" : "site-header"} ref={ref}>
      {children}
    </div>
  );
}
