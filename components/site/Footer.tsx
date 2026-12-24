"use client";

import { useRef } from "react";
import { EMAIL, LINKS } from "@/lib/site";
import s from "./Footer.module.css";

const ITEMS = [
  { label: "mail", href: LINKS.email },
  { label: "resume", href: LINKS.resume },
  { label: "linkedin", href: LINKS.linkedin },
  { label: "instagram", href: LINKS.instagram }
];

/** Closing page of the site: the invitation, the links and a hairline that follows the mouse. */
export default function Footer() {
  const line = useRef<HTMLElement>(null);

  return (
    <footer id="contact" className={s.footer}
      onPointerMove={event => {
        if (event.pointerType !== "mouse" || !line.current) return;
        line.current.style.translate = `${event.clientX}px 0`;
      }}>
      <p className={`${s.soft} ${s.hello}`} aria-hidden="true">SAY HELLO</p>
      <p className={`${s.soft} ${s.year}`} aria-hidden="true">©’26</p>
      <i ref={line} className={s.line} aria-hidden="true" />

      <p className={s.name}>Trang Cao</p>
      <a href={LINKS.email} className={s.address}>{EMAIL}</a>
      <div className={s.main}>
        <h2>let’s build<br />something that<br />actually works.</h2>
        <p>[ open to full-time roles and select projects ]<br />Montréal / Toronto / remote</p>
        <ul>
          {ITEMS.map(({ label, href }) => (
            <li key={label}><a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{label}</a></li>
          ))}
        </ul>
      </div>
      <div className={s.made}>
        <p>built with <b>precision</b></p>
        <small>© 2026 ThuyTrangCao.</small>
      </div>
    </footer>
  );
}
