import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { CursorKind } from "@/components/site/Cursor";
import s from "./ProjectCard.module.css";

export type ProjectCardProps = {
  href: string;
  title: string;
  summary: string;
  /** Height of the artwork panel in px: [desktop, phone], as on the Framer site. */
  height: readonly [number, number];
  /** Background the panel fades to on hover. */
  hover?: string;
  /** Resting background, when it is not the usual grey. */
  backdrop?: string;
  /** Label on the custom cursor over the card. */
  cursor?: CursorKind;
  children: ReactNode;
};

/**
 * One featured case study. The artwork inside is laid out in container units
 * (cqw), so it scales with the card and rearranges on hover.
 */
export default function ProjectCard({ href, title, summary, height, hover, backdrop, cursor = "view", children }: ProjectCardProps) {
  return (
    <Link href={href} className={s.card} data-cursor={cursor}>
      <div className={s.art} style={{ "--h": `${height[0]}px`, "--h-phone": `${height[1]}px`, "--hover": hover, background: backdrop } as CSSProperties}>
        {children}
      </div>
      <div className={s.text}>
        <h3 className="t-h2 c-ink">{title}</h3>
        <p className={s.summary}>{summary}</p>
      </div>
    </Link>
  );
}
