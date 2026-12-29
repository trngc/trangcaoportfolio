"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Timeline } from "./timeline";
import s from "./Demo.module.css";

export type DemoProps = {
  timeline: Timeline;
  /** What the demo shows, for people who cannot see it. */
  label: string;
  /** Name in the menu bar and on the window. */
  app: string;
  title?: string;
  /** A little more height on phones, for screens with a lot of rows. */
  tall?: boolean;
  /** Extra content on the desktop, under the window. */
  below?: ReactNode;
  /** Where the pretend pointer is: the data-spot of an element inside, or null to hide it. */
  pointer?: string | null;
  press?: boolean;
  children: ReactNode;
};

/**
 * An animated interface, shown whole: a Mac desktop with the app in its window.
 * Desktop and app follow the light or dark theme of the page.
 */
export default function Demo({ timeline, label, app, title = app, tall, below, pointer, press, children }: DemoProps) {
  const { ref, playing, toggle } = timeline;
  return (
    <figure className={s.demo}>
      <div className={s.desktop} ref={ref} data-desktop="">
        <p className="sr-only">{label}</p>
        <div className={s.scene} aria-hidden="true">
          <div className={s.menubar}><b>{app}</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><time>Thu 9:41</time></div>
          <div className={s.window}>
            <div className={s.titlebar}><i /><i /><i /><span>{title}</span></div>
            <div className={s.screen} data-tall={tall ? "" : undefined}>{children}</div>
          </div>
          {below}
          {pointer !== undefined && <Pointer spot={pointer} press={press} />}
        </div>
      </div>
      <div className={s.caption}>
        <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} animation: ${label}`}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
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
        const zoom = a.width / (scene as HTMLElement).offsetWidth || 1; // the opening demo is shown smaller, on the wall
        el.style.translate = `${(b.left - a.left + b.width / 2) / zoom}px ${(b.top - a.top + b.height / 2) / zoom}px`;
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
