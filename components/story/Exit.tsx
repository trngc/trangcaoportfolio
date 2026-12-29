import { LEGAL, links, mail } from "@/content/exhibition";
import AllWork from "./AllWork";
import Doorway from "./Doorway";
import Screen from "./Screen";
import type { Work } from "./works";
import s from "./Exit.module.css";

const CONTACT = [...links, mail] as { title: string; url: string }[];

/** The end of a case study: her links on the wall, and a doorway to the room where the next work hangs. */
export default function Exit({ next }: { next: Work }) {
  return (
    <section className={s.exit} data-exit="" aria-label="Contact and next work">
      <i className={s.floor} aria-hidden="true" />
      <h2>Say hello</h2>
      <ul className={s.links}>
        {CONTACT.map(({ title, url }) => (
          <li key={title}><a href={url} {...(url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{title}</a></li>
        ))}
        <li><AllWork>All work</AllWork></li>
      </ul>
      <Doorway href={next.href} className={s.next}>
        <span className={s.sign}><small>Next room</small>{next.title} →</span>
        <span className={s.door} aria-hidden="true">
          <i className={s.ground} />
          <span className={s.frame} data-through="mac"><Screen work={next} small /></span>
          <i className={s.person} data-through="her" />
        </span>
        <i className={s.light} aria-hidden="true" />
      </Doorway>
      <p className={s.legal}>{LEGAL}</p>
    </section>
  );
}
