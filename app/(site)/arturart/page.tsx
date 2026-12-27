import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import CasePage, { CaseHero, Columns, Facts, Prose, Section } from "@/components/case/CasePage";
import { Eye, Warning } from "@/components/ui/icons";
import { Pic } from "@/components/ui/Media";
import s from "./arturart.module.css";

export const metadata: Metadata = { title: "Artur.art", description: "Bridging artists and admirers through design." };

const NAV = [
  { id: "the-problem", label: "The Problem" },
  { id: "solution", label: "Solution" },
  { id: "user-testing", label: "User Testing" },
  { id: "ux-audit", label: "UX Audit" },
  { id: "structure-and-wireframing", label: "Wireframing" },
  { id: "uikit", label: "Rebuild UI Kit" },
  { id: "result", label: "Result" },
  { id: "end", label: "Next Steps" }
];

const SCENARIOS = [
  { quote: "“I want to find art I like”", expect: "See artworks they like", actual: "Get lost with ArturArt services" },
  { quote: "“I want something custom”", expect: "AI services helping users get what they want", actual: "Get lost with processing the next steps" },
  { quote: "“I want a print”", expect: "Choose print option", actual: "Users are able to choose print option and check out." },
  { quote: "“I want a mural or painting”", expect: "Users want to work with the artists", actual: "Get lost with processing the next steps" }
];

const SOLVED = ["🧭 Clear Starting Point", "🔗 One Connected Journey", "✨ Clear Next Steps After AI feature", "🎨 Seamless Artist Matching"];

