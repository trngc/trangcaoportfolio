"use client";

import { useEffect, useState } from "react";
import Highlight, { type HighlightTint } from "./Highlight";

export type CyclingPhraseProps = {
  /** 0–1. Drives which word shows. Leave it out to advance on a timer instead. */
  value?: number;
  words: string[];
  /** Tint per word, by index. Missing entries fall back to neon. */
  tints?: HighlightTint[];
  /** Milliseconds between words when there is no `value`. */
  interval?: number;
};

/**
 * A phrase that steps through a list as a 0–1 value moves. Feed it whatever
 * drives the page — drag pressure, scroll progress, a timer.
 *
 * <CyclingPhrase value={pressure} words={["startups", "non-profits"]} />
 *
 * With no `value`, it advances on its own every `interval` ms.
 */
export default function CyclingPhrase({ value, words, tints = [], interval = 2600 }: CyclingPhraseProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (value != null) return;
    const id = setInterval(() => setTick(n => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [value, words.length, interval]);

  const i = value != null
    ? Math.min(words.length - 1, Math.max(0, Math.floor(value * words.length)))
    : tick % words.length;

  // Keyed by word, so each change mounts a fresh span and the swap-in plays once.
  return <Highlight key={i} tint={tints[i] || "neon"} entering>{words[i]}</Highlight>;
}
