"use client";

import { Children, useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

export type ArcCarouselProps = Omit<HTMLAttributes<HTMLUListElement>, "children"> & {
  /** The chord — the straight line between the arc's ends — as a share of the container width. */
  chordRatio?: number;
  /** How high the apex sits above that chord, in pixels. Small rise, wide sweep. */
  rise: number;
  /**
   * Where the apex sits, in pixels from the top of the container. Clamped to keep
   * the cards inside. Defaults to half a card, which puts the apex card's top edge
   * against the container's top.
   */
  apexY?: number;
  /** Seconds for one item to travel the whole arc. */
  duration: number;
  /** Below this container width the arc gives up and the items stack in a column. */
  stackBelow?: number;
  /** Hovering an item stops the clock where it is. */
  pauseOnHover?: boolean;
  children: ReactNode;
};

/** Items fade through this much of the arc at each end, so nothing pops in or out. */
const FADE = 0.1;
/** Phases sampled when checking whether items can ever touch. */
const SWEEP = 32;
/** Breathing room kept below the lowest card. */
const FLOOR = 8;

/**
 * A conveyor along an arc: items enter at one end, travel it evenly spaced, leave at
 * the other, and come round again. Unlike a ring of items rotating as one, each item
 * is placed independently from its own progress, so an open arc works.
 *
 * The arc is described the way you see it — a chord and a rise — and the radius
 * follows from them:
 *
 *   radius = (chord² / 4 + rise²) / (2 · rise)
 *   theta  = asin((chord / 2) / radius)      // half-angle; the arc is 2·theta
 *
 * so a wide chord over a small rise is a long shallow sweep rather than a half
 * circle. Motion runs in one rAF loop writing transforms through refs — never React
 * state. The arc positions items; it never turns them, so labels stay upright.
 *
 * <ArcCarousel chordRatio={1} rise={135} apexY={370} duration={27}>{links}</ArcCarousel>
 */
export default function ArcCarousel({
  chordRatio = 1, rise, apexY, duration, stackBelow = 0, pauseOnHover = true, children, className, ...rest
}: ArcCarouselProps) {
  const rootRef = useRef<HTMLUListElement>(null);
  const slots = useRef<(HTMLLIElement | null)[]>([]);
  const elapsed = useRef(0);
  const paused = useRef(false);
  const hovered = useRef<number | null>(null);
  const focused = useRef<number | null>(null);

  const items = Children.toArray(children);
  const count = items.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !count) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    let radius = 0, theta = 0, cx = 0, cy = 0, stacked = false;

    const at = (p: number) => {
      const a = -theta + p * 2 * theta;
      return { x: cx + radius * Math.sin(a), y: cy - radius * Math.cos(a) };
    };

    const fit = () => {
      const w = Math.max(0, ...slots.current.map(s => s?.offsetWidth ?? 0));
      const h = Math.max(0, ...slots.current.map(s => s?.offsetHeight ?? 0));
      const width = root.clientWidth;
      const chord = width * chordRatio;

      radius = (chord * chord / 4 + rise * rise) / (2 * rise);
      theta = Math.asin(Math.min(1, (chord / 2) / radius));
      cx = width / 2;

      // The apex sits where it was asked to, unless that would push the lowest card
      // out of the container: the ends hang `rise` below the apex.
      const room = root.clientHeight;
      const highest = h / 2;
      const lowest = room - rise - h / 2 - FLOOR;
      const wanted = apexY ?? highest;
      const apex = Math.min(Math.max(wanted, highest), Math.max(highest, lowest));
      cy = apex + radius;

      // Boxes only overlap when they are close on both axes: test exactly that,
      // everywhere on the arc, rather than assuming the worst case.
      let clear = lowest >= highest && width >= stackBelow;
      for (let s = 0; s < SWEEP && clear; s++) {
        const base = s / SWEEP;
        for (let i = 0; i < count; i++) {
          const A = at((base + i / count) % 1), B = at((base + (i + 1) / count) % 1);
          if (Math.abs(A.x - B.x) < w && Math.abs(A.y - B.y) < h) { clear = false; break; }
        }
      }
      stacked = !clear;
      root.classList.toggle("fd-arc--stacked", stacked);
      root.style.setProperty("--fd-arc-h", `${Math.round(apex + rise + h / 2 + FLOOR)}px`);
      if (stacked) for (const s of slots.current) {
        if (!s) continue;
        s.style.transform = ""; s.style.opacity = ""; s.style.pointerEvents = "";
      }
    };

    const place = (i: number, p: number, fade: number) => {
      const slot = slots.current[i];
      if (!slot) return;
      const { x, y } = at(p);
      slot.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      // A focused item is never dimmed: it has to be visible where the focus ring is.
      slot.style.opacity = String(focused.current === i ? 1 : fade);
      slot.style.pointerEvents = fade < .05 && focused.current !== i ? "none" : "";
    };

    // Reduced motion: no clock, no loop. Evenly spaced, inset from both ends so the
    // fade never hides one, and left there.
    const still = () => { fit(); if (stacked) return; for (let i = 0; i < count; i++) place(i, (i + .5) / count, 1); };

    let raf = 0, last = 0;
    const frame = (now: number) => {
      const dt = Math.min(.1, (now - last) / 1000);     // a backgrounded tab must not jump
      last = now;
      if (stacked) { raf = requestAnimationFrame(frame); return; }
      if (!paused.current) elapsed.current += dt;
      const t = elapsed.current / duration;
      for (let i = 0; i < count; i++) {
        const p = ((t + i / count) % 1 + 1) % 1;
        place(i, p, Math.max(0, Math.min(1, Math.min(p, 1 - p) / FADE)));
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduced.matches) { still(); return; }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const restart = () => { cancelAnimationFrame(raf); raf = 0; start(); };

    fit();
    start();

    // Resizing re-measures, at most once per frame.
    let queued = 0;
    const remeasure = () => {
      if (queued) return;
      queued = requestAnimationFrame(() => { queued = 0; fit(); if (reduced.matches) still(); });
    };
    const ro = new ResizeObserver(remeasure);
    ro.observe(root);
    for (const s of slots.current) if (s) ro.observe(s);
    addEventListener("resize", remeasure);
    reduced.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(raf);
      if (queued) cancelAnimationFrame(queued);
      ro.disconnect();
      removeEventListener("resize", remeasure);
      reduced.removeEventListener("change", restart);
    };
  }, [chordRatio, rise, apexY, duration, stackBelow, count]);

  const hold = (i: number | null, why: "hover" | "focus") => {
    if (why === "hover") { if (!pauseOnHover) return; hovered.current = i; }
    else focused.current = i;
    paused.current = hovered.current !== null || focused.current !== null;
  };

  return (
    <ul className={className ? `fd-arc ${className}` : "fd-arc"} ref={rootRef} {...rest}>
      {items.map((child, i) => (
        <li
          key={i}
          className="fd-arc__slot"
          ref={el => { slots.current[i] = el; }}
          onPointerEnter={() => hold(i, "hover")}
          onPointerLeave={() => hold(null, "hover")}
          onFocus={() => hold(i, "focus")}
          onBlur={() => hold(null, "focus")}
        >
          <div className="fd-arc__item">{child}</div>
        </li>
      ))}
    </ul>
  );
}
