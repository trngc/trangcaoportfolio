import type { ReactNode } from "react";
import Rail, { type RailItem } from "./Rail";
import s from "./Story.module.css";

export type StorySection = RailItem & { body: ReactNode };

export type StoryProps = {
  name: string;
  /** The question or claim the case study is about. */
  title: string;
  lead: string;
  facts: readonly (readonly [label: string, value: string])[];
  /** Full-width animated opening picture. */
  hero: ReactNode;
  sections: readonly StorySection[];
};

/** Case study with a sticky section menu on the left and the story on the right. */
export default function Story({ name, title, lead, facts, hero, sections }: StoryProps) {
  return (
    <article className={s.story}>
      <header className={s.head}>
        {name !== title && <p className={s.product}>{name}</p>}
        <h1>{title}</h1>
        <div className={s.intro}>
          <p className={s.lead}>{lead}</p>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </header>
      <div className={s.hero}>{hero}</div>
      <div className={s.layout}>
        <Rail items={sections.map(({ id, title, gist }) => ({ id, title, gist }))} />
        <div className={s.body}>
          {sections.map(({ id, title, body }) => (
            <section key={id} id={id} className={s.section}>
              <h2>{title}</h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

/** Opening line of a section, then its running text. */
export function Say({ lead, children }: { lead: ReactNode; children?: ReactNode }) {
  return (
    <div className={s.say}>
      <p className={s.lead}>{lead}</p>
      {children && <div className={s.text}>{children}</div>}
    </div>
  );
}
