import type { ReactNode } from "react";
import Link from "next/link";
import { works } from "@/content/exhibition";
import AllWork from "./AllWork";
import Rail, { type RailItem } from "./Rail";
import Room from "./Room";
import room from "./Room.module.css";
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

const inGallery = (work: { img: string }) => `/exhibition/img/${work.img}.webp`;

/**
 * Case study. It starts in the gallery, in front of the work; walking up to it
 * leads into the page, with a sticky section menu on the left and the story on
 * the right. The way out is the next work on the wall.
 */
export default function Story({ name, title, lead, facts, hero, sections }: StoryProps) {
  const at = works.findIndex(work => work.title === name);
  const work = works[at];
  const next = works[(at + 1) % works.length];
  return (
    <article>
      <Room
        name={<h1>{name}</h1>}
        image={inGallery(work)}
        paint={work.paint}
        label={
          <div className={s.label}>
            {title !== name && <p className={s.question}>{title}</p>}
            <p>{lead}</p>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        }
      >
        {hero}
      </Room>
      <div className={s.story}>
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
      </div>
      <Room
        leaving
        name={<h2>{next.title}</h2>}
        image={inGallery(next)}
        paint={next.paint}
        label={
          <div className={s.label}>
            <p>{next.text}</p>
            <p className={s.ways}><Link href={next.href}>Next: {next.title}</Link><AllWork>All work</AllWork></p>
          </div>
        }
      >
        <Link href={next.href} className={room.screen} data-screen="" tabIndex={-1} aria-hidden="true">
          <img src={inGallery(next)} alt="" />
        </Link>
      </Room>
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
