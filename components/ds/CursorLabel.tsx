"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

export type CursorLabelProps = {
  /** The element the label takes over the pointer for. */
  targetRef: RefObject<HTMLElement | null>;
  /** Wording while hovering. */
  idle: ReactNode;
  /** Wording while `busy` — mid-drag, say. */
  active: ReactNode;
  busy?: boolean;
};

/**
 * Replaces the pointer with a label while it is over `targetRef`, so an
 * interaction that has no visible control can still say what it wants.
 * Pointer devices only — touch has no hover, and gets nothing.
 *
 * <CursorLabel targetRef={stage} idle="Click and drag" active="Keep pulling" busy={dragging} />
 *
 * The target needs `cursor: none` while the label is showing; this sets it.
 */
export default function CursorLabel({ targetRef, idle, active, busy = false }: CursorLabelProps) {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = targetRef?.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const enter = () => { setOn(true); el.style.cursor = "none"; };
    const leave = () => { if (!busy) { setOn(false); el.style.cursor = ""; } };
    const move = (e: PointerEvent) => {
      if (box.current) box.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      removeEventListener("pointermove", move);
      el.style.cursor = "";
    };
  }, [targetRef, busy]);

  return (
    <div ref={box} className={`fd-cursor${on ? " fd-cursor--on" : ""}`} aria-hidden="true">
      <span className="fd-cursor__box">{busy ? active : idle}</span>
    </div>
  );
}
