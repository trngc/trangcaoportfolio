import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import Decisions, { type Decision } from "@/components/case/Decisions";
import { Columns, Prose, Section, Shot, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Clip, Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "One Ask Away",
  description: "A website and web app where one short, scoped question to an alumnus can grow into a job referral."
};

const MENU = [
  { id: "problem", title: "The problem" },
  { id: "idea", title: "Scope comes first" },
  { id: "website", title: "The website" },
  { id: "app", title: "The app" },
  { id: "decisions", title: "Decisions" },
  { id: "program", title: "For the program" },
  { id: "build", title: "Design to code" }
];

const DECISIONS: readonly Decision[] = [
  {
    question: "Why only three matches?",
    tension: "A directory of every alumnus looks generous, but it hands students the same problem LinkedIn does: too many people and no idea who to write to.",
    decision: "Students see three alumni at a time. Each card says why they match, what they help with and what they don't offer.",
    image: "one-ask/matches",
    alt: "Matches page with three alumni cards, each listing what they help with and what they don't offer"
  },
  {
    question: "How much should AI write?",
    tension: "The first line is where students freeze. But if AI writes the whole message, alumni get the same generic text they already ignore.",
    decision: "AI drafts the opener only. It is labelled, it can be edited, and it can be regenerated twice. The question itself is the student's to write.",
    image: "one-ask/ask",
    alt: "Ask page with an opener marked AI drafted, a topic picker and the student's own question"
  },
  {
    question: "What happens when an alumnus says no?",
    tension: "A silent no hurts the student. Having to explain a no is work for the alumnus, so most people just don't answer.",
    decision: "Declining takes a reason and a drafted note. The student sees that note, plus another alumnus who does cover the topic.",
    image: "one-ask/declined",
    alt: "A declined request showing the reason, the note and another alumnus worth considering"
  },
  {
    question: "Where does the call go afterwards?",
    tension: "My first version was a pop-up with tags to tap, the next one a page of forms. Both asked for work at the moment people want to close the laptop.",
    decision: "Now notes are taken during the call and the page arrives already filled in: what was learned, and two things to work on next. The student reads it, saves it and moves on.",
    image: "one-ask/reflect",
    alt: "Page after a call listing three things learned and two priorities for the student"
  },
  {
    question: "Who decides that a student is ready?",
    tension: "A referral puts the alumnus's own name on the line. A score made by AI would be fast, and nobody would stand behind it.",
    decision: "The alumnus answers one question with four possible answers, and \u201cCan't say\u201d is one of them. AI suggests an answer and shows what it heard in the call. The person chooses.",
    image: "one-ask/rubric",
    alt: "Notes after a second call: strengths, a closed gap, and one question about whether to refer the student"
  }
];

export default function OneAskAwayPage() {
  return (
    <Story
      href="/one-ask-away"
      lead="A mentoring platform for students and alumni, where one short, scoped question can grow into a job referral."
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
          <Shot caption="Alumni pick up to four things they help with."><Pic name="one-ask/offerings" alt="Alumni onboarding: what will you help with?" className={b.rounded} /></Shot>
          <Shot caption="Then what they would rather not be asked."><Pic name="one-ask/off-the-table" alt="Alumni onboarding: what's off the table?" className={b.rounded} /></Shot>
        </Columns>
      </Section>

      <Section id="website" title="The website">
        <Prose>
          <p>The first headline promised a conversation. The new one says what people hope comes out of it: <b>one ask becomes one referral</b>. Next to it, a small card shows the whole deal: one student, one question, inside the scope.</p>
        </Prose>
        <Pic name="one-ask/website" alt="One Ask Away website: one ask becomes one referral, beside a card with a student's question" className={b.rounded} />
      </Section>

      <Section id="app" title="The app, from first ask to referral">
        <Prose>
          <h3 className="t-h4">1. The student sends one ask</h3>
          <p>Read the scope, edit the opener, write one question, offer a few times. The last screen shows exactly what the alumnus will see.</p>
        </Prose>
        <Clip name="one-ask/student" label="A student opens a match, reads the scope, writes one question and sends the ask" className={b.rounded} />
        <Prose>
          <h3 className="t-h4">2. The call turns into something to work on</h3>
          <p>Notes are taken while they talk. Afterwards the student gets two priorities in the alumnus&apos;s own words. Weeks later she closes one, and he hears about it with proof attached.</p>
        </Prose>
        <Clip name="one-ask/after" label="A call ends, the student reviews what she learned, closes a gap and shares the project with the alumnus" className={b.rounded} />
        <Prose>
          <h3 className="t-h4">3. The alumnus refers someone he knows</h3>
          <p>Past students stay on a short watching list with what he noted about them. When a role opens, the introduction is drafted and he only has to check it and send.</p>
        </Prose>
        <Clip name="one-ask/alumnus" label="An alumnus reads an update from a past student, opens his watching list and sends her a referral" className={b.rounded} />
        <p className="t-small c-muted">Recorded in the working front end. All people and messages are made up.</p>
      </Section>

      <Section id="decisions" title="Five decisions that shaped it">
        <Decisions items={DECISIONS} />
      </Section>

      <Section id="program" title="What the program gets to see">
        <Prose>
          <p>The program director&apos;s page shows no notes and no names. It shows how far the cohort got, and which skills alumni keep naming, so the next workshop can be about the right thing.</p>
        </Prose>
        <Shot caption="Sample numbers."><Pic name="one-ask/program" alt="Cohort dashboard with a referral funnel and the skill gaps alumni flag most" className={b.rounded} /></Shot>
      </Section>

      <Section id="build" title="Design to code">
        <Prose>
          <p>I wrote the design system before the screens: one warm colour, one typeface, thin lines instead of shadows. The rules sit in the code next to the components. The main button is black, clay with a spark means AI suggested it, and a recommended choice gets an outline, never a fill.</p>
          <p>Then I built the front end in Next.js with Claude Code, one flow at a time: <b>37 pages</b> covering both sides and the program, with three rounds of changes from the PM&apos;s feedback.</p>
        </Prose>
        <Pic name="one-ask/system" alt="Clay and neutral colour scales, with the three button and outline rules" className={b.rounded} />
        <Prose>
          <p><b>Where it stands:</b> the front end runs on sample data. The team is defining matching, access and the backend for a pilot with the MMA community.</p>
        </Prose>
      </Section>
    </Story>
  );
}
