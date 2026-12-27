import type { Metadata } from "next";

/** Shared by the two root layouts: the exhibition (home) and the rest of the site. */
export const metadata: Metadata = {
  title: { default: "Trang Cao — Product Designer", template: "%s — Trang Cao" },
  description: "Product Designer for AI startups, and next-gen brands / Design Content Creator.",
  // The Tc mark on its own: black on light tab bars, white on dark ones.
  icons: {
    icon: [
      { url: "/icons/tc-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/icons/tc-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" }
    ],
    apple: "/apple-icon.png"
  }
};
