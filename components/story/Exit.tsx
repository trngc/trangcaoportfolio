import Link from "next/link";
import { LEGAL, links, mail } from "@/content/exhibition";
import AllWork from "./AllWork";
import Screen from "./Screen";
import type { Work } from "./works";
import s from "./Exit.module.css";

type Card = { title: string; note: string; small: string; url: string };
const [resume, ...social] = links as Card[];

function Outside({ title, note, small, url }: Card) {
  return (
    <a href={url} className={s.card} {...(url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
      <b>{title}</b><span>{note}</span><small>{small}</small>
    </a>
  );
}

/** The end of a case study: the way to reach her comes first, the next work is a small frame beside it. */
export default function Exit({ next }: { next: Work }) {
  return (
    <section className={s.exit} data-exit="" aria-label="Contact and next work">
      <i className={s.floor} aria-hidden="true" />
      <div className={s.inner}>
        <div className={s.hello}>
          <h2>Say hello</h2>
          <div className={s.cards}>
            <Outside {...resume} />
            <AllWork className={s.card}><b>Portfolio</b><span>Back to the gallery.</span><small>All work</small></AllWork>
            {social.map(card => <Outside key={card.title} {...card} />)}
            <Outside {...(mail as Card)} />
          </div>
        </div>
        <Link href={next.href} className={s.next}>
          <span className={s.words}><small>Next work</small><b>{next.title} <i aria-hidden="true">→</i></b></span>
          <span className={s.frame}><Screen work={next} small /></span>
        </Link>
      </div>
      <p className={s.legal}>{LEGAL}</p>
    </section>
  );
}
