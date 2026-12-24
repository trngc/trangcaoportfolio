"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Timeline } from "./timeline";
import s from "./Demo.module.css";

export type DemoProps = {
  timeline: Timeline;
  /** What the demo shows, for people who cannot see it. */
  label: string;
  caption?: ReactNode;
  tone?: "light" | "dark" | "photo" | "aurora";
  /** Where the pretend pointer is: the data-spot of an element inside, or null to hide it. */
  pointer?: string | null;
  press?: boolean;
  className?: string;
  children: ReactNode;
};

/** Frame around an animated interface: stage, pretend pointer, caption and a pause button. */
export default function Demo({ timeline, label, caption, tone = "light", pointer, press, className, children }: DemoProps) {
  const { ref, playing, toggle } = timeline;
  return (
    <figure className={s.demo}>
      <div className={s.stage} data-tone={tone} ref={ref}>
        <p className="sr-only">{label}</p>
        <div className={className ? `${s.scene} ${className}` : s.scene} aria-hidden="true">
          {children}
          {pointer !== undefined && <Pointer spot={pointer} press={press} />}
        </div>
      </div>
      <figcaption className={s.caption}>
        <span>{caption}</span>
        <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} animation: ${label}`}>
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}

/** Follows its target for a moment after each move, because the target may still be animating. */
function Pointer({ spot, press }: { spot: string | null; press?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const scene = el?.parentElement;
    if (!el || !scene || !spot) return;
    let frame = 0;
    const start = performance.now();
    const place = (now: number) => {
      const target = scene.querySelector(`[data-spot="${spot}"]`);
      if (target) {
        const a = scene.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        el.style.translate = `${b.left - a.left + b.width / 2}px ${b.top - a.top + b.height / 2}px`;
      }
      if (now - start < 900) frame = requestAnimationFrame(place);
    };
    frame = requestAnimationFrame(place);
    return () => cancelAnimationFrame(frame);
  }, [spot]);

  return (
    <span ref={ref} className={s.pointer} data-shown={spot ? "" : undefined} data-press={press ? "" : undefined}>
      <svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 2.5 17.5 10l-6 1.7L8.300 17.500z" fill="#111" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" /></svg>
    </span>
  );
}

/** Text that types itself while `on`. Remount it (key) to type again. */
export function Typed({ text, on, speed = 32 }: { text: string; on: boolean; speed?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!on) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(text.length));
      return () => cancelAnimationFrame(frame);
    }
    const timer = setInterval(() => setCount(value => {
      if (value >= text.length) clearInterval(timer);
      return Math.min(value + 1, text.length);
    }), speed);
    return () => clearInterval(timer);
  }, [on, text, speed]);

  return (
    <span className={s.typed}>
      {/* The full text holds the space, so nothing moves while it types. */}
      <span className={s.ghost}>{text}</span>
      <span>{on ? text.slice(0, count) : ""}{on && count < text.length && <i className={s.caret} />}</span>
    </span>
  );
}
