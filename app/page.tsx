import Hero from "@/components/hero/Hero";
import ProjectArc from "@/components/home/ProjectArc";

export default function Home() {
  return (
    <div className="home-snap">
      <section className="home-section home-section--hero">
        <Hero />
      </section>
      <section className="home-section home-section--work">
        <ProjectArc />
      </section>
    </div>
  );
}
