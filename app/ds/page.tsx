import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArcCarousel, Button, Callout, CalloutKey, CyclingPhrase, Definition, Figure, Headline,
  Highlight, Panel, Prose, RuledList, Split, Tag, TopBar
} from "@/components/ds";
import CursorLabelDemo from "./CursorLabelDemo";
import styles from "./ds.module.css";

export const metadata: Metadata = { title: "Design system" };

const SWATCHES = [
  ["--paper", "#ffffff"], ["--ink", "#000000"], ["--muted", "#8a8a8a"],
  ["--neon", "#ccff00"], ["--violet", "#a855f7"]
] as const;

const ARC_ITEMS = ["Case study one", "Case study two", "Case study three", "Case study four"];

const FOLD = [
  { pos: "v.", text: "to bend a thing over onto itself" },
  { pos: "n.", text: "the mark a decision leaves" }
];

const Wordmark = () => (
  <svg viewBox="0 0 132 16" width="132" height="16" aria-hidden="true" style={{ display: "block" }}>
    <rect x="0.5" y="0.5" width="15" height="15" fill="none" stroke="currentColor" />
    <path d="M4 12L12 4" stroke="currentColor" />
    <text x="24" y="12.5" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.2" fill="currentColor">TRANG CAO</text>
  </svg>
);

function Entry({ title, children, note }: { title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section>
      <h2 className={styles.label}>{title}</h2>
      {children}
      {note && <p className={styles.note}>{note}</p>}
    </section>
  );
}

