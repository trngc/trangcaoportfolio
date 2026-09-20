import Link from "next/link";
import type { ReactNode } from "react";
import { NAV, type NavItem } from "@/lib/nav";
import Clock from "./Clock";
import TopBarNav from "./TopBarNav";

export type TopBarProps = {
  /** Plain-text name. Shown when there is no logo, and used as the logo's accessible name. */
  brand: string;
  /** A wordmark, usually an inline SVG. Falls back to `brand`. */
  logo?: ReactNode;
  place: string;
  /** IANA zone for the clock, so the time is the time in `place`. */
  timeZone: string;
  items?: readonly NavItem[];
  /** Accessible name for the nav landmark; change it if the bar appears twice on a page. */
  navLabel?: string;
};

/**
 * Site navigation. Three zones on one row — logo, links, place and time — with the
 * links centred on the page rather than between the two outer zones. Below 900px
 * the links drop to their own row.
 *
 * <TopBar brand="Trang Cao" place="Montreal" timeZone="America/Toronto" />
 */
export default function TopBar({ brand, logo, place, timeZone, items = NAV, navLabel }: TopBarProps) {
  return (
    <header className="fd-topbar">
      <div className="fd-topbar__brand">
        <Link href="/" aria-label={logo ? brand : undefined}>{logo ?? brand}</Link>
      </div>
      <TopBarNav items={items} label={navLabel} />
      <div className="fd-topbar__meta">
        {place}
        <Clock timeZone={timeZone} />
      </div>
    </header>
  );
}
