import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import { Prose, Section, Shot, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./serava.module.css";

export const metadata: Metadata = { title: "Serava", description: "Turning wellness into an experience." };

const SCREENS: readonly (readonly [MediaName, string])[] = [
  ["serava/landing", "Landing page"],
  ["serava/home", "Home page"],
  ["serava/search", "Search result"],
  ["serava/retreat", "Retreat details"],
  ["serava/check-in", "Self check-in popup"],
  ["serava/journal", "Journal Reflexion"]
];

const COMPARE = "❌ Traditional Travel Apps ✅ Serava";

const MENU = [
  { id: "background", title: "Background" },
  { id: "research", title: "Research" },
  { id: "persona", title: "Persona" },
  { id: "concept", title: "Early concept" },
  { id: "visual-design", title: "Visual design" }
];

export default function SeravaPage() {
  return (
    <Story href="/serava" lead="A travel app that turns wellness into an experience." facts={[["Type", "First UI project"], ["Role", "Product + UI/UX Designer"], ["Timeline", "May - June 2025"]]} menu={MENU}>
      <Section id="background" title="Background">
        <Prose>
          <p>I came up with the idea for Serava - A Wellness Travel App after noticing that most travel apps focus only on logistics—flights, hotels, and activities—while overlooking the emotional side of travel. I wanted to design an app that not only helps people plan trips but also integrates wellness and mindfulness, turning travel into a tool for self-care and balance.</p>
          <h3 className="t-h4">What is Serava?</h3>
          <p>Serava combines trip planning with wellness by letting users track their mood, get personalized travel recommendations, and practice quick mindfulness exercises like breathing or journaling—all while seamlessly booking flights, stays, and activities in one place.</p>
        </Prose>
        <Skills>User Research, Wireframing Visual Design, Interface Design, Interaction Design, Prototyping</Skills>
      </Section>

      <Section id="research" title="Research">
        <Prose><p>To enrich the research phase, I received support from two friends who assisted in data collection. I conducted seven key research methods to explore how wellness-focused travel experiences can support users’ emotional needs and self-connection</p></Prose>
        <Pic name="serava/data-points" alt="Animated summary of the research data points" className={b.mid} />
      </Section>

      <Section id="persona" title="Persona">
        <Prose><p>Before sketching interfaces, I first summarized my understanding of the users based on the design exercise. After the research, we identified two key personas that represented the most common patterns in our data, helping us focus the design direction.</p></Prose>
        <Pic name="serava/persona-1" mobile="serava/persona-1-mobile" alt="First persona" className={b.lifted} />
        <Pic name="serava/persona-2" mobile="serava/persona-2-mobile" alt="Second persona" className={b.lifted} />
      </Section>

      <Section id="concept" title="Early concept">
        <Prose><p>After identifying key user pain points around emotional vulnerability during travel, I began generating solutions to address them in meaningful, experience-driven ways. I sketched several low-fidelity wireframes to visualize early ideas — focusing on how a user’s emotional state could drive their booking journey. This helped me evaluate flow, tone, and value before refining details.</p></Prose>

        <div className={s.concept}>
          <Prose>
            <h3>Emotional destination matching</h3>
            <p>Instead of pushing deals or destinations, Serava’s landing page centers on how you want to feel. It immediately aligns with the user’s emotional needs, not just their travel plans.</p>
          </Prose>
          <Shot caption={COMPARE}><Pic name="serava/concept-1" alt="Destination matching compared with other travel apps" className={b.rounded10} /></Shot>
        </div>
        <div className={s.concept}>
          <Prose>
            <h3>Mood check-ins</h3>
            <p>Serava treats emotions as a core part of the journey. Mood check-ins serves as emotional waypoints, supporting mental wellness, promoting emotional awareness throughout the travel experiences, helping detect stress, burnout, or joy in real time and encouraging self-care moments that might be ignored.</p>
          </Prose>
          <Shot caption={COMPARE}><Pic name="serava/concept-2" alt="Mood check-ins compared with other travel apps" className={b.rounded10} /></Shot>
        </div>
        <div className={s.concept}>
          <Prose>
            <h3>Journaling &amp; reflection tools</h3>
            <p>Instead of forgetting how they felt, users get a gentle, visual archive of their emotional journey — something no traditional travel app offers. This helps users visualize emotional patterns through mood tracking and encourage deeper post-trip insights.</p>
          </Prose>
          <Shot caption={COMPARE}><Pic name="serava/concept-3" alt="Journaling compared with other travel apps" className={b.mid} /></Shot>
        </div>
      </Section>

      <Section id="visual-design" title="Visual design">
        <div className={s.screens}>
          {SCREENS.map(([image, caption]) => (
            <Shot key={image} caption={caption}><Pic name={image} alt={`${caption} screen`} /></Shot>
          ))}
        </div>
      </Section>
    </Story>
  );
}
