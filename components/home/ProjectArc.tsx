import { ArcCarousel, LetterSwap, MONO_SWAP } from "@/components/ds";
import { PROJECTS, projectHref } from "@/content/projects";

const HEADING = "[ SELECTED WORK ]";

/**
 * The case studies, travelling the arc below the hero. Each one is an ordinary link
 * with its own label, so the set works from the keyboard in content order.
 *
 * The cover is a placeholder: a solid ink block at the size the real cover will be.
 * Replace the block with the image and nothing else has to move.
 */
export default function ProjectArc() {
  return (
    <nav className="projects" aria-label="Case studies">
      <h2 className="projects__caption" aria-label={HEADING}>
        <LetterSwap text={HEADING} trigger="view" stagger={MONO_SWAP.stagger} spring={MONO_SWAP.spring} />
      </h2>
      <ArcCarousel chordRatio={1} rise={135} apexY={370} duration={27} stackBelow={852} className="projects__arc">
        {PROJECTS.map((p, i) => (
          <a className="projects__card" key={p.slug} href={projectHref(p)}>
            <span className="projects__cover">
              <span className="projects__index">{String(i + 1).padStart(2, "0")}</span>
              <span className="projects__title">{p.title}</span>
              <span className="projects__kind">{p.kind} · {p.year}</span>
            </span>
          </a>
        ))}
      </ArcCarousel>
    </nav>
  );
}
