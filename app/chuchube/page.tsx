import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import CasePage, { CaseHero, Columns, Facts, Prose, Section } from "@/components/case/CasePage";
import { Clip, Pic } from "@/components/ui/Media";
import s from "./chuchube.module.css";

export const metadata: Metadata = {
  title: "Chuchube Workflow",
  description: "An AI orchestration layer for engineering team (ongoing project)."
};

const NAV = [
  { id: "the-problem", label: "The Problem" },
  { id: "user-testing", label: "User Testing" },
  { id: "solution", label: "Solution" },
  { id: "next-steps", label: "Next Steps" }
];

const ALL_AT_ONCE = [...Array.from({ length: 8 }, (_, i) => `Question ${i + 1}`), "↓", "USERS SCROLLLLLLLLLL"];
const ONE_BY_ONE = ["Question 1", "↓", "User answers", "↓", "Graph updates", "↓", "Does Q2 still matter?", "↓", "Yes → ask", "No → remove", "↓", "Next highest-impact question"];

export default function ChuchubePage() {
  return (
    <CasePage width={700} nav={NAV} progress rhythm={80} phoneText="small">
      <CaseHero
        size="compact"
        title="Chuchube Workflow"
        lead="An AI orchestration layer"
        rest={["for engineering team", "(ongoing project)"]}
        tags={["PRODUCT DESIGN", "CONVERSATION DESIGN", "AI ORCHESTRATION", "DESIGN SYSTEM", "SHIPPED IN REACT"]}
        phone={{ title: 50, lead: 25 }}
      />

      <div className={s.opening}>
        <Pic name="chuchube/hero" alt="Chuchube canvas with a graph of agents" eager />
        <Facts items={[["ROLE", "Founding Product Designer"], ["TIMELINE", "May 2026 - Present"], ["SKILL", "Design Tokens, Component Architecture, AI Interaction Design, 0 → 1 Product"]]} />
        <div>
          <h2 className="t-small c-faint">BACKGROUND</h2>
          <Prose tone="ink">
            <p>Chuchube Workflow is a pre-seed AI orchestration platform for engineering teams. I joined as founding product designer and own design end to end, from product design, the design system, to shipping the UI directly in the React codebase.</p>
            <p>About Chuchube:</p>
            <p>Engineering teams already run multiple AI agents in parallel. The problem is that those agents work in isolation, none of them knows what the others are doing. Merging their output produces conflicts, duplicated work, and broken dependencies, and the engineer&apos;s job quietly shifts from writing code to cleaning up after their own agents.</p>
            <p>Website:<br /><span className="c-gold">Chuchube Workflow - Describe a feature. A team of AI agents ships it.</span></p>
          </Prose>
        </div>
        <Clip name="chuchube/website" label="Chuchube website" />
        <Prose tone="ink">
          <p>For the first phase, I focused on the core experience around the <b>Chat Composer and the Chat ↔ Canvas interaction</b>.</p>
        </Prose>
        <Columns template="537fr 143fr" gap={20}>
          <Pic name="chuchube/canvas-chat" alt="Canvas with the chat panel open" className={b.rounded} />
          <Pic name="chuchube/chat" alt="Chat panel asking a question" className={b.rounded} />
        </Columns>
      </div>

      <Section title="Chat interaction">
        <p className={`t-small c-muted ${s.aside}`}>I focused heavily on the chat experience because it is the primary interaction surface between users and the product.</p>
        <Pic name="chuchube/journey" alt="User journey from vague input to editing the graph in chat" className={b.rounded} />
      </Section>

      <Section id="the-problem" title="From vague input to an executable graph">
        <Prose tone="ink">
          <h3 className="t-h4">Core problem</h3>
          <p>Users always start with <b>underspecified prompts.</b> At the same time, LLM confidence is imperfect.<br />When the planner lacks enough context, it compensates by asking the user a series of technical questions.</p>
          <p>In the existing flow, multiple questions were presented at once, creating a long response that users had to <b>scroll through and parse before they could move forward.</b></p>
        </Prose>
        <Clip name="chuchube/old-flow" label="The old flow asking many questions at once" />
      </Section>

      <Section title="Investigating the roots cause">
        <Prose tone="ink">
          <p><b>I keep the loop testing &lt;-&gt; talking with the swe team</b></p>
          <p>The planner was designed to ask whenever its confidence dropped below 99.9%. The LLM pipeline worked as intended, but there was no rule defining which questions/decisions were actually worth escalating to the user.</p>
          <p>A low-confidence decision isn&apos;t necessarily a question worth asking. Some answers already exist in the repository. Others are reversible and can be changed later. The system was not defined to distinguish between them.</p>
        </Prose>
      </Section>

      <Section id="user-testing" title="Usability Testing">
        <Prose tone="ink">
          <p>I tested the clarification flow with <b>3 design partners</b> to understand how users responded to increasingly technical questions.</p>
          <p>Users were generally comfortable with the first few questions, but frustration started to appear around <b>question 4 to 5</b> because the questions are pretty technical and require focus.</p>
          <p>So I set a provisional limit of <b>5 questions with the right to skip</b>, <b>User will be asked questions once at a time.</b> This assumption will continue to be validated in beta testing.</p>
        </Prose>
      </Section>

      <Section title={<>If we simply cap the planner at five questions, <b>which five should it ask?</b></>} />

      <Section title="Finding the decision patterns">
        <Prose tone="ink">
          <p><b>We planned to test ~100 real requests, working in <i>batches</i>.</b></p>
          <p><b>1st batch:</b> We selected 9–10 real requests across different planning scenarios to identify recurring patterns. For each request, we compared the user’s prompt with the resulting graph to identify decisions the user had never provided, or questions that were minor enough to skip.</p>
          <p>We then refined the planner based on these patterns and tested the next batch of requests. We repeated this <b>test → identify patterns → refine → retest</b> loop throughout the 100 requests to continuously improve the question-asking logic.</p>
        </Prose>
      </Section>

      <Section id="solution" title="Solution: Decision Registry">
        <Prose tone="ink"><p>From these 10 real requests, I created a Decision Registry to document the decisions the planner had to make. Here is an example:</p></Prose>
        <Pic name="chuchube/registry" alt="Decision registry table: decision, what the prompt left out, options and class" className={b.rounded} />
        <Prose tone="ink">
          <ol>
            <li>Changing nodes or edges, decisions can change the graph direction. → <b>structural</b></li>
            <li>Changing content within a node, decisions can be safely assumed and changed later → <b>reversible</b></li>
            <li>Cannot fixed after planned, decisions require additional caution because of their impact -&gt; <b>destructive</b></li>
          </ol>
        </Prose>
        <div className={s.insight}>
          <p className="c-muted">INSIGHT</p>
          <h3 className="t-h2">Not every missing detail deserves a question and the registry revealed three different types of decisions.</h3>
        </div>
        <Prose tone="ink">
          <p>The registry catalogues the decisions found across 10 planning runs. For each decision, I documented what the planner needed, whether the repository could already answer it, what would happen if the assumption was wrong, and how difficult it would be to reverse the decisions.</p>
          <p>This helped me identify which decisions should be answered automatically and which ones needed user input.</p>
        </Prose>
        <Clip name="chuchube/registry-scroll" label="Scrolling through the full decision registry" className={b.rounded} />
      </Section>

      <Section title="Three rules for questioning strategy">
        <ol className={s.rules}>
          <li>
            <h3>1. If the repository already knows -&gt; don&apos;t ask</h3>
            <Pic name="chuchube/rule-1" alt="package.json listing Tailwind" />
            <p>package.json already has Tailwind v4.</p>
            <p>→ <b>Don&apos;t ask.</b></p>
          </li>
          <li>
            <h3>2. If it&apos;s reversible → assume</h3>
            <Clip name="chuchube/rule-2" label="Changing an assumed default theme" />
            <p>Instead of:</p>
            <p>What should the default theme be?</p>
            <p>UI: <b>Default theme: Light</b> / Change</p>
            <p>→ Users still have control, but don&apos;t need to answer another question.</p>
          </li>
          <li>
            <h3>3. If it&apos;s structural or destructive → ask</h3>
            <Pic name="chuchube/rule-3" alt="Planner asking one structural question" />
            <p>→ Ask questions that has high impacts on the graph.</p>
          </li>
        </ol>
        <Prose tone="ink">
          <p>Even after filtering out questions, multiple structural/destructive decisions may still remain.</p>
          <p>The planner asks the <b>highest-impact decision first</b>, then reevaluates what information is still missing.</p>
        </Prose>
        <Columns gap={30} align="stretch">
          <div className={s.flow}>{ALL_AT_ONCE.map((line, i) => <p key={i}>{line}</p>)}</div>
          <div className={s.flow}>{ONE_BY_ONE.map((line, i) => <p key={i}>{line}</p>)}</div>
        </Columns>
        <Prose tone="ink"><p>Asking questions sequentially also changed the planning logic itself. Each answer can alter the graph, which means a question that looked necessary at the beginning may become irrelevant after the previous decision is resolved.</p></Prose>
      </Section>

      <Section title="Results">
        <Prose tone="ink"><p>Across the same 9 requests, the framework reduced the median number of questions from <b>6 to 1</b>, and the total from <b>51 to 9</b>. Three requests required no questions at all.</p></Prose>
        <Pic name="chuchube/result-1" alt="Result, screen 1" className={b.lifted} />
        <Pic name="chuchube/result-2" alt="Result, screen 2" className={b.lifted} />
        <Pic name="chuchube/result-3" alt="Result, screen 3" className={b.lifted} />
        <Pic name="chuchube/result-4" alt="Result, screen 4" className={b.lifted} />
        <Pic name="chuchube/result-5" alt="Result, screen 5" className={b.lifted} />
      </Section>

      <Section id="next-steps" title="Next steps">
        <Prose tone="ink">
          <p>Remaining work in Chat</p>
          <p><b>1. Reasoning display</b><br />The core flow we discussed from the beginning. Phase list while planning, verdict-first while streaming, collapsed state when complete, and editable decision chips. <b>Not yet designed.</b></p>
          <p><b>2. Graph → Chat (reference)</b><br />Lasso a region on the canvas and drag it into Chat, where it becomes a token in the prompt</p>
          <p><b>3. Chat → Graph (highlight)</b><br />Hover over a statement in Chat and highlight the related node(s) on the canvas. This makes the reasoning more traceable because users can see <b>which part of the graph the response is referring to.</b></p>
          <p><b>4. Prompt scope</b><br />What does each message apply to: the entire graph, the selected region, or a specific node?</p>
          <p>The scope needs to be visible <b>before the message is sent</b>, otherwise users may not know what they are actually asking the planner to modify.</p>
          <p><b>5. Multiple concurrent requests in Chat</b><br />Based on the PlanJob model: Request A may be running, Request B may be queued, and Request C may be waiting for clarification.</p>
          <p>Chat therefore becomes more than a linear conversation. It needs to support <b>multiple planning requests and their individual states.</b></p>
          <p><b>6. History vs. active state</b><br />The brief/history should remain separate from the active Chat flow. The direction has been agreed on, but the UX has not yet been designed.</p>
        </Prose>
      </Section>
    </CasePage>
  );
}
