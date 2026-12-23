import { ArrowDown } from "@/components/ui/icons";
import { Pic } from "@/components/ui/Media";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.text}>
        <p className={s.place}>BASED IN CANADA</p>
        <h1 className={s.name}>TRANG CAO</h1>
        <hr className={s.rule} />
        <p className={s.lead}>
          Product Designer for AI startups, and next-gen brands / Design Content Creator.
        </p>
      </div>
      <div className={s.portrait}>
        <Pic name="home/portrait" alt="Trang Cao sitting in a chair with a laptop" eager />
        <a href="#project" className={s.scroll}>
          <ArrowDown size={24} />
          <span>SCROLL TO<br />VIEW CASE STUDIES</span>
        </a>
      </div>
    </section>
  );
}
