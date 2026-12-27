import type { Metadata } from "next";
import BackToTop from "@/components/case/BackToTop";
import BeforeAfter, { type Comparison } from "@/components/case/BeforeAfter";
import b from "@/components/case/case-blocks.module.css";
import CasePage, { CaseHero, Columns, Facts, Prose, Section, Shot } from "@/components/case/CasePage";
import Decisions, { type Decision } from "@/components/case/Decisions";
import Tabs from "@/components/case/Tabs";
import Wireframes, { type Wireframe } from "@/components/case/Wireframes";
import { Clip, Pic } from "@/components/ui/Media";
import s from "./specai.module.css";

export const metadata: Metadata = {
  title: "SPEC AI",
  description: "AI-powered design feedback across the entire workflow."
};

const NAV = [
  { id: "ui-audit", label: "UI Audit" },
  { id: "competitor-analysis", label: "Competive analysis" },
  { id: "technical-constraint", label: "Constraint" },
  { id: "wireframes", label: "Iteration" },
  { id: "trade-offs", label: "Trade-offs" },
  { id: "final-experience", label: "Final Experience" },
  { id: "whatsnext", label: "Next Steps" }
];

const WIREFRAMES: readonly Wireframe[] = [
  {
    image: "specai/wireframe-1", alt: "Wireframe: choose what to review",
    note: "Each category routes to a different system prompt. The UI hides the complexity, users pick intent, not instructions."
  },
  {
    image: "specai/wireframe-2", alt: "Wireframe: start a review by uploading",
    note: "Three input methods because designers don't all work the same way. The prompt needs context regardless of how it arrives."
  },
  {
    image: "specai/wireframe-3", alt: "Wireframe: audience and goal fields",
    note: "These fields define the evaluation lens before AI sees the design. Without audience and goal, feedback is generic. This is the prompt, designed as a form."
  },
  {
    image: "specai/wireframe-4", alt: "Wireframe: review presets",
    note: "Presets are saved prompt contexts, not just preferences. Choosing one changes what the AI optimizes for."
  },
  {
    image: "specai/wireframe-5", alt: "Wireframe: quick actions",
    note: "Quick actions are prompt templates surfaced as UI. Each one changes how the AI evaluates — not just what it looks at, but what criteria it optimizes for."
  }
];

const DECISIONS: readonly Decision[] = [
  {
    question: "Decision 1 — Force users to input context upfront?",
    tension: "Forcing users to define context upfront improved AI accuracy — but added friction before any value.",
    decision: "Make context optional, not required. Introduce presets to provide structure only when needed.",
    image: "specai/decision-1", alt: "Upload a frame screen with optional presets"
  },
  {
    question: "Decision 2 — Show reasoning vs hide it?",
    tension: "Showing full reasoning increased trust — but quickly became overwhelming. Hiding it entirely made the system feel like a black box.",
    decision: "Surface reasoning progressively during loading, then collapse it into clear, structured insights.",
    image: "specai/decision-2", alt: "Review in progress with collapsed reasoning steps"
  },
  {
    question: "Decision 3 — More depth or more usability in AI responses?",
    tension: "Detailed feedback improves quality, but long, dense responses are hard to scan and act on.",
    decision: "Surface key actions and highlights upfront, and collapse detailed explanations by default.",
    image: "specai/decision-3", alt: "Structured answer with key actions first"
  }
];

