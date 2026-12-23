"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import s from "./Tabs.module.css";

export type Tab = { name: string; detail: string; panel: ReactNode };

export default function Tabs({ label, tabs }: { label: string; tabs: readonly Tab[] }) {
  const id = useId();
  const [index, setIndex] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setIndex(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  return (
    <div>
      <div className={s.list} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map(({ name, detail }, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel`}
            aria-selected={i === index}
            tabIndex={i === index ? 0 : -1}
            className={s.tab}
            onClick={() => setIndex(i)}
          >
            {name}
            <span>{detail}</span>
          </button>
        ))}
      </div>
      <div className={s.panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
        {tabs[index].panel}
      </div>
    </div>
  );
}
