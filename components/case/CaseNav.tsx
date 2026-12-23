"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUp } from "@/components/ui/icons";
import s from "./CaseNav.module.css";

export type CaseNavItem = { id: string; label: string };

/** Sticky section menu. The current section is the last heading above a line a third of the way down. */
export default function CaseNav({ items }: { items: readonly CaseNavItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = innerHeight / 3;
      let current: string | null = null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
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
    <nav className={s.nav} aria-label="On this page">
      <Link href="/#project" className={s.edge}><ArrowLeft /> Back</Link>
      <ul>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
          </li>
        ))}
      </ul>
      <a href="#header" className={s.edge}><ArrowUp /> Back to top</a>
    </nav>
  );
}
