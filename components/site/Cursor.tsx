"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Bolt, Move } from "@/components/ui/icons";
import s from "./Cursor.module.css";

export type CursorKind = "view" | "soon" | "drag";

/**
 * The one custom cursor. Any element with data-cursor="view | soon | drag" gets
 * it, and the system pointer is hidden there and nowhere else (styles/base.css).
 * Plain links and buttons keep the normal hand.
 *
 * Position and label are written straight to the DOM. The zone is read again on
 * every frame, because content can move under a still mouse (the ring, the
 * bookshelf, scrolling).
 */
export default function Cursor() {
  const chip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chip.current!;
    const root = document.documentElement;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    root.dataset.customCursor = "";

    let x = 0;
    let y = 0;
    let frame = 0;

    const read = () => {
      const zone = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-cursor]");
      if (zone) el.dataset.kind = zone.dataset.cursor;
      el.toggleAttribute("data-on", Boolean(zone));
      frame = zone ? requestAnimationFrame(read) : 0;
    };
    const wake = () => { frame ||= requestAnimationFrame(read); };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`;
      wake();
    };
    const press = (e: PointerEvent) => { el.toggleAttribute("data-pressed", e.type === "pointerdown"); };
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      el.removeAttribute("data-on");
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", press);
    addEventListener("pointerup", press);
    addEventListener("pointercancel", press);
    addEventListener("scroll", wake, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      delete root.dataset.customCursor;
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", press);
      removeEventListener("pointercancel", press);
      removeEventListener("scroll", wake);
      root.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={chip} className={s.cursor} aria-hidden="true">
      <span data-for="view">View <ArrowUpRight size={16} /></span>
      <span data-for="soon">Coming soon <Bolt size={16} /></span>
      <span data-for="drag">Drag <Move size={16} /></span>
    </div>
  );
}
