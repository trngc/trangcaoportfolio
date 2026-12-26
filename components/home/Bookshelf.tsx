"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { WORKS } from "@/content/works";
import s from "./Bookshelf.module.css";

/**
 * Additional works as books on a shelf. Each book is a real CSS 3D box: it shows
 * its spine, and turns to its cover when pointed at, focused or tapped, while
 * its neighbours make room. One book is always open, so the shelf explains itself.
 */
export default function Bookshelf() {
  const [open, setOpen] = useState(2);
  // Whether the pressed book was already open. Focus lands between press and click and
  // opens the book, so by the time of the click `open` can no longer tell.
  const wasOpen = useRef<boolean | null>(null);

  return (
    <section className={s.section}>
      <h2>Additional works</h2>
      <ul className={s.shelf}>
        {WORKS.map(({ client, title, cover, cloth, ink, height, thick, lean = 0, href }, index) => {
          const body = (
            <span className={s.book}>
              <span className={s.spine}><b>{title}</b><small>{client}</small></span>
              <span className={s.cover}>
                <small>{client}</small>
                <b>{title}</b>
                <span className={s.action}>{href ? <>View <ArrowUpRight size={14} /></> : "Coming soon"}</span>
              </span>
              <span className={s.pages} />
            </span>
          );
          const shared = {
            className: s.slot,
            onPointerDown: () => { wasOpen.current = index === open; },
            onPointerCancel: () => { wasOpen.current = null; },
            onFocus: () => setOpen(index),
            "aria-label": `${title}, ${client}${href ? "" : ", coming soon"}`
          };
          return (
            <li
              key={title}
              data-open={index === open ? "" : undefined}
              onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(index); }}
              style={{ "--h": `${height}px`, "--t": `${thick}px`, "--lean": `${lean}deg`, "--cloth": cloth, "--ink": ink, "--art": `url("${cover}")` } as CSSProperties}
            >
              {href ? (
                <Link href={href} {...shared} onClick={(event: MouseEvent) => {
                  // On touch, the first tap turns the book and the second one opens the case study.
                  // The keyboard has no press, and focus has opened the book by then.
                  const ready = wasOpen.current ?? index === open;
                  wasOpen.current = null;
                  if (!ready) { event.preventDefault(); setOpen(index); }
                }}>{body}</Link>
              ) : (
                <button type="button" {...shared} onClick={() => setOpen(index)}>{body}</button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
