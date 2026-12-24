"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import s from "./Draggable.module.css";

/** Movement in pixels before a press counts as a drag instead of a click. */
const SLOP = 5;

export type DraggableProps = {
  /** Centre of the item: px from the middle of the board, and px from its top. */
  x: number;
  y: number;
  rotate?: number;
  children: ReactNode;
};

/**
 * Pick it up and put it anywhere on the board. The offset is kept in a ref and
 * written to CSS variables, so dragging never re-renders. A real drag swallows
 * the click that follows, so letting go over a link does not open it.
 */
export default function Draggable({ x, y, rotate = 0, children }: DraggableProps) {
  const offset = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; startX: number; startY: number; fromX: number; fromY: number; moved: boolean } | null>(null);
  const swallow = useRef(false);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    swallow.current = false;
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, fromX: offset.current.x, fromY: offset.current.y, moved: false };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < SLOP) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    }
    offset.current = { x: d.fromX + dx, y: d.fromY + dy };
    e.currentTarget.style.setProperty("--dx", `${offset.current.x}px`);
    e.currentTarget.style.setProperty("--dy", `${offset.current.y}px`);
  };

  const up = (e: PointerEvent<HTMLDivElement>) => {
    swallow.current = drag.current?.moved ?? false;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
  };

  return (
    <div
      className={s.item}
      data-cursor="drag"
      style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${rotate}deg` } as CSSProperties}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDragStart={e => e.preventDefault()}
      onClickCapture={e => {
        if (!swallow.current) return;
        swallow.current = false;
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {children}
    </div>
  );
}
