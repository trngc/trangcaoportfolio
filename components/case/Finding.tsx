"use client";

import { useId, useState, type ReactNode } from "react";
import { Info } from "@/components/ui/icons";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./Finding.module.css";

/** Screenshot with a "View details" chip: hover, focus or tap it to read the note. */
export default function Finding({ image, alt, children }: { image: MediaName; alt: string; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className={s.finding}>
      <Pic name={image} alt={alt} />
      <button
        type="button"
        className={s.chip}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(true)}
        onPointerEnter={e => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={e => e.pointerType === "mouse" && setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={e => e.key === "Escape" && setOpen(false)}
      >
        <Info size={15} /> View details
      </button>
      <div id={id} className={s.note} data-open={open || undefined}>{children}</div>
    </div>
  );
}
