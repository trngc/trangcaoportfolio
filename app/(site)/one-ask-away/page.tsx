import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import Decisions, { type Decision } from "@/components/case/Decisions";
import { Columns, Prose, Section, Shot, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Clip, Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "One Ask Away",
  description: "A website and web app where McGill MMA students send alumni one short, scoped question instead of a cold message."
};

const MENU = [
  { id: "problem", title: "The problem" },
  { id: "idea", title: "Scope comes first" },
  { id: "website", title: "The website" },
  { id: "app", title: "The app" },
  { id: "decisions", title: "Decisions" },
  { id: "build", title: "Design to code" }
];

const DECISIONS: readonly Decision[] = [
  {
    question: "Why only three matches?",
    tension: "A directory of every alumnus looks generous, but it hands students the same problem LinkedIn does: too many people and no idea who to write to.",
    decision: "Students see three alumni at a time. Each card says why they match, what they help with and what they don't offer.",
    image: "one-ask-away/matches",
    alt: "Matches page with three alumni cards, each listing what they help with and what they don't offer"
  },
  {
    question: "How much should AI write?",
    tension: "The first line is where students freeze. But if AI writes the whole message, alumni get the same generic text they already ignore.",
    decision: "AI drafts the opener only. It is labelled, it can be edited, and it can be regenerated twice. The question itself is the student's to write.",
    image: "one-ask-away/ask",
    alt: "Ask page with an opener marked AI drafted, a topic picker and the student's own question"
  },
  {
    question: "What happens when an alumnus says no?",
    tension: "A silent no hurts the student. Having to explain a no is work for the alumnus, so most people just don't answer.",
    decision: "Declining takes a reason and a drafted note. The student sees that note, plus another alumnus who does cover the topic.",
    image: "one-ask-away/declined",
    alt: "A declined request showing the reason, the note and another alumnus worth considering"
  },
  {
    question: "Where does the call go afterwards?",
    tension: "My first version was a small pop-up with tags to tap. Quick to fill in, but tags don't capture what someone learned.",
    decision: "It became its own page and, after the PM's feedback, the tags became free text plus one drafted next step to edit. The app asks for it when the student comes back after a call.",
    image: "one-ask-away/reflect",
    alt: "Reflection page asking what stood out and how likely the student is to reach out again"
  }
];

export default function OneAskAwayPage() {
  return (
    <Story
      href="/one-ask-away"
      lead="A mentoring platform for students and alumni: one short, scoped question instead of a cold message."
      facts={[["Type", "McGill MMA capstone"], ["Role", "Product design + front end"], ["Year", "2026"]]}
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
          <p>One Ask Away connects students of McGill&apos;s <b>Master of Management in Analytics</b> with its alumni for one 15 or 20 minute call about one topic. I designed the website and the app from the first screen to the last, and built the front end.</p>
        </Prose>
        <Skills>Product Design, UX Writing, Design System, AI Interaction, Next.js, TypeScript, Tailwind</Skills>
      </Section>

      <Section id="idea" title="Scope comes first">
        <Prose>
          <p>The whole product rests on one rule: <b>alumni say what they will help with, and what is off the table, before anyone can write to them.</b> Students can only ask about topics that are already a yes.</p>
        </Prose>
        <Columns gap={20}>
          <Shot caption="Alumni pick up to four things they help with."><Pic name="one-ask-away/offerings" alt="Alumni onboarding: what will you help with?" className={b.rounded} /></Shot>
          <Shot caption="Then what they would rather not be asked."><Pic name="one-ask-away/off-the-table" alt="Alumni onboarding: what's off the table?" className={b.rounded} /></Shot>
        </Columns>
      </Section>

      <Section id="website" title="The website">
        <Prose>
          <p>The website has to win over two very different people with one page. It leads with the promise, then a small card shows the whole deal: one student, one alumnus, one ask. Below it are the three steps, <b>match, ask, reflect</b>.</p>
        </Prose>
        <Pic name="one-ask-away/website" alt="One Ask Away website: one ask away from the conversation that changes everything" className={b.rounded} />
      </Section>

      <Section id="app" title="The app, from both sides">
        <Prose>
          <h3 className="t-h4">Student: from three names to one sent ask</h3>
          <p>Read the scope, edit the opener, write one question, offer a few times. The last screen shows exactly what the alumnus will see.</p>
        </Prose>
        <Clip name="one-ask-away/student" label="A student opens a match, reads the scope, writes one question and sends the ask" className={b.rounded} />
        <Prose>
          <h3 className="t-h4">Alumnus: a clear yes or a kind no</h3>
          <p>Every request arrives with a topic, a length and a question. When one drifts outside the topics they chose, the app flags it, and saying no takes a reason and a drafted note.</p>
        </Prose>
        <Clip name="one-ask-away/alumnus" label="An alumnus opens a request marked scope check and prepares a kind decline" className={b.rounded} />
        <p className="t-small c-muted">Recorded in the working front end. All people and messages are made up.</p>
      </Section>

      <Section id="decisions" title="Four decisions that shaped it">
        <Decisions items={DECISIONS} />
      </Section>

      <Section id="build" title="Design to code">
        <Prose>
          <p>I wrote the design system before the screens: one warm accent, one typeface, thin lines instead of shadows, and copy rules like &ldquo;no exclamation marks&rdquo;. It lives in the code as tokens and shared components, with a page that shows them all.</p>
          <p>Then I built the front end in Next.js with Claude Code, one flow at a time: <b>36 pages</b> covering both sides, and three rounds of changes from the PM&apos;s feedback.</p>
        </Prose>
        <Pic name="one-ask-away/system" alt="Design system page with colour tokens and type scale" className={b.rounded} />
        <Prose>
          <p><b>Where it stands:</b> the front end runs on sample data. The team is defining matching, access and the backend for a pilot with the MMA community.</p>
        </Prose>
      </Section>
    </Story>
  );
}
