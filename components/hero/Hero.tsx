"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Button, Callout, CalloutKey, CursorLabel, CyclingPhrase, Definition, Panel, RuledList,
  type HighlightTint
} from "@/components/ds";
import Sheet, { type SheetHandle } from "./Sheet";
import WireLayer, { type AnchorSpec, type WireLayerHandle } from "./WireLayer";
import { usePressure } from "./hooks/usePressure";
import { useCalloutStack, type Anchor } from "./hooks/useCalloutStack";
import "@/styles/hero.css";

const ANCHORS: readonly AnchorSpec[] = [
  { id: 1, deg: -62, gap: 30 },
  { id: 2, deg: -6,  gap: 36 },
  { id: 3, deg: 215, gap: 30 },
  { id: 4, deg: 145, gap: 30 }
];

const COPY = {
  flat: { word: "FOLD", ipa: "/fəʊld/", senses: [
    { pos: "v.", text: "to bend a thing over onto itself" },
    { pos: "n.", text: "the mark a decision leaves" }
  ] },
  load: { word: "CREASE", ipa: "/kriːs/", senses: [
    { pos: "n.", text: "where a trade-off was made" }
  ] }
};

// The two positioning callouts hold a phrase that scrubs through its list as you
// pull. The two sides run out of phase, so one is always lime while the other is violet.
const CYCLE = {
  a: { words: ["startups", "non-profit organizations", "next-gen brands"], tints: ["neon", "violet", "neon"] as HighlightTint[] },
  b: { words: ["AI tools", "AI-native interfaces", "AI-assisted workflows"], tints: ["violet", "neon", "violet"] as HighlightTint[] }
};

/** The word a 0–1 value lands on, and the value that reproduces it without the noise. */
const wordAt = (p: number, n: number) => Math.min(n - 1, Math.floor(p * n));
const midOf = (i: number, n: number) => (i + 0.5) / n;

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const threadsRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<SheetHandle | null>(null);
  const wiresRef = useRef<WireLayerHandle | null>(null);

  // Callouts register themselves; nothing here looks them up by class.
  const callouts = useRef(new Map<Anchor, HTMLElement | null>());
  const register = useCallback((a: Anchor) => (el: HTMLDivElement | null) => { callouts.current.set(a, el); }, []);

  // The readout changes every frame, so the loop writes to these directly.
  const stateOut = useRef<HTMLSpanElement>(null);
  const pressureOut = useRef<HTMLSpanElement>(null);
  const frameKey = useRef<HTMLSpanElement>(null);
  const frameOut = useRef<HTMLSpanElement>(null);
  const inputOut = useRef<HTMLSpanElement>(null);

  const { holdingRef, isDragging, step } = usePressure(stageRef);
  const { layout } = useCalloutStack({
    containerRef: heroRef, headlineRef, floorLeftRef: threadsRef, floorRightRef: bioRef, callouts
  });

  // The only state: things that genuinely change what React renders.
  const [underLoad, setUnderLoad] = useState(false);
  const [copy, setCopy] = useState<"flat" | "load">("flat");
  const [cycA, setCycA] = useState(0);
  const [cycB, setCycB] = useState(0);

  useEffect(() => {
    let id = 0;
    const at = { load: false, a: 0, b: 0 };
    const frame = () => {
      const p = step();
      sheetRef.current?.render(p);
      if (sheetRef.current) wiresRef.current?.update(sheetRef.current.edgeAt);

      if (stateOut.current) stateOut.current.textContent = p > .5 ? "UNDER LOAD" : "AT REST";
      if (pressureOut.current) pressureOut.current.textContent = p.toFixed(3);
      if (frameOut.current && sheetRef.current) {
        const seqMode = sheetRef.current.readout(p).includes("/");
        frameOut.current.textContent = sheetRef.current.readout(p);
        if (frameKey.current) frameKey.current.textContent = seqMode ? "FRAME" : "FACETS";
      }
      if (inputOut.current) inputOut.current.textContent = holdingRef.current ? "DRAGGING" : "IDLE";

      const load = p > .5;
      if (load !== at.load) { at.load = load; setUnderLoad(load); }
      const a = wordAt(p, CYCLE.a.words.length), b = wordAt(p, CYCLE.b.words.length);
      if (a !== at.a) { at.a = a; setCycA(a); }
      if (b !== at.b) { at.b = b; setCycB(b); }

      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [step, holdingRef]);

  // The definition fades out, swaps and comes back, as it did before.
  useEffect(() => {
    const el = callouts.current.get(1);
    if (!el) { setCopy(underLoad ? "load" : "flat"); return; }
    el.style.opacity = "0";
    const id = setTimeout(() => {
      setCopy(underLoad ? "load" : "flat");
      el.style.opacity = "1";
    }, 120);
    return () => clearTimeout(id);
  }, [underLoad]);

  // A swapped word or definition can change the line count, so re-stack.
  useEffect(() => { layout(); }, [copy, cycA, cycB, layout]);

  const entry = COPY[copy];

  return (
    <div className="hero" ref={heroRef}>
      <h1 className="fd-headline hero__headline" ref={headlineRef}>Crafting digital experiences.</h1>

      <Sheet stageRef={stageRef} handleRef={sheetRef} />
      <WireLayer anchors={ANCHORS} callouts={callouts} stageRef={stageRef} handleRef={wiresRef} />

      <div className="hero__callout hero__callout--c1" ref={register(1)}>
        <Callout boxed>
          <Definition word={entry.word} ipa={entry.ipa} senses={entry.senses} />
        </Callout>
      </div>

      <div className="hero__callout hero__callout--c2" ref={register(2)}>
        <Callout>
          Design content creator<br />
          <CyclingPhrase value={midOf(cycB, CYCLE.b.words.length)} words={CYCLE.b.words} tints={CYCLE.b.tints} />
        </Callout>
      </div>

      <div className="hero__callout hero__callout--c3" ref={register(3)}>
        <Callout align="end">
          <CalloutKey>STATE</CalloutKey> <span ref={stateOut}>AT REST</span><br />
          <CalloutKey>PRESSURE</CalloutKey> <span ref={pressureOut}>0.000</span><br />
          <CalloutKey><span ref={frameKey}>FACETS</span></CalloutKey> <span ref={frameOut}>286</span><br />
          <CalloutKey>INPUT</CalloutKey> <span ref={inputOut}>IDLE</span>
        </Callout>
      </div>

      <div className="hero__callout hero__callout--c4" ref={register(4)}>
        <Callout align="end">
          Product Designer for<br />
          <CyclingPhrase value={midOf(cycA, CYCLE.a.words.length)} words={CYCLE.a.words} tints={CYCLE.a.tints} />
        </Callout>
      </div>

      <div className="hero__threads" ref={threadsRef}>
        <RuledList
          caption="[ CORE THREADS OF MY WORK ]"
          items={["Product design", "Design systems", "AI-native interfaces", "Front-end craft"]}
        />
      </div>

      <div className="hero__bio" ref={bioRef}>
        <Panel
          title="BASED IN CANADA"
          footer={
            <div className="hero__links">
              <Button href="https://www.linkedin.com/" external>LINKEDIN</Button>
              <Button href="/work">WORK</Button>
              <Button href="#" variant="quiet">CV</Button>
            </div>
          }
        >
          Product Designer for startups, non-profit organizations and next-gen brands / Design Content Creator.
        </Panel>
      </div>

      <CursorLabel targetRef={stageRef} idle="CLICK & DRAG" active="KEEP PULLING" busy={isDragging} />
    </div>
  );
}
