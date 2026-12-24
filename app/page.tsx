import "@fontsource/inika/latin-400.css";
import Bookshelf from "@/components/home/Bookshelf";
import FeaturedWork from "@/components/home/FeaturedWork";
import GetToKnow from "@/components/home/GetToKnow";
import Hero from "@/components/home/Hero";
import Journal from "@/components/home/Journal";
import Receipts from "@/components/home/Receipts";
import s from "./home.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className={s.sheet}>
        <FeaturedWork />
        <Bookshelf />
        <Journal />
        <GetToKnow />
        <Receipts />
      </div>
    </>
  );
}
