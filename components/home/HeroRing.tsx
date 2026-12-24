"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { RING } from "@/content/ring";
import { createRing, type Ring } from "./ring";
import s from "./HeroRing.module.css";

/** Idle speed, in radians per second: one turn takes about 45 seconds. */
const SPEED = -0.14;
/** Movement in pixels before a press counts as a spin instead of a click. */
const SLOP = 6;

/**
 * Drag or flick to spin, click a card to open it. The canvas is decoration for
 * assistive tech: the same links are in a visually hidden list, and focusing one
 * turns its card to the front.
 */
export default function HeroRing() {
  const router = useRouter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<Ring | null>(null);
  const press = useRef<{ id: number; x: number; startX: number; moved: boolean } | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    ring.current = createRing(canvas.current!, {
      images: RING.map(card => card.file),
      headline: document.getElementById("hero-name"),
      footer: document.getElementById("hero-lead"),
      speed: still ? 0 : SPEED,
      onHover: setActive
    });
    return () => { ring.current?.destroy(); ring.current = null; };
  }, []);

  const local = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top] as const;
  };

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    press.current = { id: e.pointerId, x: e.clientX, startX: e.clientX, moved: false };
  };

  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) {
      if (e.pointerType === "mouse") ring.current?.setPointer(...local(e));
      return;
    }
    if (!p.moved) {
      if (Math.abs(e.clientX - p.startX) < SLOP) return;
      p.moved = true;
      p.x = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
      ring.current?.setDragging(true);
    }
    ring.current?.dragBy(e.clientX - p.x);
    p.x = e.clientX;
  };

  const release = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    delete e.currentTarget.dataset.dragging;
    if (p.moved) { ring.current?.setDragging(false); return; }
    if (e.type !== "pointerup") return;
    const index = ring.current?.hit(...local(e)) ?? null;
    if (index !== null) router.push(RING[index].href);
  };

  return (
    <>
      <canvas
        ref={canvas}
        className={s.canvas}
        data-cursor={active === null ? "drag" : "view"}
        aria-hidden="true"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={() => ring.current?.clearPointer()}
      />
      <p className={s.caption} data-idle={active === null || undefined} aria-hidden="true">{active === null ? "Drag to spin" : `${RING[active].label} →`}</p>
      <ul className="sr-only">
        {RING.map((card, i) => (
          <li key={card.file}>
            <Link
              href={card.href}
              onFocus={() => { ring.current?.bringToFront(i); setActive(i); }}
              onBlur={() => { ring.current?.setDragging(false); setActive(null); }}
            >
              {card.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
