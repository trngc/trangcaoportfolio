"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Pic } from "@/components/ui/Media";
import { LINKS, NAV } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import s from "./Header.module.css";

/** Slides away while scrolling down and comes back on the first scroll up. */
export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = Math.max(0, scrollY);
      if (Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <header className={hidden ? `${s.header} ${s.hidden}` : s.header} data-shown={!hidden}>
      <Link href="/" className={s.logo} aria-label="Trang Cao, home">
        <Pic name="site/logo" alt="" eager />
      </Link>
      <nav className={s.nav} aria-label="Primary">
        {NAV.map(item => (
          <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
        <a href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
          <span className={s.long}>Instagram</span>
          <span className={s.short}>IG</span>
        </a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
