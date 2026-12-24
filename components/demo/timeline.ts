"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Timeline = {
  /** Current step, counting from 0. */
  step: number;
  /** Counts full loops, handy as a React key to restart typed text. */
  loop: number;
  playing: boolean;
  toggle: () => void;
  ref: React.RefObject<HTMLDivElement | null>;
};

/**
 * Plays a demo as a list of steps, each with a duration in ms, and loops.
 * It only runs while the demo is on screen. With reduced motion it rests on
 * the last step, which every demo designs as its finished picture.
 */
export function useTimeline(durations: readonly number[]): Timeline {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState({ step: 0, loop: 0 });
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  const last = durations.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: .25 });
    observer.observe(el);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (!still.matches) return;
      setPaused(true);
      setState({ step: last, loop: 0 });
    };
    settle();
    still.addEventListener("change", settle);
    return () => { observer.disconnect(); still.removeEventListener("change", settle); };
  }, [last]);

  const playing = seen && !paused;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setState(({ step, loop }) => step === last ? { step: 0, loop: loop + 1 } : { step: step + 1, loop });
    }, durations[state.step]);
    return () => clearTimeout(timer);
  }, [playing, state, durations, last]);

  const toggle = useCallback(() => setPaused(value => !value), []);
  return { ...state, playing: !paused, toggle, ref };
}
