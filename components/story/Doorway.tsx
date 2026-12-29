"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

let entered: (() => void) | null = null;
/** Called by a room when it is drawn. */
export const roomIsUp = () => { entered?.(); entered = null; };

/** The link through the doorway. Where the browser can, the screen in the doorway grows into the one in the next room. */
export default function Doorway({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    const root = document.documentElement;
    const door = event.currentTarget;
    // What is carried over: the frame with its screen, and the visitor.
    const name = (on: boolean, find: (part: string) => HTMLElement | null) =>
      ["mac", "her"].forEach(part => find(part)?.style.setProperty("view-transition-name", on ? part : "none"));
    const here = (part: string) => door.querySelector<HTMLElement>(`[data-through="${part}"]`);
    const there = (part: string) => document.querySelector<HTMLElement>(`[data-part="${part === "her" ? "person" : part}"]`);
    name(true, here);
    root.dataset.through = "";
    const passage = document.startViewTransition(async () => {
      const up = new Promise<void>(done => { entered = done; setTimeout(done, 3000); });
      router.push(href);
      await up;
      name(false, here);
      scrollTo({ top: 0, behavior: "instant" });
      name(true, there);
    });
    passage.finished.finally(() => {
      delete root.dataset.through;
      name(false, there);
    });
  };
  return <Link href={href} className={className} onClick={go}>{children}</Link>;
}
