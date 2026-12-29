import Link from "next/link";
import type { CSSProperties } from "react";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./ProjectCard.module.css";

export type ProjectCardProps = {
  href: string;
  title: string;
  summary: string;
  /** Wall behind the window: a picture in public/media/walls. */
  wall: "sage" | "lilac" | "clay" | "slate";
  /** The app. With `app`, a title bar with that name is drawn around it; without, the picture is already a whole window. */
  screen: MediaName;
  app?: string;
  /** Which edge of the picture to keep when it is taller than the window. */
  from?: "top" | "bottom";
  alt: string;
};

/** One featured case study: an app window on a plain wall. On hover the window comes a little closer, nothing else. */
export default function ProjectCard({ href, title, summary, wall, screen, app, from = "top", alt }: ProjectCardProps) {
  const walls = { "--light": `url("/media/walls/${wall}-light.webp")` } as CSSProperties;
  return (
    <Link href={href} className={s.card} data-cursor="view">
      <div className={s.art} style={walls}>
        <div className={s.window}>
          {app ? (
            <div className={s.app}>
              <p aria-hidden="true"><i /><i /><i /><span>{app}</span></p>
              <Pic name={screen} alt={alt} style={{ objectPosition: from }} />
            </div>
          ) : (
            <Pic name={screen} alt={alt} />
          )}
        </div>
      </div>
      <div className={s.text}>
        <h3 className="t-h2 c-ink">{title}</h3>
        <p className={s.summary}>{summary}</p>
      </div>
    </Link>
  );
}
