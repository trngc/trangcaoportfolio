import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import CasePage, { CaseHero, Facts, Prose, Section } from "@/components/case/CasePage";
import { Clip, Pic, type MediaName } from "@/components/ui/Media";
import type { ReactNode } from "react";
import s from "./espresso.module.css";

export const metadata: Metadata = {
  title: "Espresso UI",
  description: "A mature design system for enterprises and startups, built to be read by AI."
};

const NAV = [
  { id: "foundation", label: "Foundation" },
  { id: "component", label: "Components" },
  { id: "testing", label: "Testing" },
  { id: "findings", label: "Major Finds" },
  { id: "solution", label: "Solution" },
  { id: "next-step", label: "Next Steps" }
];

const USER_STATES = ["Sending", "Sent", "Delivered", "Failed", "Editing"];
const ASSISTANT_STATES = ["Generating", "Completed", "Error", "Interrupted", "Regenerating"];

/** Numbered point on the left, picture on the right. */
function Point({ image, alt, children }: { image: MediaName; alt: string; children: ReactNode }) {
  return (
    <li className={s.point}>
      <p>{children}</p>
      <Pic name={image} alt={alt} className={b.lifted} />
    </li>
  );
}

function States({ name, states }: { name: string; states: readonly string[] }) {
  return (
    <div>
      <p>{name}</p>
      {states.map(state => <p key={state}>└── {state}</p>)}
    </div>
  );
}

