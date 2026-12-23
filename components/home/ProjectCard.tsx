"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowUp, Bolt } from "@/components/ui/icons";
import s from "./ProjectCard.module.css";

export type ProjectCardProps = {
  href: string;
  title: string;
  summary: string;
  /** Width / height of the artwork at desktop size. */
  ratio: string;
  /** Background the panel fades to on hover. */
  hover?: string;
  /** "soon" swaps the round arrow cursor for a "Coming soon" chip. */
  cursor?: "arrow" | "soon";
  children: ReactNode;
};

/**
 * One featured case study. The artwork inside is laid out in container units
 * (cqw), so it scales with the card; `.idle` and `.live` layers trade places on
 * hover. The follow cursor is moved straight through CSS variables, not state.
 */
export default function ProjectCard({ href, title, summary, ratio, hover, cursor = "arrow", children }: ProjectCardProps) {
  const art = useRef<HTMLDivElement>(null);

  const follow = (event: PointerEvent) => {
    const el = art.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--x", `${event.clientX - box.left}px`);
    el.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  return (
    <Link href={href} className={s.card} onPointerMove={follow}>
      <div ref={art} className={s.art} style={{ aspectRatio: ratio, "--hover": hover } as CSSProperties}>
        {children}
        <span className={cursor === "soon" ? s.soon : s.cursor} aria-hidden="true">
          {cursor === "soon" ? <><Bolt size={13} /> Coming soon</> : <ArrowUp size={28} />}
        </span>
      </div>
      <div className={s.text}>
        <h3 className="t-h2 c-ink">{title}</h3>
        <p className={s.summary}>{summary}</p>
      </div>
    </Link>
  );
}
