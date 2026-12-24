"use client";

import Link from "next/link";
import { useState, type CSSProperties, type MouseEvent } from "react";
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
                  if (index !== open) { event.preventDefault(); setOpen(index); }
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
