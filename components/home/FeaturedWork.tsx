import { Pic } from "@/components/ui/Media";
import ProjectCard from "./ProjectCard";
import s from "./FeaturedWork.module.css";

export default function FeaturedWork() {
  return (
    <section id="project" className={s.section}>
      <h2 className={`t-label ${s.heading}`}>— FEATURED CASE STUDIES —</h2>
      <div className={s.columns}>
        <div className={s.column}>
          <ProjectCard
            href="/specai"
            title="SPEC AI"
            summary="A UX-led redesign improving clarity through restructured information architecture."
            height={[687, 366]}
            hover="linear-gradient(136deg, #ebe5fd 0%, #eff6ff 100%)"
          >
            <Pic name="home/spec-app" alt="Spec AI start screen asking what you would like to review" className={s.specApp} />
            <Pic name="home/spec-preset" alt="" className={s.specPreset} />
            <Pic name="home/spec-progress" alt="" className={s.specProgress} />
          </ProjectCard>

          <ProjectCard
            href="/arturart"
            title="Artur.art"
            summary="Improving the E-commerce experience to make art discovery and purchase easier."
            height={[370, 370]}
            hover="#2d5252"
          >
            <Pic name="home/artur-gallery" alt="" className={s.arturGallery} />
            <Pic name="home/artur-card" alt="Art card with a painting of an eye and an add to cart button" className={s.arturCard} />
          </ProjectCard>
        </div>

        <div className={s.column}>
          <ProjectCard
            href="/espressoui"
            title="Espresso UI"
            summary="A mature design library Freelancers & Founders, designed to be read by AI Agents and translated smoothly into code."
            height={[505, 347]}
            hover="linear-gradient(159deg, #fba074 0%, #c3d5eb 47%, #fcdddb 97%)"
          >
            <Pic name="home/espresso-cover" alt="Espresso UI, a design library for freelancers and founders" className={s.espressoCover} />
            <Pic name="home/espresso-signup" alt="" className={s.espressoSignup} />
            <span className={s.accordions} aria-hidden="true">
              {[0, 1, 2, 3, 4].map(i => (
                <Pic key={i} name="home/espresso-accordion" alt="" />
              ))}
            </span>
          </ProjectCard>

          <ProjectCard
            href="/chuchube"
            title="Chuchube Workflow"
            summary="Building user experience for the very first AI Orchestrator for Software Engineering team."
            height={[514, 372]}
            cursor="soon"
          >
            <Pic name="home/chuchube" alt="Chuchube mascot, a bird in a top hat" className={s.chuchube} />
            <span className={s.soon}>Coming Soon!</span>
          </ProjectCard>
        </div>
      </div>
    </section>
  );
}
