import { useCallback, useEffect, type RefObject } from "react";

export type Anchor = 1 | 2 | 3 | 4;
export type CalloutMap = RefObject<Map<Anchor, HTMLElement | null>>;

export type CalloutStackOptions = {
  /** The hero box everything is positioned inside. */
  containerRef: RefObject<HTMLElement | null>;
  /** The stack starts below this. */
  headlineRef: RefObject<HTMLElement | null>;
  /** Left column floor: the callouts stop above this block. */
  floorLeftRef: RefObject<HTMLElement | null>;
  /** Right column floor. */
  floorRightRef: RefObject<HTMLElement | null>;
  callouts: CalloutMap;
};

/**
 * Stacks the callouts at runtime: each column starts under the measured headline
 * and stops above the block below it. The callouts are measured through the refs
 * they register, never found by class.
 */
export function useCalloutStack({ containerRef, headlineRef, floorLeftRef, floorRightRef, callouts }: CalloutStackOptions) {
  const layout = useCallback(() => {
    const container = containerRef.current, headline = headlineRef.current;
    const left = floorLeftRef.current, right = floorRightRef.current;
    if (!container || !headline || !left || !right) return;
    if (innerWidth < 900) return;

    const pr = container.getBoundingClientRect();
    const headBottom = headline.getBoundingClientRect().bottom - pr.top;
    const floorL = left.getBoundingClientRect().top - pr.top - 28;
    const floorR = right.getBoundingClientRect().top - pr.top - 28;

    // Tighten the gap to fit the column before giving up on a callout — hiding one
    // because the stack ran 20px long is worse than sitting them closer together.
    const stack = (anchors: Anchor[], start: number, floor: number) => {
      const els = anchors
        .map(a => callouts.current.get(a))
        .filter((el): el is HTMLElement => !!el && !!el.offsetHeight);
      const total = els.reduce((s, el) => s + el.offsetHeight, 0);
      const gap = els.length > 1
        ? Math.min(40, (floor - start - total) / (els.length - 1))
        : 40;
      let y = start;
      for (const el of els) {
        if (gap < 14 && y + el.offsetHeight > floor) { el.style.visibility = "hidden"; continue; }
        el.style.visibility = "";
        el.style.top = y + "px";
        y += el.offsetHeight + Math.max(gap, 14);
      }
    };

    stack([3, 4], headBottom + 48, floorL);
    stack([1, 2], pr.height * .18, floorR);
  }, [containerRef, headlineRef, floorLeftRef, floorRightRef, callouts]);

  useEffect(() => {
    layout();
    const container = containerRef.current;
    const ro = new ResizeObserver(() => layout());
    if (container) ro.observe(container);
    addEventListener("resize", layout);
    return () => { ro.disconnect(); removeEventListener("resize", layout); };
  }, [layout, containerRef]);

  return { layout };
}
