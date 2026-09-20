import type { HTMLAttributes, ReactNode } from "react";

export type HighlightTint = "neon" | "violet";

export type HighlightProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tint?: HighlightTint;
  /** Plays the swap-in animation. CyclingPhrase sets this when the word changes. */
  entering?: boolean;
};

/**
 * Inline accent. Marks the part of a sentence that changes, or that the reader
 * is meant to act on. Two tints only; anything else dilutes the signal.
 *
 * <Highlight>startups</Highlight>
 * <Highlight tint="violet">AI tools</Highlight>
 */
export default function Highlight({ children, tint = "neon", entering = false, ...rest }: HighlightProps) {
  const cls = [
    "fd-highlight",
    tint === "violet" ? "fd-highlight--violet" : "",
    entering ? "fd-highlight--enter" : ""
  ].filter(Boolean).join(" ");
  return <span className={cls} {...rest}>{children}</span>;
}
