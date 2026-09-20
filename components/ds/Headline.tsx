import type { HTMLAttributes, ReactNode } from "react";
import LetterSwap from "./LetterSwap";

export type HeadlineTag = "h1" | "h2" | "h3" | "p" | "div";
/** "swap" turns each character on a 3D box so an identical back face takes its place. */
export type HeadlineAnimate = "none" | "swap";
/** When the swap plays: once on scrolling into view, or on each hover. */
export type HeadlineTrigger = "view" | "hover";

export type HeadlineProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
  /** The element to render. Defaults to h1 — there is one of these per page. */
  as?: HeadlineTag;
  animate?: HeadlineAnimate;
  trigger?: HeadlineTrigger;
};

/**
 * The one piece of display type on a page. Keep it under about eleven
 * characters per line — the tracking is tight enough that longer lines stop
 * holding together.
 *
 * <Headline>Crafting digital experiences.</Headline>
 * <Headline animate="swap">Work</Headline>
 *
 * `animate="swap"` needs plain text: with anything else it renders unanimated, since
 * it has to split the string and give the heading its accessible name.
 */
export default function Headline({
  children, as: Tag = "h1", animate = "none", trigger = "view", className, ...rest
}: HeadlineProps) {
  const swap = animate === "swap" && typeof children === "string";
  const cls = ["fd-headline", swap ? "fd-headline--swap" : "", className].filter(Boolean).join(" ");

  if (swap) {
    return (
      <Tag className={cls} aria-label={children as string} {...rest}>
        <LetterSwap text={children as string} trigger={trigger} />
      </Tag>
    );
  }
  return <Tag className={cls} {...rest}>{children}</Tag>;
}
