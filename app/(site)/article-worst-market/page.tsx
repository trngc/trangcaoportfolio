import type { Metadata } from "next";
import ArticlePage from "@/components/article/ArticlePage";
import { Pic } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "Dating / Job / Real Estate? Which Market Is the Worst?",
  description: "Viewed through the lens of a young, single product designer"
};

export default function WorstMarketArticle() {
  return (
    <ArticlePage
      title="Dating / Job / Real Estate? Which Market Is the Worst?"
      summary="Viewed through the lens of a young, single product designer"
      bleed
      cover={
        <>
          <Pic name="writing/market-1" alt="TikTok asking which market is worse right now" eager />
          <Pic name="writing/market-2" alt="Second TikTok with the same question" eager />
          <Pic name="writing/market-3" alt="Third TikTok with the same question" eager />
          <Pic name="writing/market-4" alt="Fourth TikTok with the same question" eager />
        </>
      }
    >
      <div>
        <p>There’s a question circulating on TikTok lately, half joke, half existential check-in:</p>
        <p><b>Which market is the worst right now?</b></p>
        <p>A. Dating<br />B. Job<br />C. Real estate</p>
      </div>
      <p>At first glance, it feels like a meme. But the reason it lands is because it names a shared tension—especially for young, single professionals trying to build a life from scratch. Each market represents a promise we were quietly taught to expect: love, purpose, stability.</p>
      <div>
        <p>I’ve thought about this question more than I expected. And my answer surprised me.</p>
        <p>For someone like me—a young, single product designer—the ranking isn’t about which market is objectively broken. It’s about which one extracts the highest emotional cost for the least amount of agency.</p>
      </div>
      <hr />
      <div>
        <h2><span aria-hidden="true">🥉</span>#3 — Real estate market</h2>
        <p>The real estate market is brutal, no question. Prices are detached from reality, timelines feel impossible, and ownership keeps moving further out of reach.</p>
        <p>But for many of us, this market lives in the future. It’s heavy, but distant. A deferred problem. Something to plan around, not internalize.</p>
        <p>It’s a system problem, not a personal one.</p>
      </div>
      <hr />
      <div>
        <h2><span aria-hidden="true">🥈</span>#2 — Job market</h2>
        <p>The job market is exhausting. Competitive. Noisy. Especially in product design, where expectations are high and signals are often unclear.</p>
        <p>But there’s still a logic to it.</p>
        <p>You can improve your portfolio. Sharpen your thinking. Learn new tools. Seek feedback. Iterate. Progress may be slow, but it’s measurable. Effort compounds here. Even rejection contains information.</p>
      </div>
      <p>As designers, we understand this kind of system. It’s imperfect, but legible.</p>
      <hr />
      <div>
        <h2><span aria-hidden="true">🥇</span>#1 — Dating market</h2>
        <p>The hardest market, for me, is the dating market.</p>
      </div>
      <div>
        <p>Not because connection isn’t valuable—but because it’s the only market where clarity and intention often work against you. Being selective is mistaken for being difficult. Alignment is harder to find than attention.</p>
        <p>Unlike work or housing, dating offers little usable feedback. You can show up honestly, communicate clearly, and still feel stuck. The rules are vague, the incentives misaligned, and the emotional cost high.</p>
        <p>What makes it hardest isn’t being alone—it’s <b>watching others move easily</b> through a default path you no longer fully believe in.</p>
      </div>
      <p>For many <b>young people in UX and product</b>—careers that demand deep focus, constant learning, and long periods of invisible effort—choosing career over love, at least temporarily, isn’t avoidance.</p>
      <p>Yes, it’s prioritization.</p>
      <p>Some people find fulfillment in stability and shared routines. That’s real. That’s valid.<br />But what moves me right now is <b>momentum</b>—growth, building something that didn’t exist before.</p>
      <p>In UX, we design for default journeys. But good systems also leave space for edge cases.</p>
      <p><b>Being single in this phase isn’t a failure.</b><br />It’s an intentional divergence.</p>
      <p>And if this resonates: <b>you’re not behind—and you’re not alone</b>.</p>
    </ArticlePage>
  );
}
