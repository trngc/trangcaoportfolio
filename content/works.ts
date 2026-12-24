import type { MediaName } from "@/components/ui/Media";

export type Work = {
  client: string;
  title: string;
  image: MediaName;
  look: "light" | "dark";
  /** No href yet means the card reads "Coming soon". */
  href?: string;
};

export const WORKS: readonly Work[] = [
  { client: "Spec AI", title: "AI Document Review Redesign", image: "home/spec-app", look: "light", href: "/specai" },
  { client: "Genetec Inc.", title: "Internal Supply Chain Platform", image: "works/genetec", look: "light", href: "/sp" },
  { client: "Oppia Foundation", title: "Kid's Education Platform", image: "works/oppia", look: "dark" },
  { client: "Chuchube", title: "AI Orchestrator for Engineers", image: "chuchube/hero", look: "light", href: "/chuchube" },
  { client: "Landseed", title: "TayRidge Real Estate Website", image: "works/landseed", look: "light", href: "/landseed" },
  { client: "AWS Hackathon 2026", title: "AI-powered SaaS recruitment platform", image: "works/ai-hire", look: "dark", href: "/ai-hire" },
  { client: "AWS Hackathon 2025", title: "Mental Context Recovery Agent", image: "works/noro", look: "light", href: "/noro" },
  { client: "My first ever UI project", title: "Wellness Travel App", image: "works/serava", look: "dark", href: "/serava" }
];
