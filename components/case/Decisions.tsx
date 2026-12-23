import { ChevronRight } from "@/components/ui/icons";
import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./Decisions.module.css";

export type Decision = { question: string; tension: string; decision: string; image: MediaName; alt: string };

/** Native <details>, so it works without JavaScript and is searchable with find-in-page. */
export default function Decisions({ items }: { items: readonly Decision[] }) {
  return (
    <div className={s.list}>
      {items.map(({ question, tension, decision, image, alt }) => (
        <details key={question} className={s.item}>
          <summary>
            <span>{question}</span>
            <ChevronRight size={20} />
          </summary>
          <div className={s.body}>
            <p>{tension}</p>
            <h4>Decision:</h4>
            <p>{decision}</p>
            <Pic name={image} alt={alt} />
          </div>
        </details>
      ))}
    </div>
  );
}
