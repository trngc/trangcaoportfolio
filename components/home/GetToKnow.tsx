import Link from "next/link";
import { Pic } from "@/components/ui/Media";
import { ArrowUpRight } from "@/components/ui/icons";
import { LINKS } from "@/lib/site";
import s from "./GetToKnow.module.css";

/** Words that run over the card. They are drawn twice, dark outside and light inside it. */
const Front = () => <><span className={s.w5}>I’m</span><span className={s.w6}>somewhat</span><span className={s.w7}>passionate.</span></>;

export default function GetToKnow() {
  return (
    <section className={s.section}>
      <div className={s.stage}>
        <p className={s.ghost} aria-hidden="true">Trang Cao</p>
        <h2 className="sr-only">Get to know me, or not. TLDR: I’m somewhat passionate.</h2>
        <div className={s.words} aria-hidden="true">
          <span className={s.w1}>Get to</span><span className={s.w2}>know me</span><span className={s.w3}>or not.</span><span className={s.w4}>TLDR:</span>
        </div>
        <div className={s.words} aria-hidden="true"><Front /></div>

        <Link href="/about-me" className={s.card}>
          <span className={s.inner} aria-hidden="true"><span className={s.words}><Front /></span></span>
          <Pic name="site/logo" alt="" className={s.logo} />
          <b>Product designer for AI startups and next-gen brands.</b>
          <span className={s.more}>About me <ArrowUpRight size={15} /></span>
        </Link>
        <a href="#contact" className={s.talk}><i><ArrowUpRight size={20} /></i><span>Let’s talk</span></a>

        <Pic name="know/matcha" alt="" className={`${s.item} ${s.matcha}`} />
        <Pic name="know/camera" alt="" className={`${s.item} ${s.camera}`} />
        <Pic name="know/figma" alt="" className={`${s.item} ${s.figma}`} />
        <Pic name="know/doll" alt="" className={`${s.item} ${s.doll}`} />
        <a href={LINKS.contentCreator} target="_blank" rel="noreferrer" className={s.creator}>
          <span>@serenainux</span><b>Design content<br />creator</b>
        </a>
      </div>
    </section>
  );
}
