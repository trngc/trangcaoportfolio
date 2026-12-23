import type { ReactNode } from "react";
import s from "./ArticlePage.module.css";

export type ArticlePageProps = {
  title: string;
  summary: string;
  cover: ReactNode;
  /** Pictures that run edge to edge instead of sitting in the margins. */
  bleed?: boolean;
  /** Crop the cover to a frame: side inset and height in px, and on the phone layout. */
  frame?: { inset: number; height: number; phoneInset?: number; phoneHeight?: number };
  children: ReactNode;
};

/** Body copy is plain JSX: each <div> is a stanza, <hr> is the short divider. */
export default function ArticlePage({ title, summary, cover, bleed, frame, children }: ArticlePageProps) {
  const framed = frame && ({
    "--inset": `${frame.inset}px`, "--cover-h": `${frame.height}px`,
    ...(frame.phoneInset !== undefined && { "--phone-inset": `${frame.phoneInset}px` }),
    ...(frame.phoneHeight && { "--phone-cover-h": `${frame.phoneHeight}px` })
  } as React.CSSProperties);
  return (
    <article className={s.article}>
      <header className={s.header}>
        <h1>{title}</h1>
        <div>
          <p className="t-h4 c-faint">{summary}</p>
          <p className={s.kind}>WRITING / ARTICLE</p>
        </div>
      </header>
      <div className={bleed ? s.bleed : s.cover} style={framed} data-framed={frame ? "" : undefined}>{cover}</div>
      <div className={s.body}>{children}</div>
    </article>
  );
}
