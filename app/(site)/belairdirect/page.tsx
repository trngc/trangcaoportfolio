import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import Decisions, { type Decision } from "@/components/case/Decisions";
import { Columns, Prose, Section, Shot } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "BelairDirect: the friction worth keeping",
  description: "A self-initiated look at belairdirect's mobile quote flow, and the one form field that is worth its friction."
};

const MENU = [
  { id: "flow", title: "The flow" },
  { id: "compare", title: "Three insurers" },
  { id: "hypothesis", title: "My hypothesis" },
  { id: "decisions", title: "Decisions" },
  { id: "edge", title: "The edge case" },
  { id: "unknown", title: "What I don't know" },
  { id: "reflection", title: "Reflection" }
];

const DECISIONS: readonly Decision[] = [
  {
    question: "How do people learn why, before they type?",
    tension: "People hesitate because they don't know why the address is needed, or whether it is safe. Belair already wrote the reassurance, but it lives in a paragraph no one scans. I missed it completely myself, and Nielsen Norman estimates that people read only 20 to 28% of the words on a page.",
    decision: "Anchor the why with icons. A pin stands for purpose: this is about your driving. A lock stands for privacy: your data is safe.",
    image: "belair/decision-why",
    alt: "The commute window before and after. After, two short lines with a pin and a lock replace the paragraph"
  },
  {
    question: "What do they get back for it?",
    tension: "People complete the window but never feel the value of precise pricing.",
    decision: "Answer with a reward that fits their own data. In this case, a low-mileage driver sees their daily distance and that they are saving.",
    image: "belair/decision-reward",
    alt: "The commute window before and after. After, it says 22 km a day, well below the Montréal average"
  },
  {
    question: "What if I change jobs next month?",
    tension: "Some people underreport when nothing says it matters. Others hesitate for an honest reason, the same one I had: the answer may change.",
    decision: "A quiet line beside the button: \u201cBy continuing, I confirm these are my current addresses.\u201d The word \u201ccurrent\u201d makes it a snapshot. People can honestly agree to it, and Belair gets a real declaration.",
    image: "belair/decision-current",
    alt: "The commute window before and after. After, a line beside the button confirms the current addresses"
  }
];

const INSURERS = [
  { name: "belairdirect", ask: "Exact addresses on a map", rest: "High accuracy, high friction", image: "belair/ask-map", alt: "Two address fields and a route on a map" },
  { name: "Sonnet", ask: "A number you type in", rest: "An estimate, low friction", image: "belair/ask-text", alt: "A field for the daily commute in kilometres" },
  { name: "TD Insurance", ask: "Four ranges to choose from", rest: "An estimate, low friction", image: "belair/ask-buckets", alt: "Four ranges of daily distance, one selected" }
] as const;

