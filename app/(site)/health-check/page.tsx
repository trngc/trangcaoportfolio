import type { Metadata } from "next";
import { Adjust, NotSure, ReviewRun, Scattered, ShowsItsWork, TwoViews, WhoDoesWhat } from "@/components/demo/HealthCheck";
import Story, { Say, type StorySection } from "@/components/story/Story";

export const metadata: Metadata = {
  title: "Financial Health Check",
  description: "A year-end review workspace where AI checks the books and the accountant makes the call."
};

const SECTIONS: readonly StorySection[] = [
  {
    id: "context", title: "Context", gist: "Proving that every balance is right.",
    body: <>
      <Say lead="At year end, an accountant has to prove that every balance is right.">
        <p>The numbers sit in Xero. The evidence is spread across bank statements, emails, payroll and tax records. Much of the work is finding and matching.</p>
        <p>The part that needs an accountant is deciding what to do when things don’t match.</p>
      </Say>
      <Scattered />
    </>
  },
  {
    id: "role", title: "My role", gist: "The only product designer.",
    body: (
      <Say lead="I was the only product designer on Financial Health Check.">
        <p>Fidorn builds automated accounting tools. Financial Health Check is one of its products, made for an accounting firm in Africa.</p>
        <p>I have a background in accounting, in tech and in product design. I worked directly with the founders and the engineers, and tested the design with many accountants in Africa.</p>
      </Say>
    )
  },
  {
    id: "who", title: "Who does what?", gist: "One rule for splitting the work.",
    body: <>
      <Say lead="If a question has a right answer, Sam takes it. If it needs judgment, a person does.">
        <p>Sam is the AI teammate in the product. I drew this line first, and the rest of the design follows it.</p>
      </Say>
      <WhoDoesWhat />
    </>
  },
  {
    id: "work", title: "Sam shows its work", gist: "A tick you can open.",
    body: <>
      <Say lead="A green tick on its own asks for blind trust.">
        <p>So every line opens. The accountant sees which sources Sam compared and why it reached that result. One click on a source opens the document beside the table, with the matching row highlighted.</p>
      </Say>
      <ShowsItsWork />
    </>
  },
  {
    id: "unsure", title: "Sam says when it isn’t sure", gist: "“Needs review” is a normal result.",
    body: <>
      <Say lead="Sam can’t know if a customer will pay. It can lay out the facts.">
        <p>“Needs review” sits next to “Agreed” as an ordinary result, not an error. Sam lists what it found and suggests a next step. The accountant decides.</p>
      </Say>
      <NotSure />
    </>
  },
  {
    id: "responsible", title: "People stay responsible", gist: "No one types over a number.",
    body: <>
      <Say lead="Every change needs a journal, a reason and a second person.">
        <p>Sam fills in the other account. The accountant writes why. The reviewer approves it, and the reason stays with the number.</p>
      </Say>
      <Adjust />
    </>
  },
  {
    id: "beyond-xero", title: "Beyond Xero", gist: "I matched the tool and missed the job.",
    body: <>
      <Say lead="I made the first version look like Xero, so accountants wouldn’t have to relearn anything.">
        <p>Then they told me what happens after Xero. They export the data and rebuild it in Excel as annual financial statements.</p>
        <p>I had matched the tool they knew and missed the job they were doing. I added an Annual Financial Statements view, so that step could happen in the same place.</p>
      </Say>
      <TwoViews />
    </>
  },
  {
    id: "learned", title: "What I learned", gist: "Trust comes from being able to check.",
    body: (
      <Say lead="People don’t trust an AI because it is confident. They trust it when they can check it.">
        <p>A familiar screen helped accountants start. Understanding the whole job, including the part that happened in Excel, taught me what the product had to cover.</p>
      </Say>
    )
  }
];

export default function HealthCheckPage() {
  return (
    <Story
      name="Financial Health Check"
      title="Financial Health Check"
      lead="A year-end review workspace for an accountant with an AI teammate that checks balance against its evidence."
      facts={[["Company", "Fidorn"], ["Role", "Sole product designer"], ["Year", "2026"]]}
      hero={<ReviewRun />}
      sections={SECTIONS}
    />
  );
}
