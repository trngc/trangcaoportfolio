import { ArrowDown } from "@/components/ui/icons";
import HeroRing from "./HeroRing";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero}>
      <p className={s.place}>BASED IN CANADA</p>
      <a href="#project" className={s.scroll}>
        VIEW CASE STUDIES <ArrowDown size={18} />
      </a>
      <h1 id="hero-name" className={s.name}><span>Trang</span> <span>Cao</span></h1>
      <HeroRing />
      <p id="hero-lead" className={s.lead}>
        Product Designer for AI startups, and next-gen brands / Design Content Creator.
      </p>
    </section>
  );
}