const COMPARISONS: readonly Comparison[] = [
  {
    before: {
      image: "specai/wireframe-1", alt: "Old start screen with eight review types",
      text: (
        <>
          <p>The experience was built around <b>defining context upfront</b>.</p>
          <p>Users had to choose what they were reviewing<br />before they could even start.</p>
        </>
      )
    },
    after: {
      image: "specai/after-1", alt: "New start screen with six quick intents",
      text: (
        <>
          <p>I shifted the flow from <i>setup</i> to <i>intent</i>.</p>
          <p>Instead of asking users to define everything first,<br />I focused on helping them <b>start with what they care about.</b></p>
        </>
      )
    }
  },
  {
    before: {
      image: "specai/wireframe-4", alt: "Old upload screen with presets at the bottom",
      text: (
        <>
          <p>Presets were placed at the bottom of the flow. Users had to choose one before starting — even if they didn’t fully understand what they needed.</p>
          <p>This made presets feel required, heavy, and easy to ignore</p>
        </>
      )
    },
    after: {
      image: "specai/after-2", alt: "New upload screen with an empty preset state",
      text: (
        <>
          <p>I redesigned presets as a <b>progressive layer</b>, not a blocker.</p>
          <p>I introduced a contextual empty state. and explains their value in context. When no preset is selected: users can still <b>start immediately</b></p>
        </>
      )
    }
  },
  {
    before: {
      image: "specai/before-3", alt: "Old upload area filling the screen",
      text: (
        <p>In the previous design, the upload area dominated the screen.<br />They are <b>hard to scan</b> multiple files, and no clear way to refine (e.g. rename)</p>
      )
    },
    after: {
      image: "specai/after-3", alt: "New compact upload component with a row of files",
      text: (
        <>
          <p>I redesigned the upload as a <b>compact, state-driven component.</b></p>
          <p>→ the drop zone collapses into a disabled state<br />→ files are displayed in a scannable layout<br />→ users can edit file names directly</p>
        </>
      )
    }
  }
];

const NEXT = [
  ["Real-time collaborative reviews", "Shared feedback across teams"],
  ["Developer-ready outputs", "Turning insights into tickets or handoff notes"],
  ["Learning from user patterns", "Making future reviews smarter over time"]
] as const;

