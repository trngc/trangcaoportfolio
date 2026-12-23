import Link from "next/link";
import type { ReactNode } from "react";
import s from "./Pill.module.css";

/** The dark rounded button used for the main calls to action. */
export default function Pill({ href, children }: { href: string; children: ReactNode }) {
  const inner = <span className={s.label}>{children}</span>;
  return href.startsWith("/") ? (
    <Link className={s.pill} href={href}>{inner}</Link>
  ) : (
    <a className={s.pill} href={href}>{inner}</a>
  );
}
