import type { Metadata } from "next";
import { Headline } from "@/components/ds";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return <Headline animate="swap">Work</Headline>;
}
