import Link from "next/link";
import { Pic } from "@/components/ui/Media";
import { WORKS, type Work } from "@/content/works";
import s from "./WorksMarquee.module.css";

function Card({ work, copy }: { work: Work; copy: boolean }) {
  const { client, title, image, look, href } = work;
  const body = (
    <>
      <p className={`t-kicker ${s.client}`}>{client}</p>
      <h3 className={`t-h2 ${s.title}`}>{title}</h3>
      <Pic name={image} alt="" className={s.image} />
      <span className={s.action}>{href ? "Discover" : "Coming soon"}</span>
    </>
  );
  const className = `${s.card} ${s[look]}`;
  return (
    <li aria-hidden={copy || undefined}>
      {href ? (
        <Link href={href} className={className} tabIndex={copy ? -1 : undefined} data-cursor="view">{body}</Link>
      ) : (
        <div className={`${className} ${s.pending}`} data-cursor="soon">{body}</div>
      )}
    </li>
  );
}

/** The list is rendered twice so the loop can wrap without a seam; the copy is hidden from assistive tech. */
export default function WorksMarquee() {
  return (
    <section className={s.section}>
      <h2 className={`t-label ${s.heading}`}>ADDITIONAL WORKS</h2>
      <div className={s.window}>
        <ul className={s.track}>
          {[false, true].map(copy => WORKS.map(work => <Card key={work.client + copy} work={work} copy={copy} />))}
        </ul>
      </div>
    </section>
  );
}
