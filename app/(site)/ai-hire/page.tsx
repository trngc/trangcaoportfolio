import type { Metadata } from "next";
import { Columns, Prose, Section, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { ChevronDown } from "@/components/ui/icons";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./ai-hire.module.css";

export const metadata: Metadata = { title: "AI Hire AI", description: "A dual-sided AI-powered platform automating modern hiring workflows." };

const SCREENS: readonly { name: string; image: MediaName; text: string }[] = [
  { name: "Hiring Center", image: "ai-hire/hiring-center", text: "The Hiring Center is the main dashboard where recruiters monitor activity across open roles. It surfaces key metrics such as new applicants, interview progress, and flagged issues across the pipeline. This helps recruiters quickly understand hiring progress and prioritize important decisions." },
  { name: "Candidate Queue", image: "ai-hire/candidate-queue", text: "The Candidate Queue provides a detailed view of individual candidates during the evaluation process. AI summarizes key strengths, supporting evidence, and potential risk signals gathered from screening and interviews. Recruiters can review these insights and decide whether to move candidates forward." },
  { name: "Finalist Comparison", image: "ai-hire/finalist-comparison", text: "The Finalist Comparison screen allows recruiters to evaluate top candidates side-by-side before making a final offer. AI aggregates important metrics such as match score, interview performance, salary expectations, and potential risks. This helps hiring teams make more confident and data-informed final decisions." },
  { name: "Candidate Dashboard", image: "ai-hire/candidate-dashboard", text: "Provides a centralized overview of the candidate’s job search activity. Users can quickly see new AI-matched roles, application progress, and pending actions. It helps candidates prioritize tasks and track their overall hiring pipeline at a glance." },
  { name: "Role Matches", image: "ai-hire/role-matches", text: "Shows AI-recommended job opportunities based on the candidate’s profile and preferences. Each role includes a match score, ranking probability, and explanation of why the role fits. This helps candidates quickly evaluate opportunities and batch-apply to the most relevant positions." },
  { name: "Application Pipeline", image: "ai-hire/application-pipeline", text: "The Application Pipeline visualizes the candidate’s progress across hiring stages, from application to offer. The screen provides quick statistics and a funnel view so users can monitor their progress and identify where opportunities are advancing or stalling." }
];

const MENU = [
  { id: "background", title: "Background" },
  { id: "idea", title: "Product idea" },
  { id: "screens", title: "Screens" }
];

export default function AiHirePage() {
  return (
    <Story href="/ai-hire" lead="A dual-sided AI-powered platform automating modern hiring workflows." facts={[["Event", "AWS Hackathon 2026"], ["Role", "Product Designer"], ["Duration", "1 week"]]} menu={MENU}>
      <Section id="background" title="Background">
        <Prose>
          <p>This project was created during an <b>AWS Hackathon</b>, where our <b>team of 9 members</b> collaborated to prototype a new AI-powered product within a limited timeframe.</p>
          <p>As the <b>only Product Designer</b>, I was responsible for designing the <b>end-to-end product experience</b>. My work included defining the product structure, mapping the user journey, identifying the MVP scope, and designing the core product flows.</p>
        </Prose>
        <div className={s.trio}>
          <Pic name="ai-hire/hiring-center" alt="Hiring Center dashboard" />
          <Pic name="ai-hire/queue-hero" alt="Candidate Queue screen" />
          <Pic name="ai-hire/finalist-hero" alt="Finalist Comparison screen" />
        </div>
        <Prose><p>We envision the <b>2nd Earth</b> where AI comes to HIRE another AI</p></Prose>
        <Skills>Visual Design, Interface Design, Interaction Design, Prototyping, Stakeholder Management</Skills>
      </Section>

      <Section id="idea" title="Product idea">
        <Columns template="1fr 1fr" gap={56} align="center">
          <Prose>
            <p><b>AI Hire</b> is an <b>AI-powered recruiting assistant</b> that streamlines the hiring process for both candidates and recruiters.</p>
            <p>Candidates are guided to create a <b>structured application</b> and apply to relevant roles quickly, while recruiters receive <b>AI-generated insights and recommendations</b> to evaluate candidates more efficiently.</p>
          </Prose>
          <Pic name="ai-hire/product-idea" alt="Two sides of the product: recruiter and candidate" className={s.idea} />
        </Columns>
      </Section>

      <Section id="screens" title="Screens">
        <ul className={s.screens} aria-label="Product screens">
          {SCREENS.map(({ name, image, text }) => (
            <li key={name}>
              <details>
                <summary aria-label={`About ${name}`}>
                  <Pic name={image} alt={`${name} screen`} />
                  <ChevronDown size={22} />
                </summary>
                <h3 className="t-h4">{name}</h3>
                <p>{text}</p>
              </details>
            </li>
          ))}
        </ul>
      </Section>
    </Story>
  );
}
