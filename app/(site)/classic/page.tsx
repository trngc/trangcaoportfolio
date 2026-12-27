import "@fontsource/inika/latin-400.css";
import type { Metadata } from "next";
import Bookshelf from "@/components/home/Bookshelf";
import FeaturedWork from "@/components/home/FeaturedWork";
import GetToKnow from "@/components/home/GetToKnow";
import Hero from "@/components/home/Hero";
import Journal from "@/components/home/Journal";
import Receipts from "@/components/home/Receipts";
import s from "./home.module.css";

/** The home page before the exhibition. Devices without 3D are sent here. */
export const metadata: Metadata = { title: "Portfolio", robots: { index: false } };

export default function ClassicPage() {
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
