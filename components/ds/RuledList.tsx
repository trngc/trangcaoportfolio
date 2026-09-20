import type { ReactNode } from "react";

export type RuledListProps = {
  caption?: ReactNode;
  items?: ReactNode[];
  /** Only when the items really are a sequence — a process, a timeline. */
  numbered?: boolean;
};

/**
 * Rows separated by hairlines. Pass `numbered` only when the items really are
 * a sequence — a process, a timeline. For an unordered set of things, leave it
 * off: numbers imply an order the content does not have.
 *
 * <RuledList caption="Core threads" items={["Product design", "Design systems"]} />
 */
export default function RuledList({ caption, items = [], numbered = false }: RuledListProps) {
  return (
    <div>
      {caption && <h2 className="fd-list__caption">{caption}</h2>}
      {numbered ? (
        <ol className="fd-list">
          {items.map((it, i) => (
            <li key={i}>
              <span className="fd-list__index">{String(i + 1).padStart(2, "0")}</span>
              <span>{it}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="fd-list fd-list--plain">
          {items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      )}
    </div>
  );
}
