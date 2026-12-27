export const EMAIL = "caothuytrang18@gmail.com";

export const LINKS = {
  email: `mailto:${EMAIL}`,
  resume: "https://drive.google.com/file/d/1nNPVnEA-fD6dIYaR7BwW_xuEKn2l7Jlf/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/thuytrangcao/",
  instagram: "https://www.instagram.com/serenainux/",
  contentCreator: "https://interactive-influence-024773.framer.app/",
  chuchubeCafe: "https://chuchubecoffee.web.app/"
} as const;

/** The rooms of the exhibition, which is the home page. */
export const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Playground", href: "/#playground" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" }
] as const;
