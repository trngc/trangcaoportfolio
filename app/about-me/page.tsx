import "@fontsource/podkova/latin-400.css";
import type { Metadata } from "next";
import ContactCta from "@/components/site/ContactCta";
import { Pic } from "@/components/ui/Media";
import { LINKS } from "@/lib/site";
import s from "./about.module.css";

export const metadata: Metadata = { title: "About" };

const WORK = [
  ["Chuchube Workflow", "Product Designer • May 2026 - Present"],
  ["Espresso UI", "Design System Designer • February 2026 - Present"],
  ["Spec AI", "Product Designer • Winter 2026"],
  ["Oppia Foundation", "UX/UI Designer • January 2026 - Present"],
  ["Landseed", "Product Designer • November 2025 - Present"],
  ["L'original", "UI/UX Designer • July 2025 - October 2025"]
] as const;

const EDUCATION = [
  ["HEC Montreal", "Graduated Degree in User Experience"],
  ["Concordia University", "Bachelor of Commerce in Business Technology Management and Accounting"],
  ["DesignXP", "Apprenticeship Certificate in UX Design"],
  ["Coursera", "Certificate in Google UX Design"],
  ["University of Toronto", "Certificate in Digital Marketing"]
] as const;

function Entries({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h3 className={`t-h4 ${s.group}`}>{title}</h3>
      <dl className={s.entries}>
        {items.map(([name, detail]) => (
          <div key={name}>
            <dt className="t-h3">{name}</dt>
            <dd className="c-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className={s.intro}>
        <Pic name="about/portrait" alt="Trang holding two laptops in a chair" className={s.portrait} eager />
        <div>
          <p className={s.hello}>Hi, I&apos;m Trang ❖</p>
          <p className="c-muted">
            Product designer ◇ Supply Chain ◇ Matcha lover ◇ Fashion enthusiast ◇ Traveller ◇ Foodie ◇
          </p>
          <h1 className={s.story}>
            It Started With Posters
            <Pic name="about/inline-1" alt="" style={{ rotate: "7deg" }} eager />
            <Pic name="about/inline-2" alt="" style={{ rotate: "-14deg" }} eager /> Late Nights On Photoshop
            <Pic name="about/inline-3" alt="" style={{ rotate: "12deg" }} eager /> And A Lot Of Curiosity …
            <br />
            Now It’s How I Build Experiences <Pic name="about/inline-4" alt="" eager />.
          </h1>
          <p>
            I love talking design, let&apos;s chat! Find me on{" "}
            <a className={s.link} href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{" "}
            <a className={s.link} href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>, or my{" "}
            <a className={s.link} href={LINKS.email}>email</a> :)
          </p>
        </div>
      </section>

      <section className={s.experience}>
        <p className={s.chip}>Experience</p>
        <h2 className="t-h2">A Yearly snapshot of my creative growth</h2>
        <div className={s.columns}>
          <Entries title="Work" items={WORK} />
          <Entries title="Education" items={EDUCATION} />
        </div>
      </section>

      <ContactCta action="START A PROJECT" />
    </>
  );
}
