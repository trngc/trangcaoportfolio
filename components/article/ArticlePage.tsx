import type { ReactNode } from "react";
import s from "./ArticlePage.module.css";

export type ArticlePageProps = {
  title: string;
  summary: string;
  cover: ReactNode;
  /** Pictures that run edge to edge instead of sitting in the margins. */
  bleed?: boolean;
  children: ReactNode;
};

/** Body copy is plain JSX: each <div> is a stanza, <hr> is the short divider. */
export default function ArticlePage({ title, summary, cover, bleed, children }: ArticlePageProps) {
  return (
    <article className={s.article}>
      <header className={s.header}>
        <h1>{title}</h1>
        <div>
          <p className="t-h4 c-faint">{summary}</p>
          <p className={s.kind}>WRITING / ARTICLE</p>
        </div>
      </header>
      <div className={bleed ? s.bleed : s.cover}>{cover}</div>
      <div className={s.body}>{children}</div>
    </article>
  );
}
