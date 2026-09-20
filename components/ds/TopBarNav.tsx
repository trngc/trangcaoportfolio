"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, type NavItem } from "@/lib/nav";

export type TopBarNavProps = {
  items: readonly NavItem[];
  /** Accessible name for the nav landmark. */
  label?: string;
};

/**
 * The link row inside TopBar. It is a client component only because the active
 * state needs the current path, which a server component cannot read.
 */
export default function TopBarNav({ items, label = "Primary" }: TopBarNavProps) {
  const pathname = usePathname();
  return (
    <nav className="fd-topbar__nav" aria-label={label}>
      <ul>
        {items.map(item => (
          <li key={item.href}>
            {item.external ? (
              <a className="fd-topbar__link" href={item.href} target="_blank" rel="noreferrer noopener">
                {item.label}
                <span aria-hidden="true">&nbsp;↗</span>
                <span className="fd-visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link
                className="fd-topbar__link"
                href={item.href}
                aria-current={isActive(item.href, pathname) ? "page" : undefined}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
