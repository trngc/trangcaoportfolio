import ProjectCard from "./ProjectCard";
import s from "./FeaturedWork.module.css";

/** Four case studies in one frame: same size, same app window, same hover. Only the wall colour changes. */
export default function FeaturedWork() {
  return (
    <section id="project" className={s.section}>
      <h2 className={`t-label ${s.heading}`}>— FEATURED CASE STUDIES —</h2>
      <div className={s.grid}>
        <ProjectCard
          href="/health-check"
          title="Financial Health Check"
          summary="AI checks the books. The accountant makes the call."
          wall="sage"
          screen={{ light: "health-check/window-light", dark: "health-check/window-dark" }}
          alt="Balance sheet in the Financial Health Check app, with an AI check result on every line"
        />
        <ProjectCard
          href="/zeroleet"
          title="Zeroleet"
          summary="A voice AI onboarding that knows when to talk and when to just show you."
          wall="lilac"
          screen={{ light: "zeroleet/window-light", dark: "zeroleet/window-dark" }}
          alt="Zeroleet app during a voice call, with a glowing sphere of dots"
        />
        <ProjectCard
          href="/espressoui"
          title="Espresso UI"
          summary="A design library that people and AI agents can both read."
          wall="clay"
          app="Espresso UI"
          screen="espresso/variants"
          alt="A dashboard card component in Espresso UI, with its list of named properties"
        />
        <ProjectCard
          href="/arturart"
          title="Artur.art"
          summary="An online gallery that makes art easier to find and buy."
          wall="slate"
          app="Artur.art"
          screen="home/artur-gallery"
          from="bottom"
          alt="Artur.art gallery page with paintings grouped by environmental theme"
        />
      </div>
    </section>
  );
}
