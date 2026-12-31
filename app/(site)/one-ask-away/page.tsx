import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import Decisions, { type Decision } from "@/components/case/Decisions";
import { Columns, Prose, Section, Shot, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Clip, Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "One Ask Away",
  description: "A website and web app where McGill MMA students ask alumni one focused question and get a 30-minute call."
};

const MENU = [
  { id: "problem", title: "The problem" },
  { id: "website", title: "The website" },
  { id: "app", title: "The app" },
  { id: "decisions", title: "Decisions" },
  { id: "change", title: "What changed" }
];

const DECISIONS: readonly Decision[] = [
  {
    question: "What makes a question easy to answer?",
    tension: "An empty message box gets \u201ccan I pick your brain?\u201d. A long form gets nothing.",
    decision: "Pick one topic, then write one or two sentences. All six topics stay visible, and the ones this mentor offers are in bold, so students know where a yes is likely before they write.",
    image: "oaa/ask",
    alt: "Ask page with six topics, two of them in bold, and a short question typed below"
  },
  {
    question: "Why only three matches?",
    tension: "A directory of every alumnus looks generous, but it hands students the same problem LinkedIn does: too many people and no idea who to write to.",
    decision: "Students name a priority and see three mentors picked for it. Each card gives the role, the offer in the mentor's own words, and one button.",
    image: "oaa/matches",
    alt: "Three mentor cards picked for interview preparation, one of them selected"
  },
  {
    question: "When do you agree on a time?",
    tension: "If the time comes after the yes, both sides are back to writing emails about calendars.",
    decision: "The student picks an open slot before sending. The ask stays in view next to the calendar, so the mentor gets a topic, a length and a time to say yes to.",
    image: "oaa/book",
    alt: "Calendar, time slots and a summary of the ask side by side"
  },
  {
    question: "What if nobody answers?",
    tension: "Silence is what makes people stop asking.",
    decision: "Mentors have 48 hours. After that the student is matched with someone else, and Rematch has its own tab, so a missed ask has a next step instead of an ending.",
    image: "oaa/asks",
    alt: "Your MMA Asks page with Active, Past and Rematch tabs and two scheduled calls"
  }
];

export default function OneAskAwayPage() {
  return (
    <Story
      href="/one-ask-away"
      lead="A mentoring platform for McGill MMA: one focused question to an alumnus, one 30-minute call."
      facts={[["Role", "Co-founder, Product Lead"], ["Live at", "oneaskaway.ca"], ["Year", "2026"]]}
      menu={MENU}
    >
      <Section id="problem" title="Asking for help is awkward on both sides">
        <Columns gap={40}>
          <Prose>
            <h3 className="t-h4">Students freeze</h3>
            <p>They want advice from someone who has made the same move. They find that person on LinkedIn, don&apos;t know how to open, and often get no answer when they do.</p>
          </Prose>
          <Prose>
            <h3 className="t-h4">Alumni tune out</h3>
            <p>Many would like to give back. What they get is &ldquo;can I pick your brain?&rdquo;, with no topic, no time limit and no way to say what they can actually help with.</p>
          </Prose>
        </Columns>
        <Prose>
          <p>One Ask Away connects students of McGill&apos;s <b>Master of Management in Analytics</b> with its alumni. Every ask is <b>one question, one 30-minute call, and a reply within 48 hours</b>. I&apos;m one of three co-founders in a team of five, and I designed the website and the app.</p>
        </Prose>
        <Skills>Product Design, UX Writing, Interaction Design, Next.js, TypeScript</Skills>
      </Section>

      <Section id="website" title="The website: people first">
        <Prose>
          <p>The page opens on the community itself. Students&apos; questions and mentors&apos; offers float around the headline, and scrolling flies you through them. You read a few asks before anyone explains the product.</p>
        </Prose>
        <Clip name="oaa/fly" label="The One Ask Away home page: cards with students' questions and mentors' offers drift past as you scroll" className={b.rounded} />
        <p className="t-small c-muted">
          See it live at{" "}
          <a href="https://www.oneaskaway.ca/" target="_blank" rel="noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>oneaskaway.ca</a>
        </p>
      </Section>

      <Section id="app" title="The app: from one question to a booked call">
        <Prose>
          <p><b>Ask, match, book, talk.</b> Four steps, one decision on each screen. The interface stays black and white, and colour only shows up when something is settled: green for a finished step, blue for a booked call.</p>
        </Prose>
        <Clip name="oaa/flow" label="A student picks a topic, writes one question, chooses a mentor, books a time and sees the ask accepted" className={b.rounded} />
        <p className="t-small c-muted">Shown with made-up people and companies.</p>
      </Section>

      <Section id="decisions" title="Four decisions that shaped it">
        <Decisions items={DECISIONS} />
      </Section>

      <Section id="change" title="What changed from the first version">
        <Prose>
          <p>I designed the first version in May and built its front end in Next.js with Claude Code. It promised a referral, came in warm clay, and also covered call notes and a dashboard for the program.</p>
          <p>The live one is simpler. It focuses on the part everything else depends on: getting one student and one mentor into the same call.</p>
        </Prose>
        <Columns gap={20}>
          <Shot caption="May 2026: the first version."><Pic name="oaa/first-version" alt="First version of the website, with a clay headline: one ask becomes one referral" className={b.rounded} /></Shot>
          <Shot caption="Now: live and open to MMA 2026 and 2027."><Pic name="oaa/live-version" alt="Live website, black on white, with people's cards around the headline" className={b.rounded} /></Shot>
        </Columns>
      </Section>
    </Story>
  );
}
