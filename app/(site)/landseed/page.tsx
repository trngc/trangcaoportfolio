import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import CasePage, { Brief, CaseHero, Columns, Prose, Section } from "@/components/case/CasePage";
import Finding from "@/components/case/Finding";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./landseed.module.css";

export const metadata: Metadata = { title: "Tay Ridge Village", description: "Designing clarity and trust across the home-discovery journey." };

const QUESTIONS = ["\"Is this community right for me?\"", "\"What are the homes actually like?\"", "\"What happens if I want to take the next step?\""];

const IMPROVEMENTS = [
  "From fragmented sections → a clear narrative flow",
  "From equal visual weight → intentional hierarchy",
  "From information-heavy blocks → scannable, decision-supporting content",
  "From abrupt CTAs → trust-building decision moments"
];

function Tagged({ name, tag, alt }: { name: MediaName; tag: "Before" | "After"; alt: string }) {
  return (
    <div className={s.tagged}>
      <Pic name={name} alt={alt} />
      <span>{tag}</span>
    </div>
  );
}

export default function LandseedPage() {
  return (
    <CasePage width={1280} rhythm={130}>
      <CaseHero size="large" title="Tay Ridge Village" lead="Designing clarity and trust" rest={["across the home-discovery journey"]} restTone="muted" tags={["UIUX", "BRANDING", "WORDPRESS", "RESPONSIVE WEB"]} phone={{ title: 50, lead: 25, rest: 22 }} wide={{ rest: 44, titleGap: 53 }} />
      <Pic name="landseed/hero" alt="Tay Ridge Village website pages" className={s.cover} eager />

      <Brief facts={[
        ["Role", "UI/UX Designer"],
        ["Timeline", "Novemeber 2025 - Present"],
        ["Skills", "UX Research Review & Synthesis, User Journey Mapping, Visual Design, Interface Design, Interaction Design, Prototyping, Stakeholder Management"]
      ]}>
        <h3 className="t-h4 c-faint">Background</h3>
        <p>Tay Ridge Village is a <b>community-led housing project</b>. The homepage needed to help users understand the value of the homes, explore options, and feel confident reaching out — without feeling rushed or marketed to.</p>
        <p>When I joined, the website was already built in Wix with a very minimal interface. My role was to <b>reassess existing research</b>, <b>user journeys</b>, and <b>content</b>, then <b>redesign the homepage flow</b> to improve clarity, build trust, and support confident decision-making—without introducing aggressive marketing patterns or disrupting the project’s values.</p>
      </Brief>

      <Section title="The Problem">
        <Columns gap={30} align="center">
          <Prose size={18}>
            <ul className={s.loose}>
              <li>Users were asked to process <b>a lot of information</b> at once — home features, community values, and next steps — with <b>little hierarchy</b>.</li>
              <li>The page felt <b>visually monotone</b>, and <b>transitions</b> between sections were <b>unclear</b>, making it harder for users to move confidently from learning to exploring.</li>
            </ul>
          </Prose>
          <Pic name="landseed/problem" alt="The original homepage" className={b.fill} />
        </Columns>
      </Section>

      <section className={s.goals}>
        <h2 className="t-h2">Design goals</h2>
        <Prose size={18}>
          <p>To create a structured flow that <b>guides users</b> through the <b>content hierarchy</b> while<b> keeping the design simple</b> enough to support<b> faster development.</b></p>
          <ul>
            <li><b>Reduce cognitive</b> load while preserving key information</li>
            <li>Create a <b>clear flow</b> from understanding → exploring → connecting</li>
            <li>Build <b>trust</b> without using aggressive marketing patterns</li>
            <li>Keep the experience calm, accessible, and human</li>
          </ul>
        </Prose>
      </section>

      <Section title="Research & Re-Validation Phase">
        <Prose size={18}>
          <p>Before proposing changes, I needed to <b>re-ground the design in real user needs</b>.</p>
          <p><b>What I reviewed</b></p>
          <ul>
            <li>Existing content and site structure</li>
            <li>User journeys already defined by the team</li>
            <li>Interview notes and qualitative feedback</li>
            <li>Business goals vs. user goals</li>
          </ul>
          <p>I intentionally avoided “performative fixes” and focused on understanding <b>what decisions users were actually trying to make</b>.</p>
        </Prose>
      </Section>

      <Section title="User Journey Analysis">
        <h3 className="t-h3 t-bold">Primary user intent</h3>
        <div className={s.intent}>
          <Prose size={18}><p>From research and interviews, I identified that users were trying to answer <b>3 core questions:</b></p></Prose>
          {QUESTIONS.map((question, i) => (
            <div key={question} className={s.question}><span className="t-h3 t-bold">0{i + 1}</span><p><b>{question}</b></p></div>
          ))}
        </div>
        <Prose size={18}>
          <h3 className="t-h3 t-bold">What the user journey analysis revealed</h3>
          <p>The biggest insight was that <b>information was present, but not sequenced to match user thinking</b>.</p>
          <p className={s.examples}><b>Example of specific findings:</b></p>
        </Prose>
        <div className={s.findings}>
          <Prose size={18}>
            <ul><li>Navigation <b>doesn’t reflect</b> the primary user journey</li></ul>
            <Finding image="landseed/finding-1" alt="Explore with us grid with six equal cards">
              <p><b>From research and intent, users want to:</b></p>
              <ol><li>Understand the homes</li><li>See examples</li><li>Decide whether to reach out</li></ol>
              <p><b>But what we see:</b></p>
              <ul><li>Treats everything as equal (Community, The Homes, About Us, Lifestyle)</li><li>Doesn’t guide first-time users</li><li>Includes “Log In” (irrelevant for new visitors)</li></ul>
            </Finding>
          </Prose>
          <Prose size={18}>
            <ul><li>The content is <b>dense</b> and <b>hard</b> <b>to scan</b></li></ul>
            <Finding image="landseed/finding-2" alt="Homepage intro made of long paragraphs">
              <p><b>Issue</b></p>
              <ul><li>Multiple paragraphs of text</li><li>No bullets, highlights, or visual hierarchy</li><li>Same visual weight across all copy</li></ul>
              <p><b>This forces users to:</b></p>
              <ul><li>Read carefully</li><li>Synthesize on their own</li><li>Work harder than necessary</li></ul>
              <p>This is <b>cognitive load</b>, not simplicity.</p>
            </Finding>
          </Prose>
          <Prose size={18}>
            <ul><li>Features and home models were <b>separated visually</b>, even though users mentally grouped them</li></ul>
            <Finding image="landseed/finding-3" alt="Home features shown apart from the home models">
              <p><b>1. What users are trying to do</b><br />“Features” = abstract understanding<br />“Home models” = concrete validation<br />Users naturally expect:Features → examples immediately after</p>
              <p><b>2. What the page was doing instead</b><br />“Home Features” was presented as a self-contained section<br />“Explore / Our Homes” appeared as a separate section, visually disconnected</p>
              <p>From a UX standpoint, this creates a <b>forced context switch.</b></p>
            </Finding>
          </Prose>
          <Prose size={18}>
            <ul><li><b>Trust-building elements</b> (like testimonials) were <b>missing</b> before key decision points</li></ul>
            <Finding image="landseed/finding-4" alt="Next steps list with ten steps">
              <p><b>Issue</b></p>
              <p>Before guiding users toward the next steps, they need reassurance and trust-building elements</p>
              <ul><li>Testimonials</li><li>Resident quotes</li><li>“What happens next”</li><li>Reassurance like “No obligation” or “Just a conversation”</li></ul>
            </Finding>
          </Prose>
        </div>
      </Section>

      <Section title="4. Wireframe Redesign">
        <Prose size={18}><p>I redesigned the structure to follow the <b>user’s mental progression</b>, not the site map.</p></Prose>
        <Columns gap={40}>
          <div className={s.stack}><p><b>Old wireframe</b></p><Pic name="landseed/wireframe-old" alt="Old wireframe" className={b.fill} /></div>
          <div className={s.stack}><p><b>New wireframe</b></p><Pic name="landseed/wireframe-new" alt="New wireframe" className={b.fill} /></div>
        </Columns>
        <h3 className="t-h3">Key improvements of the new wireframe</h3>
        <Columns gap={30}>
          {IMPROVEMENTS.map((text, i) => (
            <div key={text} className={s.improvement}><span className="t-h3 t-bold">0{i + 1}</span><p><b>{text}</b></p></div>
          ))}
        </Columns>
      </Section>

      <Section title="UI Enhancement">
        <Prose size={18}><p>Only after structure was validated did I enhance the UI. The goal was <b>not to add marketing tricks</b>, but to quietly support user confidence through visual hierarchy and rhythm.</p></Prose>
        <h3 className="t-h3">Key UI Enhancements</h3>

        <Columns gap={30} align="center">
          <Prose size={18}>
            <p><b>1. Consistent UI system for clarity and trust</b></p>
            <p>I <b>unified</b> cards, buttons, and content blocks into a <b>consistent</b> <b>visual system</b> so users don’t need to relearn patterns as they move through the page.</p>
            <ul>
              <li>Card styles and spacing are <b>predictable</b></li>
              <li>Buttons <b>behave consistently</b> across sections</li>
              <li>Visual language supports accessibility and <b>ease of use</b></li>
            </ul>
          </Prose>
          <Tagged name="landseed/ui-1-after" tag="After" alt="Unified cards and buttons" />
        </Columns>
        <hr className={`${b.rule} ${s.break}`} />

        <Prose size={18}>
          <p><b>2. Hierarchy through typography &amp; spacing</b></p>
          <ul>
            <li>Clear section prioritization</li>
            <li>Shorter, more scannable copy</li>
            <li>Stronger headings where decisions happen</li>
          </ul>
        </Prose>
        <Columns template="610fr 705fr" gap={31} align="center">
          <Tagged name="landseed/ui-2-before" tag="Before" alt="Section before the hierarchy pass" />
          <Tagged name="landseed/ui-2-after" tag="After" alt="Section after the hierarchy pass" />
        </Columns>
        <hr className={`${b.rule} ${s.break}`} />

        <Prose size={18}>
          <p><b>3. Visual rhythm to reduce monotony without adding noise</b></p>
          <ul>
            <li>Related sections <b>flow naturally</b> into one another</li>
            <li><b>Soft visual</b> breaks replace hard dividers</li>
            <li>Repetition is <b>intentional</b>, not mechanical</li>
          </ul>
        </Prose>
        <Columns template="610fr 705fr" gap={31} align="center">
          <Tagged name="landseed/ui-3-before" tag="Before" alt="Sections before, all alike" />
          <Tagged name="landseed/ui-3-after" tag="After" alt="Sections after, with soft visual breaks" />
        </Columns>
        <hr className={`${b.rule} ${s.break}`} />

        <Columns gap={10} align="center">
          <Prose size={18}>
            <p><b>4. Subtle emotional reinforcement at the right moments</b></p>
            <ul>
              <li><b>Nature imagery</b> reinforces trust and warmth</li>
              <li>Testimonials <b>appear before</b> contact, not earlier</li>
              <li>Emotional language <b>never interrupts</b> factual exploration</li>
            </ul>
          </Prose>
          <Tagged name="landseed/ui-4-after" tag="After" alt="Testimonials with nature imagery" />
        </Columns>
      </Section>

      <Section title="Final Outcome">
        <Prose size={18}>
          <p><b>What improved</b></p>
          <ul>
            <li>Clearer narrative flow across the page</li>
            <li>Easier transition from <b>understanding → exploring → contacting</b></li>
            <li>More confidence without pressure</li>
            <li>UI that supports content instead of competing with it</li>
          </ul>
          <p>The final experience feels <b>intentional, calm, and aligned</b> with the values of a community-led housing project.</p>
        </Prose>
        <div className={s.final}>
          <Pic name="landseed/final-1" alt="Final homepage, part 1" />
          <Pic name="landseed/final-2" alt="Final homepage, part 2" />
          <Pic name="landseed/final-3" alt="Final homepage, part 3" />
          <Pic name="landseed/final-4" alt="Final homepage, part 4" />
        </div>
      </Section>

      <Section title="Reflection & Next Steps">
        <Prose size={18}>
          <p><b>What I’d do next</b></p>
          <p>After the final review, the PM approved the design to <b>move forward into development</b> as the team was preparing for an upcoming event introducing the project to future residents.</p>
          <p>In the next stage, a <b>brand manager</b> will collaborate with me to ensure the experience and <b>visual language align</b> with the <b>broader brand</b>.</p>
        </Prose>
        <Prose size={18}>
          <p><b>Success metrics</b></p>
          <p className="c-ink">• Increase CTA engagement by <b>20–30%</b><br />• Achieve <b>60–70% scroll depth</b> across the landing page</p>
        </Prose>
        <Prose size={18}>
          <p><b>What this project reinforced</b></p>
          <p>Good UX isn’t about adding more — it’s about <b>adding at the right moment</b>.</p>
        </Prose>
      </Section>
    </CasePage>
  );
}
