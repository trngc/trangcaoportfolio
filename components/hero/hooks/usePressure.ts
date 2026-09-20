import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

export const INPUT = {
  travel: 0.45,        // drag distance for full pressure, as a share of sheet width
  smoothing: 0.18      // lower = softer
};

export type Pressure = {
  /** Smoothed value the animation draws. Never React state: it changes every frame. */
  pressureRef: RefObject<number>;
  /** Where the input wants it. Holds wherever you let go. */
  targetRef: RefObject<number>;
  /** True while a drag or a pinch is in progress — for the readout. */
  holdingRef: RefObject<boolean>;
  /** True only while the pointer is down on the sheet. Re-renders: the cursor label reads it. */
  isDragging: boolean;
  /** Advance the smoothing one frame and return the new pressure. */
  step: () => number;
};

type Drag = { x: number; y: number; ax: number; ay: number; pressure: number; travel: number };

/**
 * Press the sheet and pull toward its centre to crumple it; drag back out to flatten.
 * Trackpad pinch works too. Bound to the sheet only, so the rest of the page is
 * ordinary page.
 */
export function usePressure(stageRef: RefObject<HTMLElement | null>): Pressure {
  const pressureRef = useRef(0);
  const targetRef = useRef(0);
  const holdingRef = useRef(false);
  const dragRef = useRef<Drag | null>(null);
  const reducedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => { reducedRef.current = m.matches; };
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let pinchTimer: ReturnType<typeof setTimeout> | undefined;

    // The axis is fixed at the moment of the press: from where you grabbed, toward the
    // centre of the sheet. Every later movement is projected onto it. Measuring raw
    // distance-to-centre instead would give almost no travel when you grab near the
    // middle, which is exactly where people grab.
    const down = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const c = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
      let ax = c.x - e.clientX, ay = c.y - e.clientY;
      const len = Math.hypot(ax, ay);
      if (len < 1) { ax = -1; ay = 0; } else { ax /= len; ay /= len; }
      dragRef.current = { x: e.clientX, y: e.clientY, ax, ay, pressure: targetRef.current, travel: c.w * INPUT.travel };
      holdingRef.current = true;
      setIsDragging(true);
      document.body.classList.add("hero-grabbing");
      stage.setPointerCapture(e.pointerId);
    };

    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const moved = (e.clientX - d.x) * d.ax + (e.clientY - d.y) * d.ay;
      targetRef.current = Math.min(1, Math.max(0, d.pressure + moved / d.travel));
    };

    const letGo = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      holdingRef.current = false;
      setIsDragging(false);
      document.body.classList.remove("hero-grabbing");
    };

    // trackpad pinch arrives as a ctrl-modified wheel event
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      targetRef.current = Math.min(1, Math.max(0, targetRef.current + e.deltaY * 0.012));
      holdingRef.current = true;
      clearTimeout(pinchTimer);
      pinchTimer = setTimeout(() => { holdingRef.current = false; }, 260);
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", letGo);
    stage.addEventListener("pointercancel", letGo);
    stage.addEventListener("wheel", wheel, { passive: false });
    return () => {
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", letGo);
      stage.removeEventListener("pointercancel", letGo);
      stage.removeEventListener("wheel", wheel);
      clearTimeout(pinchTimer);
      document.body.classList.remove("hero-grabbing");
    };
  }, [stageRef]);

  // Reduced motion takes the easing out: the sheet sits exactly where the drag puts it.
  const step = useCallback(() => {
    const smoothing = reducedRef.current ? 1 : INPUT.smoothing;
    pressureRef.current += (targetRef.current - pressureRef.current) * smoothing;
    return pressureRef.current;
  }, []);

  return { pressureRef, targetRef, holdingRef, isDragging, step };
}
