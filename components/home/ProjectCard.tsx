import Link from "next/link";
import type { CSSProperties } from "react";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./ProjectCard.module.css";

export type ProjectCardProps = {
  href: string;
  title: string;
  summary: string;
  /** Wall behind the window: a picture pair in public/media/walls. */
  wall: "sage" | "lilac" | "clay" | "slate";
  /** The app. A light and dark pair is already a whole window; a single picture gets a title bar drawn around it. */
  screen: MediaName | { light: MediaName; dark: MediaName };
  /** Name in the title bar drawn around a single picture. */
  app?: string;
  /** Which edge of a single picture to keep when it is taller than the window. */
  from?: "top" | "bottom";
  alt: string;
};

/** One featured case study: an app window on a plain wall. On hover the window comes a little closer, nothing else. */
export default function ProjectCard({ href, title, summary, wall, screen, app, from = "top", alt }: ProjectCardProps) {
  const walls = { "--light": `url("/media/walls/${wall}-light.webp")`, "--dark": `url("/media/walls/${wall}-dark.webp")` } as CSSProperties;
  return (
    <Link href={href} className={s.card} data-cursor="view">
      <div className={s.art} style={walls}>
        <div className={s.window}>
          {typeof screen === "string" ? (
            <div className={s.app}>
              <p aria-hidden="true"><i /><i /><i /><span>{app}</span></p>
              <Pic name={screen} alt={alt} style={{ objectPosition: from }} />
            </div>
          ) : (
            <>
              <Pic name={screen.light} alt={alt} className={s.light} />
              <Pic name={screen.dark} alt={alt} className={s.dark} />
            </>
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
