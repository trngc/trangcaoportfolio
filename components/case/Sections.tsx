import type { ReactNode } from "react";
import s from "./Case.module.css";

/** Building blocks for the case studies that are written as `Section`s inside a `Story`. */

/** Skills used, as a quiet line under the background of a project. */
export function Skills({ children }: { children: string }) {
  return <p className={s.skills}><b>Skills</b> {children}</p>;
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

/** Running text: paragraphs, lists and h3/h4 at the case-study sizes. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className={s.prose}>{children}</div>;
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