export default function SpecAiPage() {
  return (
    <CasePage width={700} nav={NAV} phoneText="small">
      <CaseHero title="SPEC AI" lead="AI-powered design feedback" rest={["across the entire workflow"]} restTone="muted" phone={{ title: 70, lead: 25, rest: 22 }} />

      <div className={s.opening}>
        <Clip name="specai/hero" mobile="specai/hero-mobile" label="Spec AI reviewing a design" className={b.rounded} />
        <Facts items={[["ROLE", "Product Designer"], ["TIMELINE", "Winter 2026"], ["SKILL", "Visual Design, UX Strategy, Stakeholder Management"]]} />
        <div>
          <h2 className="t-small c-faint">BACKGROUND</h2>
          <Prose tone="ink">
            <p>As the <b>only designer</b> of the team, I built an AI-powered design review platform on <b>desktop</b> that helps designers analyze their work directly from their frames.</p>
            <p>The goal was to make feedback <b>more useful</b>, <b>reducing guesswork, improving clarity</b>, and turning reviews into a <b>structured, actionable process</b>.</p>
          </Prose>
        </div>
      </div>

      <Section id="ui-audit" title="UI Audit">
        <Prose><p>When I joined the team, the product already existed as a Figma plugin, a “ChatGPT for design review.”.</p></Prose>
        <ol className={s.issues}>
          <li className={`${b.panel} ${s.context}`}>
            <div className={s.plugins}>
              <Pic name="specai/plugin-frames" alt="Plugin screen: choose your frames" />
              <Pic name="specai/plugin-chat" alt="Plugin screen: chat with SpecAI" />
            </div>
            <h3 className="t-h4">1. No understanding of context.</h3>
            <p className="c-muted">User could select a frame, ask a question, and get AI feedback. Designers <b>didn’t know</b> what to ask and here was no understanding of <b>context (goals, system, audience)</b></p>
          </li>
          <li className={`${b.panel} ${s.slow}`}>
            <h3 className="t-h4">2. Responses took too long to generate.</h3>
            <p>Users were left staring at the <b>three dots</b>, unsure if it was working.</p>
            <Pic name="specai/three-dots" alt="Chat waiting on a reply, showing only three dots" />
          </li>
          <li className={b.panel}>
            <h3 className="t-h3">3. AI responses were long and unstructured.</h3>
            <p>This makes it harder for user to scan and harder to trust.</p>
            <div className={s.answers}>
              <Pic name="specai/long-answer" alt="A long wall of text from the assistant" className={b.rounded10} />
              <Pic name="specai/unstructured" alt="Close-up of the unstructured answer" className={b.rounded10} />
            </div>
          </li>
        </ol>
      </Section>

      <Section id="competitor-analysis" title="Competitive analysis">
        <Prose><p>After testing different tools, <b>two patterns</b> kept showing up:<br />Some tools <b>force structure.</b> others give <b>full freedom</b>.</p></Prose>
        <Tabs
          label="Competitors"
          tabs={[
            { name: "SPEC AI", detail: "specai.ai", panel: <Pic name="specai/tab-specai" alt="Strengths and weaknesses of Spec AI" /> },
            { name: "BEACON", detail: "onbeacon.ai", panel: <Pic name="specai/tab-beacon" alt="Strengths and weaknesses of Beacon" /> },
            { name: "DESIGN BUDDY", detail: "designbuddy.net", panel: <Pic name="specai/tab-design-buddy" alt="Strengths and weaknesses of Design Buddy" /> },
            { name: "UX PILOT", detail: "uxpilot.ai", panel: <Pic name="specai/tab-ux-pilot" alt="Strengths and weaknesses of UX Pilot" /> }
          ]}
        />
      </Section>

      <Section>
        <div className={`${s.gap} reveal`}>
          <h3 className="t-kicker">THE GAP</h3>
          <p className="t-h3">Designers don’t just need answers.<br />They need <i>guidance</i> on what to look at<br />and <i>freedom</i> to go deeper when needed.</p>
        </div>
      </Section>

      <Section>
        <div className={s.gap}>
          <h3 className="t-kicker">OPPORTUNITY FOR SPEC AI</h3>
          <p className="t-h2">A system that guides without <br />locking you in.</p>
          <p className="c-muted">Instead of choosing one direction, I designed a system where:</p>
          <dl className={s.system}>
            <div><dt>Categories</dt><dd>guide <b>the starting point</b></dd></div>
            <div><dt>Designers</dt><dd>can <b>continue asking deeper</b> questions</dd></div>
            <div><dt>The chat</dt><dd>is <b>restructured</b> for better scanning</dd></div>
          </dl>
        </div>
      </Section>

      <Section id="technical-constraint" title="Designing with AI Constraints">
        <Prose>
          <p>Behind the scenes, each type of feedback is handled by <b>a different AI agent</b>:</p>
          <p>To get accurate results, the system needs as much context as possible <b>before</b> generating a response. This <b>reduces</b> unnecessary token usage and helps route the request to the right agent.</p>
        </Prose>
        <Pic name="specai/agents" alt="Diagram of requests routed to different AI agents" className={b.rounded10} />
        <div className={`${b.statement} ${s.problem} reveal`}>
          <h3 className="t-kicker">THE MAIN PROBLEM</h3>
          <p className="t-h3">How to balance <i>user experience</i><br />against <i>tech constraints?</i></p>
        </div>
      </Section>

      <Section title="Wireframes">
        <Prose><p>I quickly draft a wireframe version from Figma Make.<br />Hover on each frame to learn more about the process.</p></Prose>
        <Wireframes frames={WIREFRAMES} />
      </Section>

      <Section id="wireframes" title="Iteration">
        <Prose>
          <h3 className="t-h4">The First Wrong Move</h3>
          <p>Working closely with the CEO, we explored the pros and cons of this direction through a series of workshops.</p>
          <p>To <b>improve AI result</b> quality, I drafted a flow where users had to <b>define everything upfront</b>: → what to review, what the context is, what the goals are</p>
        </Prose>
        <Columns>
          <Pic name="specai/first-move-1" alt="First flow, step 1" className={b.rounded10} />
          <Pic name="specai/first-move-2" alt="First flow, step 2" className={b.rounded10} />
          <Pic name="specai/first-move-3" alt="First flow, step 3" className={b.rounded10} />
          <Pic name="specai/first-move-4" alt="First flow, step 4" className={b.rounded10} />
        </Columns>
        <div className={`${b.statement} ${s.failed} reveal`}>
          <h3 className="t-kicker c-muted">WHY IT FAILED</h3>
          <p className="t-h2">It worked technically, but it broke the experience. Before getting any value, users had to go through multiple steps just to start.</p>
          <p className="c-muted">The &quot;aha moment&quot; came too late.</p>
        </div>
        <div className={s.insight}>
          <Pic name="specai/insight" alt="" />
          <div>
            <h3 className="t-kicker">INSIGHT</h3>
            <p className="t-h3">In AI products,<br />speed to first value matters more than perfect output.</p>
            <p className="t-h3">If users don’t see value immediately,<br />they don’t stay long enough to care about quality.</p>
          </div>
        </div>
      </Section>

      <Section title="Designing the System">
        <Prose tone="ink" className="reveal">
          <p>Instead of forcing structure, I introduced a system that guides it.</p>
          <p><b>Presets, progressive inputs, and agent routing</b><br />work together to shape the context without interrupting the flow.</p>
        </Prose>
        <Pic name="specai/choose-agent" alt="Start screen where users pick an AI agent" className={b.rounded10} />
        <Prose>
          <h3 className="t-h3 t-bold">Let users choose an AI agent right in the beginning</h3>
          <p>This helps the app route your request to the right AI agent for more accurate feedback</p>
        </Prose>
        <Prose tone="ink">
          <h3 className="t-h3 t-bold">Review Presets</h3>
          <p>Instead of asking users to explain everything every time,<br />I designed a system where context could be saved, reused, and applied instantly.</p>
        </Prose>
        <Columns template="1fr 1fr 1fr">
          <Shot caption="Emty state" place="above"><Pic name="specai/preset-empty" alt="Preset card with no presets yet" className={b.fill} /></Shot>
          <Shot caption="Default state" place="above"><Pic name="specai/preset-default" alt="Preset card with a preset selected" className={b.fill} /></Shot>
          <Shot caption="Switching presets" place="above"><Pic name="specai/preset-switch" alt="List of presets to switch between" className={b.fill} /></Shot>
        </Columns>
        <Prose>
          <h3 className="t-h3 t-bold">Review reasoning</h3>
          <p>Instead of static loading, the system reveals its thinking in real time, turning uncertainty into trust.</p>
        </Prose>
        <Columns template="260fr 378fr" gap={62}>
          <Pic name="specai/reasoning-1" alt="Collapsed reasoning steps" className={b.rounded10} />
          <Pic name="specai/reasoning-2" alt="Expanded reasoning steps" className={b.rounded10} />
        </Columns>
        <Prose>
          <h3 className="t-h3 t-bold">Structured answer</h3>
          <p>Feedback is structured into severity, impact, source and actions, so users can scan fast and act immediately.</p>
        </Prose>
        <Pic name="specai/structured-answer" alt="Feedback grouped by severity, impact, source and action" />
        <Prose>
          <h3 className="t-h3 t-bold">Canvas mapping</h3>
          <p>Each finding is mapped directly to the design, so users instantly see where and why it matters.</p>
        </Prose>
        <Pic name="specai/canvas-mapping" alt="Findings pinned onto the reviewed design" className={b.rounded10} />
      </Section>

      <Section id="trade-offs" title="The trade-offs">
        <Decisions items={DECISIONS} />
      </Section>

      <Section id="final-experience" title="Final experience">
        <Prose><p>The final product gives designers the structure they need to begin and the depth they need to keep going, without ever feeling like a form to fill out..</p></Prose>
        <BeforeAfter slides={COMPARISONS} />
      </Section>

      <Section title="What I learned">
        <Prose>
          <p>Designing AI products isn’t just about making the model smarter.<br />It’s about shaping how users experience intelligence.</p>
          <p>Through this project, I learned that:</p>
          <p>
            → <b>context matters more than prompts</b>: relevant feedback starts with the right setup<br />
            → <b>speed is about perception, not just performance</b>: visibility builds trust<br />
            → <b>AI feedback needs hierarchy</b>: users need clarity before depth<br />
            → <b>good AI UX hides complexity</b>: the system can stay structured without feeling rigid
          </p>
          <p><b>The goal was not only to make AI feel powerful, but also make it feel usable.</b></p>
        </Prose>
      </Section>

      <Section id="whatsnext" title="What’s next">
        <ul className={s.next}>
          {NEXT.map(([title, detail]) => (
            <li key={title}><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ul>
        <Prose><p>The next step is making feedback not only useful, but also adaptive to user flow.</p></Prose>
      </Section>

      <BackToTop />
    </CasePage>
  );
}
