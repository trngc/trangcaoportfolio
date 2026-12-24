import type { Metadata } from "next";
import { Interview, LastWord, Opening, Relay, Setup, TalkOrShow, Visible } from "@/components/demo/Zeroleet";
import Story, { Say, type StorySection } from "@/components/story/Story";

export const metadata: Metadata = {
  title: "Zeroleet",
  description: "A voice AI onboarding that knows when to talk and when to just show you."
};

const SECTIONS: readonly StorySection[] = [
  {
    id: "context", title: "Context", gist: "A long questionnaire, and software to install.",
    body: (
      <Say lead="Companies often need a SOC 2 report before a bigger customer will sign.">
        <p>Getting one starts with a lot of questions about the company, plus software to install. Zeroleet does this with a voice AI.</p>
        <p>My job was to design the whole onboarding, including when the voice should stop.</p>
      </Say>
    )
  },
  {
    id: "talk-or-show", title: "Talk or show?", gist: "The voice is one tool, not the whole product.",
    body: <>
      <Say lead="If Zeroleet needs to understand you, it talks. If you only need to follow a step, it shows you.">
        <p>I went through the onboarding stage by stage and asked what the person needs at that moment: to explain something, or to get something done.</p>
      </Say>
      <TalkOrShow />
    </>
  },
  {
    id: "setup", title: "Setup: show, don’t talk", gist: "Watch it once, do it once.",
    body: <>
      <Say lead="Setup should be fast, and a voice is slow.">
        <p>By the time a voice has explained where to drag an icon, you could have dragged it. So I took the voice out of setup and put a looping animation beside each step. When the step is done, the page moves on by itself.</p>
      </Say>
      <Setup />
    </>
  },
  {
    id: "interview", title: "A conversation, not a form", gist: "Ask once, listen for everything.",
    body: <>
      <Say lead="This is where a voice earns its place. People can say in one breath what a form asks in four fields.">
        <p>I wrote the script as chapters. Zeroleet starts with what it already knows, asks one open question per chapter, and follows up only on what is missing. By design, a talkative person hears about 5 questions and a brief one about 12.</p>
      </Say>
      <Interview />
    </>
  },
  {
    id: "last-word", title: "The person has the last word", gist: "Say “Approve”, or say what’s wrong.",
    body: <>
      <Say lead="A voice AI can mishear. So every chapter ends with a read-back.">
        <p>Zeroleet repeats what it heard and shows it on screen. The person says “Approve”, or says what to change.</p>
      </Say>
      <LastWord />
    </>
  },
  {
    id: "visible", title: "Making a voice visible", gist: "You should see who is speaking, and who is listening.",
    body: <>
      <Say lead="You can’t see a voice, so the screen has to show what it is doing.">
        <p>One sphere stands for Zeroleet and travels with you from screen to screen. The mic button used to look the same on or off, so people couldn’t tell if they were muted. Now it says so.</p>
      </Say>
      <Visible />
    </>
  },
  {
    id: "handoff", title: "From prototype to product", gist: "Design, build, clean up.",
    body: <>
      <Say lead="I handed engineers a working HTML prototype and the user flow. They built the product from it.">
        <p>The build brought backend steps my prototype didn’t have. I went back into the code to clean up the interface around them.</p>
      </Say>
      <Relay />
    </>
  },
  {
    id: "learned", title: "What I learned", gist: "Having a voice doesn’t mean using it.",
    body: (
      <Say lead="Having a voice AI doesn’t mean it should always talk.">
        <p>I kept it for the parts where a person has something to explain, and kept it quiet for the rest.</p>
      </Say>
    )
  }
];

export default function ZeroleetPage() {
  return (
    <Story
      name="Zeroleet"
      title={"When should an AI talk,\nand when should it just show you?"}
      lead="Voice AI onboarding for companies getting their SOC 2 report."
      facts={[["Company", "Fidorn"], ["Role", "Product design, end to end"], ["Year", "2026"]]}
      hero={<Opening />}
      sections={SECTIONS}
    />
  );
}