export default function EspressoPage() {
  return (
    <CasePage width={760} nav={NAV} rhythm={80} phoneText="small">
      <div className={s.hero}>
        <CaseHero title="A MATURE DESIGN SYSTEM" lead="For enterprises and startups" rest={["built to be read by AI."]} restTone="muted" phone={{ title: 26, lead: 20 }} />
      </div>

      <div className={s.opening}>
        <Pic name="espresso/hero" alt="Espresso UI logo, a coffee cup" className={`${b.rounded10} ${s.heroImg}`} eager />
        <Facts phoneStack items={[
          ["ROLE", "Design System Designer"],
          ["TIMELINE", "Feb 2026 - Present"],
          ["SKILL", "Design System, Shadcn/ui, MCP Integration, Vibe Code, Tokens, Variables, Dev Hand-off."]
        ]} />
        <div className={s.why}>
          <div>
            <h2 className="t-small c-faint">Why EspressoUI exists</h2>
            <Prose tone="ink">
              <p>Most design systems are built for one audience: humans. But AI tools now sit between <b>design and code,</b> parsing components, generating variants, and writing implementation. A system that wasn&apos;t built with machines in mind becomes <b>a bottleneck the moment a team tries to plug it into an AI workflow</b>.</p>
              <p>I worked with other 3 design system designers to build a design system that works for all three readers from day one: <b>Startup Founder</b>, <b>Developers</b>, and <b>AI agents</b> that interpret it.</p>
            </Prose>
          </div>
          <Pic name="espresso/team" alt="Video call with the design system team on a laptop" className={s.team} />
        </div>
      </div>

      <Section id="foundation" title="Foundation & principles" note="The rules that our teams has agreed to comply when building the components">
        <ol className={s.points}>
          <Point image="espresso/architecture" alt="Dialog component split into its layers">
            <b>Architecture.</b> Component structure follows the <b>shadcn/ui pattern</b>. I built the system from small, reusable components. Each component has one clear responsibility and can be combined with others to create more complex components.
          </Point>
          <Point image="espresso/naming" alt="Button variants named by role and size">
            <b>Naming.</b> I named components by their purpose, role and size, not appearance. For example, <b>Primary</b> describes the role of a button, while <b>Blue</b> describes a color that may change over time. This makes the system easier to maintain as the product evolves.
          </Point>
          <Point image="espresso/auto-layout" alt="Auto-layout spacing values on a component">
            <b>Auto-layout discipline.</b> Components use the spacing, padding, and sizing values already defined in the system. Designers don’t introduce arbitrary values for individual components, keeping the layout consistent across the product.
          </Point>
          <Point image="espresso/variants" alt="Variant and content properties of a component">
            <b>Variants &amp; properties.</b> Role props like <b>variant</b> and <b>size</b> have a fixed list of options because they define how the component behaves. Content props like <b>label</b>, <b>icon</b>, and <b>slot</b> are flexible for user to adjust. This creates a predictable component API with clear boundaries around what users can change and which configurations the system supports.
          </Point>
        </ol>
      </Section>

      <Section id="component" title="Components I've shipped" note="I owned nine components across three kinds of problem.">
        <Prose>
          <p><b>Containers - Card and Dialog.</b> Both are flexible containers that can hold different types of content, so focused on defining what they should support and how they should behave when content grows.</p>
          <p>For Dialog, I decided that the component should control its own height: the body scrolls while the header and footer stay in place.</p>
          <p>Card took a different direction. I decided not to force very different use cases into one configurable component, I kept six separate card components because for example a dashboard metric and a pricing table need different structures.</p>
          <p><b>Stateful - Upload, Progress, and Search.</b><br />Upload was the more complex one because it has two levels of state: the dropzone has its own state, while each uploaded file has an independent lifecycle (uploading, complete, or failed), and can also be removed at any point. I had to define which states should change together and which should remain independent.</p>
          <p>Search presented a different challenge: it needed to support filtering and clearing within the same field without either action competing with the input itself.</p>
          <p><b>Content-driven - Messages, Composer, Pagination, and Toast.</b><br />These components change based on the content or data they receive rather than having many visual variants. Pagination, for example, changes its available controls depending on whether the user is on the first, middle, or last page. Toast supports four semantic types and one text action. This became a useful example of a broader rule I established: when a single action is attached to a piece of content, it should behave like a link rather than a button.</p>
        </Prose>
        <Clip name="espresso/components" label="Espresso UI components in use" className={b.rounded} />
        <Prose><p>After each component, I get feedback from the founder and sync up with the best practices we discover.</p></Prose>
      </Section>

      <Section title="Messages Component" note="While working on this component, I realized that the message component is becoming very important in the age of AI. So I decided to take a deeper look into how this component could be designed more effectively,">
        <Prose><p>Below are some of the principles I discovered within human &amp; AI conversations, and how to structure the reasoning experience in a way that feels clear and intuitive.</p></Prose>
        <Prose>
          <ol className={s.principles}>
            <li>
              <b>User message ≠ AI message</b><br />→ They have different lifecycles, so I designed different state machine for each of them.
              <div className={s.states}><States name="UserMessage" states={USER_STATES} /><States name="AssistantMessage" states={ASSISTANT_STATES} /></div>
            </li>
            <li><b>Error / Stop / Regenerate matter just as much as the normal states</b><br />→ AI UX isn&apos;t just “loading → done.” With AI, users often interact <b>while the process is still happening</b>: they can stop, retry, regenerate, resume, or switch between different versions.</li>
            <li><b>What the AI is doing is also content</b><br />→ Thinking, tool calls, reasoning, and citations all need to be designed as part of the message.</li>
            <li><b>A message is more than just text</b><br />→ A single message can contain text + code + tables + charts + images + actions...</li>
            <li><b>The message shouldn&apos;t dictate its layout</b><br />→ The same message component should work across chat, side panels, canvases, multi-agent workspaces, and more.</li>
          </ol>
        </Prose>
        <Clip name="espresso/messages" label="Message component states" className={b.rounded} />
      </Section>

      <Section id="testing" title="Testing with Claude Code">
        <Prose>
          <p>We finished the component library and connected it to Claude Code through MCP to see whether an AI agent could actually build with it. I leveraged all the Hackathon and startup project I have to test espressoUI.<br />The agent had access to every component, token, and variant, but its not able to know how to use each value properly.</p>
          <p>We saw this most clearly with surfaces: the system had four tokens for background levels (bg/Surface, bg/Panel, bg/Panel-raised, and bg/Overlay), AI agent does not know well when each one should be used.</p>
        </Prose>
      </Section>

      <Section id="findings" title="Major finds">
        <ol className={s.points}>
          <Point image="espresso/find-1" alt="Interface where every layer uses the same surface">
            It defaulted most elements to Surface, so some of the interfaces lost its visual hierarchy. This was especially obvious in dark mode, where everything looked like one dark layer.
          </Point>
          <Point image="espresso/find-2" alt="Interface with too many stacked background levels">
            On more complex screens, it stacked too many background levels together, using Panel, Panel-raised, and Overlay where they weren&apos;t needed. The result felt heavy and inconsistent.
          </Point>
          <Point image="espresso/find-3" alt="Interface with unnecessary borders">
            Borders is added randomly. Whether a border exists or not depends on what sits beneath When the background levels weren&apos;t creating enough separation, it added borders to panels and cards that shouldn&apos;t have had them. For example, a Panel doesn&apos;t need a border.
          </Point>
        </ol>
        <Prose>
          <p><b>Buttons had the same problem.</b> Claude could usually tell when to use ghost, link, or destructive because their roles were relatively clear.<br />But for the primary vs secondary. It would sometimes make a supporting action primary.</p>
          <p>A button becomes primary because of <b>the role its action plays on the screen</b>. There should usually be one main action, with other actions taking a secondary role. That relationship wasn&apos;t defined anywhere in the library, so Claude had no way to make that distinction consistently.</p>
        </Prose>
        <div className={`${b.insight} ${s.insight}`}>
          <h3 className="t-kicker c-muted">INSIGHT</h3>
          <p className="t-h4">These were the pattern we kept seeing in websites created by AI: the agent knew which options were available, but not the reasoning behind choosing one over another.</p>
        </div>
      </Section>

      <Section id="solution" title="Solution - Building a schema">
        <Prose>
          <p>Purpose of the schema: <b>to turn the design decisions behind the components into rules that an AI could actually follow,</b> it will include all the decisions that aren&apos;t obvious from the Figma file.</p>
          <ul>
            <li>what a component is for</li>
            <li>when to use it and when not to</li>
            <li>how its properties relate to each other</li>
            <li>which combinations are valid</li>
            <li>how it should behave in edge cases</li>
          </ul>
          <p>For example, instead of only defining four background tokens, the schema can explain how they relate to each other and what kind of content belongs at each level. Instead of only listing Button variants, it defines the hierarchy and context that determine when each variant should be used.</p>
          <p>The goal was to make the system <b>predictable</b>. A designer can infer these rules from context; the schema makes them explicit enough for both designers, developers, and AI agents to follow.</p>
        </Prose>
        <Clip name="espresso/schema" label="Component schema being used by an AI agent" className={b.rounded} />
      </Section>

      <Section title="Why I choose YAML">
        <Prose>
          <p>This schema has three requirements:</p>
          <ul>
            <li>The machine must be able to <b>query it</b>, retrieve exactly one field without reading the entire page.</li>
            <li>It must support <b>prose</b>, rules like &quot;use_when&quot; and border rules cannot be compressed into symbolic notation.</li>
            <li>It must be <b>readable and editable by humans</b>.</li>
          </ul>
        </Prose>
        <Prose>
          <h3 className="t-h4">YAML is the right fit because:</h3>
          <p><b>Real fields.</b> &quot;dialog.usage.dont_use_when&quot; is an actual path so that he server can return exactly that field.</p>
          <p><b>Natural prose.</b> Block scalars (&gt;) let you write an entire paragraph while keeping it as a single field.</p>
          <p><b>Human-editable.</b> The ones who have to maintain it <b>are designers</b>. It should be in a format that designers can understand and edit, no matter how technically sound it is.</p>
          <p><b>Enforces completeness.</b> Every component follows the same set of fields. If &quot;dont_use_when&quot; is missing, you can see it immediately rather than having to read through the file to discover it.</p>
        </Prose>
      </Section>

      <Section title="Who owns the rules? In the world before AI" note="Bringing this initiative of building a schema to the team, i was wondering how they solve this in the past before AI exists">
        <Prose>
          <p><b>Developers</b> own the enforceable half. Types, props, anything that compiles. variant is a union of X values, a developer writes that. But a developer doesn&apos;t decide what the six values are.</p>
          <p><b>Designers</b> own the judgment. When something is primary rather than secondary, a border depending on the contrast with the surface beneath it.</p>
          <p>Writing it down falls into the gap between the two. Designer leave notes on figma. The designer knew it, the developer asked, then the designer answered.</p>
          <p>On the teams with a mature design system, this is called usage documentation (Eg: Polaris, Carbon, and Spectrum). But these are sually written by designers, then reviewed by developers. But it&apos;s written for people to read, as prose, on a docs site.</p>
          <p>What I&apos;m doing differs in one way: writing it in a form a machine can query, and nobody has standardised it.<br />For Espresso UI, I wrote the component rules as YAML, with one schema per component. It captures things that types cannot: the component&apos;s purpose, valid combinations, when to use it, when not to use it, and rules that depend on context.</p>
        </Prose>
      </Section>

      <Section id="next-step" title="What's next">
        <Prose>
          <p>Besides creating components, I am about making the system legible to people who don&apos;t open Figma.</p>
          <ul>
            <li><b>Documentation layer</b>: usage guidelines, do&apos;s and don&apos;ts, accessibility notes per component.</li>
            <li><b>MCP template</b>; exposing tokens and component metadata so AI tools can read the system directly.</li>
            <li><b>Prompt template</b>: a structured prompt format developers can use to generate implementation from any Espresso component.</li>
            <li><b>Dev handoff notes</b>: short, opinionated guides for engineers working in React + Tailwind environments.</li>
          </ul>
        </Prose>
      </Section>
    </CasePage>
  );
}
