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
            href="/health-check"
            title="Financial Health Check"
            summary="AI checks the books. The accountant makes the call."
            height={[505, 280]}
          >
            <span className={s.desk} />
            <Pic name="health-check/window-light" alt="Balance sheet in the Financial Health Check app, with an AI check result on every line" className={`${s.window} ${s.light}`} />
            <Pic name="health-check/window-dark" alt="" className={`${s.window} ${s.dark}`} />
          </ProjectCard>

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
        </div>

        <div className={s.column}>
          <ProjectCard
            href="/zeroleet"
            title="Zeroleet"
            summary="A voice AI onboarding that knows when to talk and when to just show you."
            height={[640, 380]}
          >
            <span className={s.desk} />
            <Pic name="zeroleet/window-light" alt="Zeroleet app during a voice call, with a glowing sphere of dots" className={`${s.window} ${s.light}`} />
            <Pic name="zeroleet/window-dark" alt="" className={`${s.window} ${s.dark}`} />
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
      </div>
    </section>
  );
}
