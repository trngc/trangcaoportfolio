"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "@/components/ui/icons";
import s from "./Story.module.css";

export type RailItem = { id: string; title: string; gist: string };

const number = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The sticky section menu. The section being read is set large with a one-line
 * gist, the others stay small around it. On phones it is a bar that shows the
 * current title and opens the full list.
 */
export default function Rail({ items }: { items: readonly RailItem[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = innerHeight * .4;
      let current = 0;
      items.forEach(({ id }, index) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = index;
      });
      // The last section is often too short to reach the line.
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - innerHeight * .25) current = items.length - 1;
      setActive(current);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className={s.rail} aria-label="On this page" data-open={open ? "" : undefined}>
      <button type="button" className={s.bar} aria-expanded={open} aria-controls="story-menu" onClick={() => setOpen(value => !value)}>
        <span className={s.num}>{number(active)}</span>
        <b>{items[active].title}</b>
        <span className={s.sign} aria-hidden="true" />
      </button>
      <ol id="story-menu" className={s.menu}>
        {items.map(({ id, title, gist }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={index === active ? "location" : undefined} onClick={() => setOpen(false)}>
              <span className={s.num}>{number(index)}</span>
              <span className={s.entry}>
                <span className={s.name}>{title}</span>
                <span className={s.gist}><span>{gist}</span></span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <Link href="/#project" className={s.back}><ArrowLeft /> All work</Link>
    </nav>
  );
}