export default function DesignSystem() {
  return (
    <div className={styles.spec}>
      <Entry
        title="Top bar"
        note="The same component as the page header. Links centre on the page, the current section gets a hairline box filled with the accent, and Instagram leaves the site. Below 900px the links take their own row."
      >
        <div className={styles.stack}>
          <div className={styles.frame}><TopBar brand="TRANG CAO" place="MONTREAL" timeZone="America/Toronto" navLabel="Primary (text brand)" /></div>
          <div className={styles.frame}><TopBar brand="Trang Cao" logo={<Wordmark />} place="MONTREAL" timeZone="America/Toronto" navLabel="Primary (logo)" /></div>
        </div>
      </Entry>

      <Entry
        title="Headline"
        note="Plain, then the 3D letter swap: each character is a box with the same glyph front and top, turning a quarter so the top face lands where the front was. It plays once when it scrolls into view — a title that only reacts to hover never plays for most people — and hover is there when you want it. The animated variant opens the line box from .94 to 1.12 so the faces clear, and takes the difference back off the block, so a one-line heading keeps its height. Reduced motion renders the plain string with no split."
      >
        <div className={styles.stack}>
          <Headline as="p">Crafting digital experiences.</Headline>
          <Headline as="p" animate="swap">Scroll into view</Headline>
          <Headline as="p" animate="swap" trigger="hover">Hover to swap</Headline>
        </div>
      </Entry>

      <Entry title="Colour" note="The accents mark content that changes or responds. Used anywhere else they stop meaning anything.">
        <div className={styles.swatches}>
          {SWATCHES.map(([name, hex]) => (
            <div className={styles.sw} key={name}>
              <i style={{ background: `var(${name})` }} />
              <span>{name} {hex}</span>
            </div>
          ))}
        </div>
      </Entry>

      <Entry title="Tag">
        <Tag>UNDER LOAD</Tag>
      </Entry>

      <Entry title="Buttons" note="Hover, then tab to them. Focus gets the same treatment as hover. Default and quiet as links, an external link, and the same component without an href, which renders a button.">
        <div className={styles.set}>
          <Button href="#">WORK</Button>
          <Button href="#" variant="quiet">CV</Button>
          <Button href="https://www.linkedin.com/" external>LINKEDIN</Button>
          <Button>BUTTON</Button>
          <Button variant="quiet">QUIET</Button>
        </div>
      </Entry>

      <Entry title="Highlight and cycling phrase" note="The cycling phrase here runs on its timer; on a page it follows whatever 0–1 value you feed it.">
        <div className={styles.stack}>
          <Callout>Product Designer for <Highlight>startups</Highlight></Callout>
          <Callout>Design content creator <Highlight tint="violet">AI tools</Highlight></Callout>
          <Callout>
            Product Designer for{" "}
            <CyclingPhrase words={["startups", "non-profit organizations", "next-gen brands"]} tints={["neon", "violet", "neon"]} />
          </Callout>
        </div>
      </Entry>

      <Entry title="Callouts">
        <div className={styles.set}>
          <Callout>A brief, before anyone has decided anything.</Callout>
          <Callout align="end">Easy to look at. Nothing has been resolved.</Callout>
          <Callout boxed><Definition word="FOLD" ipa="/fəʊld/" senses={FOLD} /></Callout>
          <Callout align="end">
            <CalloutKey>STATE</CalloutKey> UNDER LOAD<br />
            <CalloutKey>PRESSURE</CalloutKey> 0.442
          </Callout>
        </div>
      </Entry>

      <Entry title="Definition">
        <Definition word="CREASE" ipa="/kriːs/" senses={[{ pos: "n.", text: "where a trade-off was made" }]} />
      </Entry>

      <Entry title="Lists" note="Numbers only on the right-hand list, because only that one is a sequence.">
        <div className={`${styles.set} ${styles.wide}`}>
          <div className={styles.col}>
            <RuledList caption="[ CORE THREADS OF MY WORK ]" items={["Product design", "Design systems", "AI-native interfaces", "Front-end craft"]} />
          </div>
          <div className={styles.col}>
            <RuledList caption="[ HOW A PROJECT RUNS ]" items={["Frame the problem", "Explore", "Build", "Ship"]} numbered />
          </div>
        </div>
      </Entry>

      <Entry title="Panel" note="With a title, without one, and with a footer.">
        <div className={styles.set}>
          <Panel title="BASED IN CANADA">Product Designer for startups, non-profit organizations and next-gen brands / Design Content Creator.</Panel>
          <Panel>A plain box, for a note that needs a frame but no label.</Panel>
          <Panel title="AVAILABILITY" footer={<div style={{ marginTop: "var(--space-2)" }}><Button href="#">CONTACT</Button></div>}>Taking on one project from October.</Panel>
        </div>
      </Entry>

      <Entry title="Cursor label" note="Live: it follows the pointer over the box and switches wording while the button is held. Pointer devices only.">
        <CursorLabelDemo />
      </Entry>

      <Entry title="Prose" note={<>Capped at <span className={styles.token}>--measure</span> (58ch).</>}>
        <Prose>
          <p>Every project starts flat: a brief, before anyone has decided anything. It is easy to look at, and nothing in it has been resolved yet.</p>
          <p>The work is the pressure that follows. Each decision leaves a crease, and the shape that comes out of it is a record of the trade-offs made along the way.</p>
        </Prose>
      </Entry>

      <Entry title="Figure">
        <Figure caption="Fig. 1 — the flat state, before any pressure is applied.">
          <div className={styles.media}>MEDIA 16:9</div>
        </Figure>
      </Entry>

      <Entry
        title="Arc carousel"
        note="A conveyor, not a ring: each item is placed from its own progress, so the arc can be open at both ends. The shape is given as a chord and a rise — the radius follows — so a wide chord over a small rise is a long shallow sweep. Items fade through the first and last tenth, stay upright, and hovering or focusing one stops the clock where it is."
      >
        <div className={styles.stack}>
          <ArcCarousel chordRatio={0.9} rise={110} duration={20} aria-label="Arc carousel, default">
            {ARC_ITEMS.map(t => <a className={styles.chip} href="#" key={t}>{t}</a>)}
          </ArcCarousel>
          <ArcCarousel chordRatio={0.6} rise={190} duration={16} aria-label="Arc carousel, deeper arc">
            {ARC_ITEMS.slice(0, 3).map(t => <a className={styles.chip} href="#" key={t}>{t}</a>)}
          </ArcCarousel>
          <ArcCarousel chordRatio={0.9} rise={70} duration={14} pauseOnHover={false} aria-label="Arc carousel, no pause on hover">
            {ARC_ITEMS.map(t => <a className={styles.chip} href="#" key={t}>{t}</a>)}
          </ArcCarousel>
        </div>
      </Entry>

      <Entry title="Split" note="Two equal columns; they stack below 900px, start first.">
        <Split
          start={<Prose><p>Prose on one side, media on the other, is most of what a case study is. The pair stays in reading order when it stacks.</p></Prose>}
          end={<Figure caption="Fig. 2 — under load."><div className={styles.media}>MEDIA 16:9</div></Figure>}
        />
      </Entry>
    </div>
  );
}
