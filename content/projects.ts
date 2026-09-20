/** The case studies the home page arc reads from. One place; add or reorder here. */
export type Project = {
  slug: string;
  title: string;
  /** Short line under the title — what the work was. */
  kind: string;
  year: string;
};

// TODO: placeholder case studies. Replace with the real work, and add a route at
// app/work/[slug] (or a page each) — these links 404 until then.
export const PROJECTS: readonly Project[] = [
  { slug: "case-study-one",   title: "Case study one",   kind: "Product design",     year: "2025" },
  { slug: "case-study-two",   title: "Case study two",   kind: "Design system",      year: "2025" },
  { slug: "case-study-three", title: "Case study three", kind: "AI-native interface", year: "2024" },
  { slug: "case-study-four",  title: "Case study four",  kind: "Front-end craft",    year: "2024" }
];

export const projectHref = (p: Project) => `/work/${p.slug}`;
