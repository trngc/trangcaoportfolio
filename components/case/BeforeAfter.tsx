"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./BeforeAfter.module.css";

type Side = { text: ReactNode; image: MediaName; alt: string };
export type Comparison = { before: Side; after: Side };

/** One comparison at a time. All slides share a grid cell, so the height never jumps. */
export default function BeforeAfter({ slides }: { slides: readonly Comparison[] }) {
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;

  return (
    <div className={s.slider} role="group" aria-roledescription="carousel" aria-label="Before and after">
      {slides.map(({ before, after }, i) => (
        <div key={i} className={s.slide} data-active={i === index || undefined} inert={i !== index} aria-label={`${i + 1} of ${slides.length}`} role="group">
          {([["Before", before], ["After", after]] as const).map(([name, side]) => (
            <div key={name} className={name === "After" ? s.after : s.before}>
              <h4>{name}</h4>
              <div className={s.text}>{side.text}</div>
              <Pic name={side.image} alt={side.alt} />
            </div>
          ))}
        </div>
      ))}
      <button type="button" className={s.prev} onClick={() => setIndex(i => i - 1)} disabled={index === 0} aria-label="Previous comparison"><ChevronLeft size={22} /></button>
      <button type="button" className={s.next} onClick={() => setIndex(i => i + 1)} disabled={index === last} aria-label="Next comparison"><ChevronRight size={22} /></button>
    </div>
  );
}
