import type { Metadata } from "next";
import ArticlePage from "@/components/article/ArticlePage";
import { Pic } from "@/components/ui/Media";
import s from "./being-single.module.css";

export const metadata: Metadata = {
  title: "Being single while all the group chats are In Love",
  description: "Redefining happiness beyond the default relationship timeline."
};

export default function BeingSingleArticle() {
  return (
    <ArticlePage
      title="Being single while all the group chats are In Love"
      summary="Redefining happiness beyond the default relationship timeline."
      cover={<Pic name="writing/being-single" alt="Cover picture for the article" eager />}
      frame={{ inset: 86, height: 600 }}
    >
      <p>There was a time when relationships felt like something that would just happen.<br />Like a natural milestone you arrive at, the way you arrive at adulthood or your first real job. You grow up, you meet someone, you build a life together. Simple. Linear. Expected.</p>
      <p>Then one day, you look around—and everyone in your friend group is in a healthy relationship.<br />They’re building routines together. Cooking dinners. Planning trips. Returning home to something stable and familiar.</p>
      <p>And you’re still single.</p>
      <p>That’s when the quiet question starts to surface:<br /><b>Is there something wrong with me?</b></p>
      <hr />
      <p>I used to think the discomfort came from being alone.<br />But the more I sat with it, the more I realized it came from something else entirely: <b>a misalignment of definitions.</b></p>
      <div>
        <p>I had to ask myself questions I’d never seriously examined before:</p>
        <p>What does <b>happiness</b> actually mean to me?</p>
        <p>What belief system about happiness did I inherit—versus consciously choose?<br />If I were living someone else’s life, even one that looks “successful” from the outside, would I truly feel fulfilled?</p>
      </div>
      <p>And the honest answer surprised me.</p>
      <hr />
      <p>I realized that happiness doesn’t have a universal shape.</p>
      <div>
        <p>For many people, happiness is returning to a safe place.<br />It’s quiet stability. Shared meals. Emotional shelter. Having someone to lean on at the end of the day.</p>
        <p>That version of happiness is real. And valid.</p>
      </div>
      <div>
        <p>But it’s not the one that moves me.</p>
        <p>What makes me feel most alive is <b>momentum</b>.<br />Recognition. Growth. The feeling of standing on a peak I wasn’t sure I could climb.<br />The deep, almost addictive satisfaction of expanding my capabilities and seeing my work matter in the world.</p>
      </div>
      <p>That feeling—no relationship has ever given it to me.<br />And maybe that’s okay.</p>
      <Pic name="writing/peak" alt="Animated picture of someone reaching a peak" className={s.peak} />
      <p>For a long time, I thought being selective in relationships was a flaw.<br />That it meant I was difficult, avoidant, or emotionally unavailable.</p>
      <p>But I’m starting to see it differently now.</p>
      <p>Being selective doesn’t mean I want less connection.<br />It means I’m unwilling to trade alignment for reassurance.<br />It means I don’t want a relationship that fills silence—I want one that fits the life I’m intentionally building.</p>
      <p>And yes, that path feels lonelier at times.<br />But loneliness, I’ve learned, is not the same as being lost.</p>
      <hr />
      <p>In UX, we talk a lot about <b>default flows</b>.<br />The paths users are expected to take because they’re familiar, efficient, and socially reinforced.</p>
      <p>But <b>good design also recognizes edge cases</b>.<br />Alternate journeys. Users whose needs don’t fit the assumed narrative.</p>
      <p>Maybe this phase of my life isn’t a failure to follow the default path.<br />Maybe it’s an intentional divergence—one that requires clarity, patience, and trust in a system that looks different from the norm.</p>
    </ArticlePage>
  );
}
