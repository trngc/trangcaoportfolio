import type { Metadata } from "next";
import ArticlePage from "@/components/article/ArticlePage";
import { Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "Why hard work in UX often goes unseen",
  description: "Many young designers put in endless hours — and still struggle to get hired"
};

export default function InvisibleEffortArticle() {
  return (
    <ArticlePage
      title="Why hard work in UX often goes unseen"
      summary="Many young designers put in endless hours — and still struggle to get hired"
      cover={<Pic name="writing/invisible-effort" alt="Cover illustration for the article" eager />}
      frame={{ inset: 80, height: 468, phoneInset: 0, phoneHeight: 308 }}
    >
      <p>There was a period when I believed that if I worked hard enough, the results would eventually appear.</p>
      <p>I spent thousands of hours on UX.<br />Reworking my portfolio again and again.<br />Improving case studies, flows, decisions, and details.</p>
      <p>For a long long time, no one saw it.<br />No feedback. No interviews. No clear response.</p>
      <p>The hardest part wasn’t failure —<br />it was effort that stayed invisible.</p>
      <hr />
      <p>At first, I assumed the problem was me.<br />That I wasn’t good enough.<br />That I needed to push harder.</p>
      <p>But over time, I realized something important.</p>
      <div>
        <p>In UX, <b>effort is not the same as visibility</b>.</p>
        <p>Hiring doesn’t reward how much work you put in.<br />It rewards what can be <b>quickly understood, compared, and trusted</b>.</p>
        <p>If your work is deep but not easy to read,</p>
        <p>it often gets skipped — not because it lacks quality,</p>
        <p>but because it takes too long to evaluate.</p>
      </div>
      <div>
        <p>So the <b>lesson</b> <b>wasn’t</b>:</p>
        <p>“Work harder.”</p>
        <p>It was:</p>
        <p><b>“Make your thinking easier to see.”</b></p>
      </div>
      <p>Not every recruiter needs to understand me.<br />Not every job description is a fit.<br />Not every company is worth optimizing for.</p>
      <div>
        <p>What <b>matters</b> is choosing:</p>
        <ul>
          <li>roles that evaluate decision-making, not just visuals</li>
          <li>teams that review your reasoning, not just final screens</li>
          <li>environments that allow iteration instead of rushing outcomes</li>
        </ul>
      </div>
      <hr />
      <p><b>My effort didn’t fail.</b><br />It was just happening below the surface.</p>
      <p>And if you’re in that phase —<br />working, improving, and wondering why no one is noticing —</p>
      <div>
        <p><b>you’re not behind.</b></p>
        <p>You’re building something that takes time to recognize.</p>
        <p>And you’re not alone.</p>
      </div>
    </ArticlePage>
  );
}
