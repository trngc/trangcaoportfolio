import type { Metadata } from "next";
import b from "@/components/case/case-blocks.module.css";
import { Columns, Prose, Section, Shot, Skills } from "@/components/case/Sections";
import Story from "@/components/story/Story";
import { Pic } from "@/components/ui/Media";
import s from "./sp.module.css";

export const metadata: Metadata = { title: "Global Operations Internal Site", description: "SharePoint hub for Genetec's Global Ops teams." };

const MENU = [
  { id: "background", title: "Background" },
  { id: "challenge", title: "Challenge" },
  { id: "research", title: "User research" },
  { id: "visual-design", title: "Visual design" },
  { id: "features", title: "Key features" },
  { id: "next", title: "Moving forward" }
];

export default function SharePointPage() {
  return (
    <Story href="/sp" lead="Global Operations, an internal site." facts={[["Company", "Genetec Inc."], ["Role", "UX/SharePoint Designer"], ["Timeline", "May - June 2025"]]} menu={MENU}>
      <Section id="background" title="Background">
        <Prose>
          <p>Genetec’s Supply Chain department included five sub-teams — Procurement, RMA, Operations, Trade &amp; Compliance, Logistics, and Operation Plannings — that operated in silos with limited visibility and scattered documents. To improve collaboration and transparency, I initiated and built the <b>Global Ops SharePoint site</b>, a centralized hub connecting all teams and streamlining document sharing across the department.</p>
          <h3 className="t-h4">Solution</h3>
          <p>In collaboration with my project lead and sub-team champions, I worked as the main SharePoint designer and coordinator during the planning and development phases. Upon implementation, I led site customization and content strategy, focusing on usability, team engagement, and cross-functional communication.</p>
        </Prose>
        <Skills>User Research, Wireframing Visual Design, Interface Design, Interaction Design, Prototyping</Skills>
      </Section>

      <Section id="challenge" title="Challenge">
        <Prose><p>Each team within Global Ops used different tools, links, and storage methods, making it difficult to find documents, collaborate effectively, and maintain consistent communication. There was no centralized place to share updates, recognize success, or onboard new employees efficiently.</p></Prose>
      </Section>

      <Section id="research" title="User Research">
        <Prose><p>I conducted informal user interviews and collaborative working sessions with team champions from each Global Ops team. Initially, I assumed that most teams simply needed a place to store documents. However, through research, I discovered deeper needs—such as quick access to daily tools, improved visibility across teams, centralized communication, and recognition of team achievements. These insights helped shape a more engaging and functional SharePoint site that supports both operational efficiency and team morale.</p></Prose>
      </Section>

      <Section id="visual-design" title="Visual design">
        <Columns template="1fr 1fr 1fr" gap={16}>
          <Shot caption="Global Ops main site"><Pic name="genetec/main" alt="Global Ops main site" className={s.site} /></Shot>
          <Shot caption="Fulfillment team"><Pic name="genetec/fulfillment" alt="Fulfillment team site" className={s.site} /></Shot>
          <Shot caption="Procurement team"><Pic name="genetec/procurement" alt="Procurement team site" className={s.site} /></Shot>
          <Shot caption="Logistic team"><Pic name="genetec/logistics" alt="Logistic team site" className={s.site} /></Shot>
          <Shot caption="RMA team"><Pic name="genetec/rma" alt="RMA team site" className={s.site} /></Shot>
          <Shot caption="Operation Plannings team"><Pic name="genetec/planning" alt="Operation Plannings team site" className={s.site} /></Shot>
        </Columns>
      </Section>

      <Section id="features" title="Key features">
        <h3 className="t-h3">Document Management Transformation with SharePoint</h3>
        <Columns gap={30}>
          <Shot caption="Before"><Pic name="genetec/docs-before" alt="Documents scattered across folders" /></Shot>
          <Shot caption="After">
            <div className={s.after}>
              <Pic name="genetec/docs-after-1" alt="Role-based document library" />
              <Pic name="genetec/docs-after-2" alt="Sub-team section with its own tools" />
            </div>
          </Shot>
          <Prose><p>Before SharePoint, documents were scattered across multiple locations, making it difficult—especially for new employees—to find the information they needed</p></Prose>
          <Prose><p>After SharePoint, documents and tools are organized using a role-based structure. For teams like Procurement with sub-teams (e.g., Access Control, StreamVault), each group has its own dedicated section with relevant tools and documents tailored to their needs.</p></Prose>
        </Columns>

        <div className={s.feature}>
          <h3 className="t-h3">Document Management Transformation with SharePoint</h3>
          <Pic name="genetec/quick-access" alt="Quick access tiles at the top of the page" />
          <p>The Quick Access section at the top of the page brings together the team’s most-used tools in one place, streamlining daily workflows and boosting efficiency</p>
        </div>
        <div className={s.feature}>
          <h3 className="t-h3">Document Management Transformation with SharePoint</h3>
          <div className={s.grey}><Pic name="genetec/sops" alt="Standard operating procedures library" className={b.mid} /></div>
          <p>The SharePoint site also functions as a centralized repository for Standard Operating Procedures (SOPs), ensuring consistent access to essential guidelines. This structure is particularly beneficial for onboarding new employees, providing them with a clear and organized reference point from the start.</p>
        </div>
        <div className={s.feature}>
          <h3 className="t-h3">Document Management Transformation with SharePoint</h3>
          <div className={s.blue}><Pic name="genetec/team" alt="Meet our team section" className={b.mid} /></div>
          <p>The &apos;Meet Our Team&apos; section features a short bio and a fun fact for each team member, fostering a sense of connection and community. This not only helps new employees get to know their colleagues more quickly, but also strengthens team engagement across departments.</p>
        </div>
      </Section>

      <Section id="next" title="Moving forward">
        <Prose>
          <p><b>Rollout &amp; Adoption Strategy</b><br />Plan training sessions and communication campaigns to boost adoption and ensure all teams effectively use the site.</p>
          <p><b>User Interviews &amp; Feedback Gathering:</b><br />Conduct interviews and surveys with end-users to collect feedback on site usability and identify pain points.</p>
          <p><b>Performance Monitoring</b><br />Track usage metrics and user engagement to measure impact and identify opportunities for optimization.</p>
          <p><b>Cross-team Collaboration</b><br />Facilitate ongoing coordination between the five CX teams to maintain content accuracy and relevance</p>
        </Prose>
      </Section>
    </Story>
  );
}
