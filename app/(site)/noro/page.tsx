import type { Metadata } from "next";
import CasePage, { Brief, CaseHero, Prose, Section } from "@/components/case/CasePage";
import { Pic } from "@/components/ui/Media";
import s from "./noro.module.css";

export const metadata: Metadata = { title: "Noro", description: "Context Mental Recovery Agent, a browser extension." };

export default function NoroPage() {
  return (
    <CasePage width={1040} white rhythm={120}>
      <CaseHero size="large" title="Noro" lead="Context Mental Recovery Agent" rest={["Browser Extension"]} tags={["UIUX", "BRANDING", "UX RESEARCH", "UI DEV"]} phone={{ title: 60 }} />
      <Pic name="noro/hero" alt="Noro browser extension on a laptop" className={s.cover} eager />

      <Brief facts={[
        ["Role", "Product Designer - UI developer"],
        ["Timeline", "October 2025"],
        ["Skills", "User Research, Wireframing Visual Design, Interface Design, Interaction Design, Prototyping"]
      ]}>
        <h3 className="t-h4 c-faint">Background</h3>
        <p>In today’s fast-paced digital world, it’s easy to lose track of tasks, tabs, or ongoing projects. Distractions like meetings or notifications can break focus. For the AWS Hackathon 2025, I and 2 other developers set out to create a solution that helps users regain workflow seamlessly, without complexity or compromising privacy.</p>
        <h3 className="t-h4 c-faint">What is Noro?</h3>
        <p>Noro is a Chrome extension that remembers exactly where you left off — documents, tabs, or notes — and brings you right back. It organizes tasks, offers AI-powered suggestions, adapts to your workflow, and keeps your data private, all while helping users reclaim focus effortlessly.</p>
      </Brief>

      <Section title="Research">
        <Prose tone="ink" size={18}>
          <h3 className="t-h3 t-bold">Competitive Analysis</h3>
          <p><b>Objective:</b> Understand what existing productivity extensions do well, where they fall short, and identify gaps Noro could fill.</p>
          <p>I explored several Chrome extensions focused on productivity and session recovery — including Workona, Toby, and Session Buddy.<br />I analyzed their onboarding flow, tab recovery process, and overall user experience, focusing on how well they help users regain focus after interruptions.</p>
        </Prose>
        <Pic name="noro/competitors" alt="Comparison of Workona, Toby and Session Buddy" />
        <Prose tone="ink" size={18}>
          <h3 className="t-h3 t-bold">Secondary Research</h3>
          <p>People switch screens about <b>every 47 seconds</b> on average.<br />— Gloria Mark, discussed on Microsoft WorkLab’s podcast<br /><a className={s.source} href="https://www.microsoft.com/en-us/worklab/podcast/regain-control-of-your-focus-and-attention-with-researcher-gloria-mark" target="_blank" rel="noreferrer">Regain control of your focus and attention</a></p>
          <p><b>68%</b> of workers say they don’t have enough uninterrupted focus time.<br />— Microsoft Work Trend Index 2023<br /><a className={s.source} href="https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work" target="_blank" rel="noreferrer">Will AI Fix Work?</a></p>
        </Prose>
        <Prose tone="ink" size={18}>
          <h3 className="t-h3 t-bold">Observation of Workflow Interruptions</h3>
          <p><b>Objective:</b> Identify real moments of friction in remote work environments.</p>
          <p><b>Process:</b><br />I observed my own and my teammates’ daily browser usage while coding, designing, and switching between tools like Figma, Notion, and the AWS Console during the hackathon.</p>
          <p><b>Observations:</b></p>
          <ul>
            <li>After interruptions (Slack messages, notifications, or research detours), it took <b>2–5 minutes</b> to recall what we were doing.</li>
            <li>We used temporary fixes like bookmarking, pinning tabs, or leaving windows open — none efficient or sustainable.</li>
          </ul>
        </Prose>
      </Section>

      <Section title="Visual design">
        <div className={s.pair}>
          <Pic name="noro/ui-1" alt="Noro side panel over a web page" />
          <Pic name="noro/ui-2" alt="Noro suggestion card" />
        </div>
        <div className={s.panels}>
          <div><Pic name="noro/panel-1" alt="Task list panel" /><Pic name="noro/panel-2" alt="Suggestions panel" /></div>
          <div><Pic name="noro/panel-3" alt="Full Noro panel" /></div>
          <div><Pic name="noro/panel-4" alt="Focus card" /><Pic name="noro/panel-5" alt="Resume prompt" /><Pic name="noro/panel-6" alt="Settings card" /></div>
        </div>
      </Section>

      <Section title="Demo video">
        <iframe
          className={s.video}
          src="https://www.youtube-nocookie.com/embed/o7Vgaxnxu34"
          title="Noro demo video"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        />
        <p className={`t-small c-muted ${s.credit}`}>Made by Trang Cao</p>
        <Prose tone="ink" size={18}>
          <p>Drowning in tabs? Noro senses what you’re doing, reads on-screen context, and highlights the next best step—so you pick up where you left off and finish faster. Get your flow back. Get it done. We built Noro because knowledge work is drowning in context switches. We’re constantly juggling tabs, shifting context, and losing our place.</p>
        </Prose>
      </Section>
    </CasePage>
  );
}
