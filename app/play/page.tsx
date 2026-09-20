import type { Metadata } from "next";
import { Headline } from "@/components/ds";

export const metadata: Metadata = { title: "Play" };

export default function PlayPage() {
  return <Headline>Play</Headline>;
}