export default function BelairDirectPage() {
  return (
    <Story
      href="/belairdirect"
      title="The friction worth keeping"
      lead="A self-initiated look at belairdirect's mobile quote flow, and the one moment that made me rethink what I assumed about form design."
      facts={[["Type", "Mini case study"], ["Field", "Insurance UX"], ["Year", "2026"]]}
      menu={MENU}
    >
      <Section id="flow" title="A quote in 3 minutes and 24 seconds, with one stop">
        <Prose>
          <p>I went through the quote flow on my phone as a 24-year-old first-time driver in Montréal, with a stopwatch running. It delivers on its promise of simple insurance, except for <b>one window that asks for your exact home and work addresses on a map</b>.</p>
          <p>It stopped me with three questions:</p>
          <ul>
            <li>Why do they need my exact work address just for a quote?</li>
            <li>Sonnet didn&apos;t ask this. Why does Belair?</li>
            <li>What happens if I&apos;m not comfortable sharing it?</li>
          </ul>
        </Prose>
      </Section>

      <Section id="compare" title="Three insurers, three ways to ask how far you drive">
        <Columns template="repeat(3, 1fr)" gap={20}>
          {INSURERS.map(({ name, ask, rest, image, alt }) => (
            <div key={name}>
              <Pic name={image} alt={alt} />
              <h3 className="t-h4" style={{ marginTop: 14 }}>{name}</h3>
              <p className="t-small c-muted">{ask}. {rest}.</p>
            </div>
          ))}
        </Columns>
        <Prose>
          <p><b>Belair is the outlier.</b> They ask for something competitors deliberately avoid. Why would they?</p>
        </Prose>
      </Section>

      <Section id="hypothesis" title="My hypothesis: precise pricing is their edge">
        <Prose>
          <p>I don&apos;t work at belairdirect and can&apos;t see their strategy. This is my best read from the outside, and the rest of the case study runs on it.</p>
          <p>Sonnet trusts people to estimate. TD groups them into ranges. Belair works the distance out. For someone who drives little, that means a better quote: a 22 km/day commuter isn&apos;t paying for a 30 km/day commuter in the same range. <b>Remove the friction and you remove the advantage.</b></p>
          <h3>Can&apos;t people lie, or switch jobs?</h3>
          <p>They can, but I think Belair doesn&apos;t need every number to be right. It needs a pattern across thousands of people that is sharper than its competitors&apos; estimates.</p>
          <h3>What about people who won&apos;t share an address?</h3>
          <p>Someone who is just shopping has every reason to hesitate, and some will close the tab. That is a real cost. So the question became: <b>how do we make people feel the value of precision before they pay for it in privacy?</b></p>
        </Prose>
      </Section>

      <Section id="decisions" title="Keep the field, fix the framing">
        <Decisions items={DECISIONS} />
        <p className="t-small c-muted">Screens redrawn with made-up addresses.</p>
      </Section>

      <Section id="edge" title="What do you tell someone who drives a lot?">
        <Prose>
          <p>Showing a reward worked for people who drive little. It broke right away for everyone else: nobody feels good about &ldquo;you drive 80 km a day, so you&apos;re paying more&rdquo;. Precise pricing has winners and losers, and I wanted to design for both without lying to either.</p>
        </Prose>
        <Shot caption="The message for high mileage, with a way to a discount through automerit®, Belair's safe driving program.">
          <Pic name="belair/high-mileage" alt="80 km a day. Above the Montréal average. Safe driving with automerit can earn up to 25% off" className={b.panel} />
        </Shot>
        <Columns gap={40}>
          <Prose>
            <h3>Say &ldquo;above the average&rdquo;?</h3>
            <p>It can feel like being called out. Without it, the automerit® pitch comes out of nowhere. <b>I kept it</b>: it explains the pitch, and matches what other drivers see.</p>
          </Prose>
          <Prose>
            <h3>Link to automerit® right there?</h3>
            <p>A link pulls people out of the quote. Saying nothing leaves them unprepared for the price. <b>I planted a seed</b>: &ldquo;We&apos;ll show you how after your quote.&rdquo;</p>
          </Prose>
        </Columns>
      </Section>

      <Section id="unknown" title="What I don't know">
        <Columns gap={40}>
          <Prose>
            <h3>I assumed that</h3>
            <ul>
              <li>the window serves both pricing and legal needs</li>
              <li>people who drive a lot see higher quotes</li>
              <li>joining automerit® goes with staying longer</li>
              <li>Belair knows how many people leave at this window</li>
            </ul>
          </Prose>
          <Prose>
            <h3>On day one I&apos;d ask</h3>
            <ul>
              <li>How many people leave at this window today?</li>
              <li>Has the team tried making the address optional?</li>
              <li>How do legal and compliance see this moment?</li>
              <li>How do brokers feel about how automerit® is presented?</li>
            </ul>
          </Prose>
        </Columns>
      </Section>

      <Section id="reflection" title="A form field is a business decision in disguise">
        <Prose>
          <p>Before this, I&apos;d have said a good flow means fewer fields and less friction. Now I think people don&apos;t mind spending time. <b>They mind not knowing why.</b> Thirty seconds is fine if you understand what those seconds buy you.</p>
          <p>So instead of &ldquo;can we remove this field?&rdquo;, I ask &ldquo;what is this field doing for the business, and does the user know?&rdquo; Sometimes you keep the field and fix the framing. Sometimes you cut it.</p>
        </Prose>
      </Section>
    </Story>
  );
}
