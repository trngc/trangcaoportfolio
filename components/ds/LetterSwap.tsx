"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useInView } from "motion/react";

export type LetterSwapSpring = { damping: number; stiffness: number };

export type LetterSwapProps = {
  text: string;
  /** "view" plays once when it scrolls into view; "hover" plays on each hover. */
  trigger: "view" | "hover";
  /** Seconds between characters, from the first. */
  stagger?: number;
  spring?: LetterSwapSpring;
};

/** Display type: big boxes, so a slower stagger and a softer spring read well. */
export const DISPLAY_SWAP = { stagger: 0.03, spring: { damping: 25, stiffness: 160 } };
/**
 * Mono at label size. The boxes are only a few pixels deep, so both faces are
 * legible at once and a slow turn reads as doubled text rather than motion: the
 * whole line has to be through it quickly. Tighter stagger, much stiffer spring,
 * damped enough not to wobble — the display values take ~0.75s here, this ~0.4s.
 */
export const MONO_SWAP = { stagger: 0.015, spring: { damping: 26, stiffness: 420 } };

// Reduced motion is read through the store so the server and the first client render
// agree: the server says "reduced", which renders the plain string and no spans.
const motionQuery = () => matchMedia("(prefers-reduced-motion: reduce)");
function subscribe(notify: () => void) {
  const m = motionQuery();
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
}
const prefersReduced = () => motionQuery().matches;
const reducedOnServer = () => true;

/**
 * Each character becomes a shallow 3D box with the same glyph on the front and top
 * faces. The box turns a quarter of the way round, so the top face lands where the
 * front was — a swap, not a flip, because both faces are the same letter.
 *
 * The element around this carries the accessible name — give it `aria-label` with
 * the plain string — because these spans are decoration and are hidden from
 * assistive technology.
 *
 * <h2 aria-label="[ SELECTED WORK ]"><LetterSwap text="[ SELECTED WORK ]" trigger="view" /></h2>
 */
export default function LetterSwap({
  text, trigger, stagger = DISPLAY_SWAP.stagger, spring = DISPLAY_SWAP.spring
}: LetterSwapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [hovers, setHovers] = useState(0);
  const reduced = useSyncExternalStore(subscribe, prefersReduced, reducedOnServer);

  // Each turn is another quarter: the faces are identical, so repeated hovers keep
  // swapping in the same direction instead of snapping back.
  const turns = (trigger === "view" && inView ? 1 : 0) + hovers;

  let n = 0;   // character index across the whole line, so the stagger runs unbroken
  return (
    // The wrapper is always here, ref and all: it is what useInView watches, and it
    // has to exist from the first render for the observer to attach to it.
    <span
      className="fd-swap"
      ref={ref}
      aria-hidden={reduced ? undefined : "true"}
      onPointerEnter={!reduced && trigger === "hover" ? () => setHovers(h => h + 1) : undefined}
    >
      {reduced ? text : text.split(" ").map((word, w) => (
        <span className="fd-swap__word" key={w}>
          {w > 0 && <span className="fd-swap__space"> </span>}
          {[...word].map(ch => {
            const delay = n++ * stagger;
            return (
              <span className="fd-swap__box" key={delay}>
                <span className="fd-swap__depth">
                  <motion.span
                    className="fd-swap__turn"
                    animate={{ rotateX: -90 * turns }}
                    transition={{ type: "spring", ...spring, delay }}
                  >
                    <span className="fd-swap__face fd-swap__face--front">{ch}</span>
                    <span className="fd-swap__face fd-swap__face--top">{ch}</span>
                  </motion.span>
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
