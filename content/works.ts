export type Work = {
  client: string;
  title: string;
  /** Cover artwork in public/media/books, 640x854. Its top third is plain cloth, which also covers the spine. */
  cover: string;
  /** Cloth colour, and the colour of the type on it. */
  cloth: string;
  ink: string;
  /** Size of the book on the shelf in px, and how far it leans in degrees. */
  height: number;
  thick: number;
  lean?: number;
  /** No href yet means the book reads "Coming soon". */
  href?: string;
};

const cover = (name: string) => `/media/books/${name}.webp`;

export const WORKS: readonly Work[] = [
  { client: "Spec AI", title: "AI Design Review", cover: cover("spec-ai"), cloth: "#c8c0e2", ink: "#1d1833", height: 420, thick: 66, href: "/specai" },
  { client: "One Ask Away", title: "Alumni Mentoring Platform", cover: cover("one-ask-away"), cloth: "#7f9ab0", ink: "#0f1a24", height: 440, thick: 78, href: "/one-ask-away" },
  { client: "Chuchube", title: "AI Orchestrator for Engineers", cover: cover("chuchube"), cloth: "#d9a945", ink: "#1a1407", height: 368, thick: 52, href: "/chuchube" },
  { client: "AWS Hackathon 2026", title: "AI Hire", cover: cover("ai-hire"), cloth: "#d1cec7", ink: "#191816", height: 432, thick: 70, href: "/ai-hire" },
  { client: "AWS Hackathon 2025", title: "Mental Context Recovery", cover: cover("noro"), cloth: "#45332c", ink: "#f6dfe0", height: 376, thick: 54, href: "/noro" },
  { client: "Landseed", title: "TayRidge Real Estate", cover: cover("landseed"), cloth: "#ca6d44", ink: "#1f0d05", height: 404, thick: 60, href: "/landseed" },
  { client: "Oppia Foundation", title: "Kids’ Education Platform", cover: cover("oppia"), cloth: "#34654e", ink: "#f3f1e6", height: 352, thick: 48, lean: -5 },
  { client: "My first ever UI project", title: "Wellness Travel App", cover: cover("serava"), cloth: "#e4babd", ink: "#33171b", height: 396, thick: 50, lean: 4, href: "/serava" }
];
