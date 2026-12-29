"use client";

import { useEffect, type ReactNode } from "react";

/** How long the history was when this page opened, to step over its own section links. */
let depth = 0;

/** Back to the gallery. Someone who came from there returns to the spot they left; anyone else starts at the work. */
export default function AllWork({ className, children }: { className?: string; children: ReactNode }) {
  useEffect(() => { depth ||= history.length; }, []);
  return (
    // A plain link: the gallery is a page of its own, loaded in full.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/#work"
      className={className}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        try { sessionStorage.setItem("exhibition-return", "1"); } catch {} // read by the gallery if it has to load again
        const from = document.referrer && new URL(document.referrer);
        if (!from || from.origin !== location.origin || from.pathname !== "/") return;
        event.preventDefault();
        history.go(depth - history.length - 1);
      }}
    >
      {children}
    </a>
  );
}