export default function ArturArtPage() {
  return (
    <CasePage width={700} nav={NAV} progress rhythm={125}>
      <CaseHero
        title="Artur.art"
        lead="Bridging artists and admirers"
        rest={["through design"]}
        tags={["UIUX", "SYSTEM DESIGN", "TOKEN DESIGN", "RESPONSIVE WEBSITE"]}
        phone={{ title: 50, lead: 25 }}
      />

      <div className={s.opening}>
        <Pic name="arturart/hero" alt="Artur.art website on two tablets" eager />
        <Facts items={[["ROLE", "UI/UX Designer"], ["TIMELINE", "Feb 2025 - Dec 2025"], ["SKILL", "UX design, Design System, Prototyping, Stakeholder Management"]]} />
        <div>
          <h2 className="t-small c-faint">BACKGROUND</h2>
          <Prose tone="ink" size={18}>
            <p>Artur.art offers the <b>Tindart platform</b>, where people swipe through artworks, just like Tinder, to quickly find and buy the pieces they love.</p>
            <p>Ahead of Artur.art’s official launch in December 2025, I redesigned Artur.art’s website to <b>improve</b> <b>clarity, consistency, and user engagement</b>. My work included <b>auditing</b> the original site, conducting <b>user testing</b>, and crafting a new design system that increased clarity of purpose and reduced handoff time by <b>50%</b>.</p>
          </Prose>
        </div>
      </div>

      <Section id="the-problem" title="The Problem">
        <Prose size={18}>
          <p>At the start, Artur.art’s website had major issues:</p>
          <ul>
            <li><b>Inconsistent UI</b> components caused confusion and visual noise</li>
            <li>Navigation <b>lacked hierarchy</b>, making content hard to find</li>
            <li>Developers spent <b>excessive time</b> restyling components due to <b>missing standards</b></li>
          </ul>
        </Prose>
        <div className={s.stack}>
          <p className="t-small c-muted">The original Website</p>
          <Pic name="arturart/original-1" alt="Original website, page 1" />
          <Pic name="arturart/original-2" alt="Original website, page 2" />
          <Pic name="arturart/original-3" alt="Original website, page 3" />
          <Pic name="arturart/original-4" alt="Original website, page 4" />
        </div>
      </Section>

      <Section id="solution" title="Solution">
        <Prose size={18}>
          <p><b>Design a clear user flow that guides users through the information hierarchy while also simplifying the structure to speed up development.</b></p>
          <p>I led the UX research and design system overhaul, created prototypes in Figma, and worked with the dev lead to build scalable tokens. The process included:</p>
          <ul>
            <li><b>User Testing</b> – Interviewed art gallery visitors and walked them through the website to test navigation and identify usability issues.</li>
            <li><b>Design System Overhaul</b> – Rebuilt the UI Kit around two main colors and added components to support dark mode.</li>
            <li><b>Scalable Foundations</b> – Built design tokens to ensure visual consistency, flexibility, and easy scaling across the platform.</li>
          </ul>
        </Prose>
      </Section>

      <Section id="user-testing" title="User Testing">
        <Prose size={18}>
          <p>To validate the website and Tindart experience within the time constraint, we leveraged and interviewed <b>visitors to</b> <b>L’Original Art Galery</b>, whose owner also conceptualized Tindart. During the survey, we:</p>
          <ul>
            <li>Introduced <b>around 70 visitors</b> to ArturArt site.</li>
            <li>Asked whether they understood the services the website offers.</li>
            <li>Observed how easily they navigated the site and interacted with Tindart.</li>
          </ul>
        </Prose>
        <Pic name="arturart/testing" alt="Visitors trying the website at the gallery" />
        <Prose size={18}>
          <p><b>Overall:</b></p>
          <ul>
            <li>Users struggled to understand the site structure and primary actions.</li>
            <li><b>65%</b> of test users <b>could not</b> find the “Tindart” feature <b>within 10 seconds</b>.</li>
          </ul>
        </Prose>
      </Section>

      <Section id="ux-audit" title="UX Audit and User Flow Analysis">
        <Prose size={18}>
          <h3 className="t-h3">User Flow Analysis</h3>
          <p><b>Current User Flow</b> <i>from users’ perspective</i>:</p>
          <p>I tried to match the current flow with user journey, and the curent flow barely match user expectation.</p>
        </Prose>
        <ul className={s.scenarios}>
          {SCENARIOS.map(({ quote, expect, actual }, i) => (
            <li key={quote}>
              <p className={s.number}>SCENARIO <b>0{i + 1}</b></p>
              <h4>{quote}</h4>
              <details open>
                <summary><Eye size={19} className={s.good} /> What users expect</summary>
                <p>{expect}</p>
              </details>
              <details open>
                <summary><Warning size={19} className={s.bad} /> What actually happens</summary>
                <p>{actual}</p>
              </details>
            </li>
          ))}
        </ul>
        <Prose size={18}>
          <p><b>Observed problems:</b></p>
          <ul>
            <li>High cognitive load</li>
            <li>Loss of user momentum</li>
            <li>Unclear value proposition per step</li>
            <li>Users unsure “<b>What do I do next?</b>”</li>
          </ul>
        </Prose>
        <Prose size={18} tone="ink">
          <p><b>Root cause:</b><br />The platform is organized by <b>features</b>, not by <b>user intent</b>.</p>
        </Prose>
        <hr className={b.rule} />
        <Prose size={18}>
          <h3 className="t-h3">UX Audit</h3>
          <p>What I analyzed:</p>
          <ul>
            <li>Navigation structure and page hierarchy</li>
            <li>Component consistency across pages</li>
            <li>Typography, spacing, and color usage</li>
            <li>Accessibility basics (contrast, readability)</li>
          </ul>
        </Prose>
        <Prose size={18}>
          <p>Key Findings:</p>
          <ul>
            <li><b>Inconsistent components</b> increased cognitive load</li>
            <li>Navigation <b>lacked</b> <b>clear hierarchy</b>, making content hard to locate</li>
            <li>Visual styles were <b>manually</b> created, slowing development</li>
            <li>There is <b>no reusable</b> <b>system</b> for developers to speed up implementation</li>
          </ul>
        </Prose>
        <Prose size={18}>
          <p><b>-&gt; Design Process:</b></p>
          <ul>
            <li>Information Architecture &amp; Wireframing</li>
            <li>Design System Creation</li>
            <li>Iteration &amp; Usability Testing</li>
            <li>Final UI &amp; Handoff</li>
          </ul>
        </Prose>
      </Section>

      <Section id="structure-and-wireframing" title="Structure & Wireframing">
        <Prose size={18}>
          <p>Based on these insights from user testing, we focused on <b>recreate user flows</b> to create a clear, consistent, and intuitive experience that would guide visitors through the website and make all functionalities immediately understandable</p>
        </Prose>
        <Columns>
          <div className={s.stack}><p className="c-muted">Before</p><Pic name="arturart/wireframe-before" alt="Wireframe before" className={b.rounded10} /></div>
          <div className={s.stack}><p className="c-muted">After</p><Pic name="arturart/wireframe-after" alt="Wireframe after" className={b.rounded10} /></div>
        </Columns>
        <hr className={b.rule} />
        <h3 className="t-h3">What the Wireframe Solved</h3>
        <Columns gap={20}>
          {SOLVED.map(text => <p key={text} className={`${b.solve} center`}>{text}</p>)}
        </Columns>
      </Section>

      <Section id="uikit" title="Rebuild UI Kit">
        <Prose size={18}>
          <p>Based on these insights from UI Audit, we focused on <b>overhauling the UI kit</b> to create a clear, consistent, and intuitive experience that would guide visitors through the website and make Tindart’s functionality immediately understandable</p>
        </Prose>
        <div className={s.stack}>
          <p className="c-muted">Before</p>
          <div className={`${s.kit} ${s.kitBefore}`}>
            <Pic name="arturart/kit-before-1" alt="Old UI kit, buttons and inputs" />
            <Pic name="arturart/kit-before-2" alt="Old UI kit, cards and type" />
          </div>
        </div>
        <div className={s.stack}>
          <p className="c-muted">After</p>
          <div className={s.kit}>
            <Pic name="arturart/kit-after-1" alt="New UI kit, buttons" />
            <Pic name="arturart/kit-after-2" alt="New UI kit, inputs and states" />
          </div>
        </div>
        <hr className={b.rule} />
        <Prose size={18}>
          <p>By <b>nesting the new components into bigger systems</b>, I could build larger components with more complexity without pushing back on time constraints.</p>
        </Prose>
        <div className={s.stack}>
          <Pic name="arturart/nested-1" alt="Navigation built from nested components" />
          <Columns template="441fr 249fr">
            <Pic name="arturart/nested-2" alt="Artwork grid built from nested components" />
            <Pic name="arturart/nested-3" alt="Filter panel built from nested components" />
          </Columns>
        </div>
        <hr className={b.rule} />
        <Prose size={18}>
          <h3 className="t-h3">Design Tokens</h3>
          <p>I created <b>semantic and primitive design tokens</b> for major components to minimize miscommunication around spacing, colors, and typography.</p>
        </Prose>
        <Pic name="arturart/tokens" alt="Table of semantic and primitive tokens" />
      </Section>

      <Section id="result" title="Before vs. After">
        <Prose size={18}>
          <p>After redesigning the design system and tokens, my team began applying it to the website. Here is an example showing improvements in <b>consistency, uniformity, and aesthetics.</b></p>
        </Prose>
        <Columns gap={24}>
          <Prose size={18}>
            <p className="center">Before</p>
            <Pic name="arturart/result-before" alt="How it works section before" />
            <ul>
              <li>Steps lack clear visual sequence.</li>
              <li>Confusing, standalone icons (calculator, cart) that distract.</li>
              <li>Small text; steps are visually separate.</li>
            </ul>
          </Prose>
          <Prose size={18}>
            <p className="center">After</p>
            <Pic name="arturart/result-after" alt="How it works section after" />
            <ul>
              <li>Rich, artistic background (better branding).</li>
              <li>Clear sequential numbering (1, 2, 3) added.</li>
              <li>Icons removed; focus is on sequential text and images.</li>
              <li>Text is clearer; steps are unified against the background.</li>
            </ul>
          </Prose>
        </Columns>
      </Section>

      <Section id="end" title="Next steps">
        <Prose size={18}>
          <p>From now until the website launch, the next steps are finalizing the design system and tokens, prototyping and testing the redesigned pages with users, iterating based on feedback, and collaborating with developers to ensure a seamless launch.</p>
        </Prose>
      </Section>
    </CasePage>
  );
}
