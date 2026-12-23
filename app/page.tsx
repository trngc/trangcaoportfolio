import "@fontsource/inika/latin-400.css";
import FeaturedWork from "@/components/home/FeaturedWork";
import GetToKnow from "@/components/home/GetToKnow";
import Hero from "@/components/home/Hero";
import Journal from "@/components/home/Journal";
import Receipts from "@/components/home/Receipts";
import WorksMarquee from "@/components/home/WorksMarquee";
import ContactCta from "@/components/site/ContactCta";
import s from "./home.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className={s.sheet}>
        <FeaturedWork />
        <WorksMarquee />
        <Journal />
        <GetToKnow />
        <Receipts />
        <ContactCta action="CONTACT ME" />
      </div>
    </>
  );
}
