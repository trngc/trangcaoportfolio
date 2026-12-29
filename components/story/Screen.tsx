import type { ReactNode } from "react";
import type { Work } from "./works";
import s from "./Screen.module.css";

/** What hangs in the frame of a work: its app as a window on a desktop in the colour of the work, or a picture that fills the screen. */
export default function Screen({ work, small, children }: { work: Work; small?: boolean; children?: ReactNode }) {
  return (
    <div className={s.screen} data-screen="" data-fill={work.fill ? "" : undefined} data-small={small ? "" : undefined} style={{ "--paint": work.paint } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {children ?? <img src={work.picture} alt="" style={{ objectPosition: work.keep }} />}
    </div>
  );
}
