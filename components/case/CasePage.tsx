import type { ReactNode } from "react";
import CaseNav, { type CaseNavItem } from "./CaseNav";
import s from "./Case.module.css";

export type CasePageProps = {
  /** Column width in px on desktop. */
  width: number;
  /** Section links for the sticky side menu. Leave out for pages without one. */
  nav?: readonly CaseNavItem[];
  /** Gold reading-progress bar under the header. */
  progress?: boolean;
  /** Pure white page instead of the usual off-white. */
  white?: boolean;
  /** Space above each section, in px. */
  rhythm?: number;
  /** Running text on the phone layout: 15px/1.2 by default, "small" for 14px/1.3. */
  phoneText?: "small";
  children: ReactNode;
};

export default function CasePage({ width, nav, progress, white, rhythm = 110, phoneText, children }: CasePageProps) {
  return (
    <div className={white ? `${s.page} ${s.white}` : s.page} data-phone-text={phoneText}>
      {progress && <div className={s.progress} aria-hidden="true" />}
      {nav && <CaseNav items={nav} />}
      <article
        className={s.column}
        style={{ "--width": `${width}px`, "--rhythm": `${rhythm}px` } as React.CSSProperties}
      >
        {children}
      </article>
    </div>
  );
}

export type CaseHeroProps = {
  title: string;
  /** First line of the subtitle, in the strong colour. */
  lead: string;
  /** Lines that follow it, greyed. */
  rest: readonly string[];
  restTone?: "faint" | "muted";
  tags?: readonly string[];
  size?: "large" | "medium" | "compact";
  /** Font sizes in px on the phone layout, where the Framer pages differ from one another. */
  phone?: { title?: number; lead?: number; rest?: number };
  /** Desktop overrides in px, for the pages that differ from their size preset. */
  wide?: { lead?: number; rest?: number; titleWidth?: number; titleGap?: number };
};

export function CaseHero({ title, lead, rest, restTone = "faint", tags, size = "medium", phone, wide }: CaseHeroProps) {
  const vars = {
    ...(wide?.lead && { "--wide-lead": `${wide.lead}px` }),
    ...(wide?.titleWidth && { "--wide-title-w": `${wide.titleWidth}px` }),
    ...(wide?.titleGap && { "--wide-title-gap": `${wide.titleGap}px` }),
    ...((wide?.rest ?? wide?.lead) && { "--wide-rest": `${wide?.rest ?? wide?.lead}px` }),
    ...(phone?.title && { "--phone-title": `${phone.title}px` }),
    ...(phone?.lead && { "--phone-lead": `${phone.lead}px` }),
    ...((phone?.rest ?? phone?.lead) && { "--phone-rest": `${phone?.rest ?? phone?.lead}px` })
  } as React.CSSProperties;
  return (
    <header id="header" className={`${s.hero} ${s[size]}`} style={vars}>
      <div>
        <h1>{title}</h1>
        <p className={s.lead}>{lead}</p>
        {rest.map(line => <p key={line} className={`${s.lead} ${s.rest}`} data-tone={restTone}>{line}</p>)}
      </div>
      {tags && <ul className={s.tags}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    </header>
  );
}

/** ROLE / TIMELINE / SKILL row. */
export function Facts({ items, phoneStack }: {
  items: readonly (readonly [label: string, value: string])[];
  /** One fact per row on the phone layout. */
  phoneStack?: boolean;
}) {
  return (
    <dl className={s.facts} data-phone-stack={phoneStack ? "" : undefined}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="t-small c-faint">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Role, timeline and skills on the left, background on the right. */
export function Brief({ facts, children }: { facts: readonly (readonly [string, string])[]; children: ReactNode }) {
  return (
    <div className={s.brief}>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="t-h4 c-faint">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={s.briefText}>{children}</div>
    </div>
  );
}

export type SectionProps = { id?: string; title?: ReactNode; note?: ReactNode; children?: ReactNode };

export function Section({ id, title, note, children }: SectionProps) {
  return (
    <section id={id} className={s.section}>
      {title && <h2 className="t-h2">{title}</h2>}
      {note && <p className={`c-faint ${s.note}`}>{note}</p>}
      {children}
    </section>
  );
}

export type ProseProps = { tone?: "ink" | "muted"; size?: 16 | 18; children: ReactNode; className?: string };

/** Running text: paragraphs, lists and h3/h4 at the case-study sizes. */
export function Prose({ tone = "muted", size = 16, children, className }: ProseProps) {
  return (
    <div className={[s.prose, tone === "ink" ? "c-ink" : "c-muted", className].filter(Boolean).join(" ")} style={{ fontSize: size }}>
      {children}
    </div>
  );
}

/** Columns that collapse to one on small screens. `template` is a grid-template-columns value. */
export function Columns({ template = "1fr 1fr", gap = 10, align = "start", children }: {
  template?: string; gap?: number; align?: "start" | "center" | "end" | "stretch"; children: ReactNode;
}) {
  return (
    <div className={s.columns} style={{ "--template": template, gap, alignItems: align } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** Picture with a caption above or below it. */
export function Shot({ caption, place = "below", children }: { caption: string; place?: "above" | "below"; children: ReactNode }) {
  return (
    <figure className={s.shot} data-place={place}>
      {children}
      <figcaption className="c-muted">{caption}</figcaption>
    </figure>
  );
}
