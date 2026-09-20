/** Every route in the site navigation, in order. The top bar reads this; nothing else defines routes. */
export type NavItem = {
  label: string;
  href: string;
  /** Leaves the site: opens in a new tab and is never marked active. */
  external?: boolean;
};

export const NAV: readonly NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Writing", href: "/writing" },
  { label: "Play", href: "/play" },
  // TODO: the real profile URL.
  { label: "Instagram", href: "https://www.instagram.com/serenainux/", external: true }
];

/** A section is active on its own page and on anything nested under it. */
export function isActive(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(href + "/");
}
