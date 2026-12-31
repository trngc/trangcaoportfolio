/** Cards on the hero ring, in order. Files are 720x780, in public/media/ring. */
export type RingCard = { file: string; label: string; href: string };

const card = (name: string, label: string, href: string): RingCard => ({ file: `/media/ring/${name}.webp`, label, href });

export const RING: readonly RingCard[] = [
  card("spec-ai", "Spec AI", "/specai"),
  card("portrait", "About me", "/about-me"),
  card("artur-art", "Artur.art", "/arturart"),
  card("landseed", "Tay Ridge Village", "/landseed"),
  card("works", "Let's talk", "/#contact"),
  card("one-ask-away", "One Ask Away", "/one-ask-away"),
  card("espresso-ui", "Espresso UI", "/espressoui"),
  card("noro", "Noro", "/noro"),
  card("workflow", "Chuchube Workflow", "/chuchube"),
  card("ai-hire", "AI Hire AI", "/ai-hire"),
  card("chuchube", "Playground", "/play"),
  card("serava", "Serava", "/serava")
];
