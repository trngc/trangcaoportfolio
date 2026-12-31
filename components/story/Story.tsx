import type { CSSProperties, ReactNode } from "react";
import Exit from "./Exit";
import Rail, { type RailItem } from "./Rail";
import Room from "./Room";
import Screen from "./Screen";
import { MINIS, WORKS } from "./works";
import s from "./Story.module.css";

export type StorySection = RailItem & { body: ReactNode };

export type StoryProps = {
  /** Address of the page. Name, colour and picture come from the work with that address in the gallery. */
  href: string;
  /** The question or claim the case study is about, when there is one. */
  title?: string;
  lead: string;
  facts: readonly (readonly [label: string, value: string])[];
  /** Animated opening picture. Without it, the picture from the gallery. */
  hero?: ReactNode;
} & (
  | { sections: readonly StorySection[] }
  /** A story written as `Section`s. The ones in the menu carry its id. */
  | { menu: readonly RailItem[]; children: ReactNode }
);

/**
 * Case study. It starts in the gallery, in front of the work; walking up to it
 * leads into the page, with a sticky section menu on the left and the story on
 * the right. It ends with her contact cards and, smaller, the next work.
 */
export default function Story({ href, title, lead, facts, hero, ...story }: StoryProps) {
  const at = WORKS.findIndex(work => work.href === href);
  const work = WORKS[at] ?? MINIS.find(mini => mini.href === href)!; // after a small one, the next room is the first of the big ones
  const items = "menu" in story ? story.menu : story.sections;
  return (
    <article>
      <Room
        work={work}
        name={<h1 style={{ "--letters": work.title.length } as CSSProperties}>{work.title}</h1>}
        label={
          <div className={s.label}>
            {title && <p className={s.question}>{title}</p>}
            <p>{lead}</p>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        }
      >
        {hero ?? <Screen work={work} />}
      </Room>
      <div className={s.story}>
        <div className={s.layout}>
          <Rail items={items.map(({ id, title: name }) => ({ id, title: name }))} />
          {"menu" in story ? <div className={s.flow}>{story.children}</div> : (
            <div className={s.body}>
              {story.sections.map(({ id, title: name, body }) => (
                <section key={id} id={id} className={s.section}>
                  <h2>{name}</h2>
                  {body}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
      <Exit next={WORKS[(at + 1) % WORKS.length]} />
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
