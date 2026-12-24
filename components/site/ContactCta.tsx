import Pill from "@/components/ui/Pill";
import { LINKS } from "@/lib/site";
import s from "./ContactCta.module.css";

export default function ContactCta({ action }: { action: string }) {
  return (
    <section id="contact" className={s.cta}>
      <h2 className={s.title}>
        LET&apos;S BUILD SOMETHING THAT <mark>ACTUALLY WORKS.</mark>
      </h2>
      <p className={s.body}>
        Open to full-time product design roles, and to select projects. Montréal / Toronto / remote.
      </p>
      <Pill href={LINKS.email}>{action}</Pill>
    </section>
  );
}
