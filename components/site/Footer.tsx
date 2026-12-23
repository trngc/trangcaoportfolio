import { ArrowUpRight } from "@/components/ui/icons";
import { EMAIL, LINKS } from "@/lib/site";
import s from "./Footer.module.css";

const ITEMS = [
  { label: EMAIL, href: LINKS.email },
  { label: "RESUME", href: LINKS.resume },
  { label: "LINKEDIN", href: LINKS.linkedin },
  { label: "INSTAGRAM", href: LINKS.instagram }
];

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div>
        <p className={s.name}>TRANG CAO</p>
        <p className={s.legal}>© 2026 ThuyTrangCao. Built with precision.</p>
      </div>
      <ul className={s.links}>
        {ITEMS.map(({ label, href }) => (
          <li key={label}>
            <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
              <span>{label}</span>
              <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
