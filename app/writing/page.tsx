import type { Metadata } from "next";
import { Headline } from "@/components/ds";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return <Headline>Writing</Headline>;
}
