import type { Metadata } from "next";
import { Headline } from "@/components/ds";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <Headline>About</Headline>;
}
