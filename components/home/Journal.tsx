import Link from "next/link";
import { ARTICLES } from "@/content/articles";
import s from "./Journal.module.css";

export default function Journal() {
  return (
    <section id="writing" className={s.section}>
      <h2 className={`t-label ${s.heading}`}>JOURNAL AND WRITING</h2>
      <p className={s.intro}>
        Curiously, some people like to know what I think.<br />
        Here are some thoughts I&apos;ve chosen to share.
      </p>
      <ul className={s.list}>
        {ARTICLES.map(({ href, date, title, summary }) => (
          <li key={href}>
            <Link href={href} className={s.row}>
              <span className={s.date}><time>{date}</time></span>
              <span>
                <b>{title}</b>
                <span className={`t-label ${s.summary}`}>{summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
