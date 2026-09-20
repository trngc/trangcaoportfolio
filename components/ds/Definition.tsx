export type DefinitionSense = {
  /** Part of speech, e.g. "v." or "n." */
  pos: string;
  text: string;
};

export type DefinitionProps = {
  word: string;
  ipa?: string;
  senses?: DefinitionSense[];
};

/**
 * Dictionary entry. Useful when a word in the page is doing conceptual work
 * and its plain meaning is the point.
 *
 * <Definition word="Fold" ipa="/fəʊld/" senses={[
 *   { pos: "v.", text: "to bend a thing over onto itself" },
 *   { pos: "n.", text: "the mark a decision leaves" }
 * ]} />
 */
export default function Definition({ word, ipa, senses = [] }: DefinitionProps) {
  return (
    <div className="fd-def">
      <div className="fd-def__head">
        <span className="fd-def__word">{word}</span>
        {ipa && <span className="fd-def__ipa">{ipa}</span>}
      </div>
      {senses.map((s, i) => (
        <div className="fd-def__sense" key={i}>
          <span className="fd-def__pos">{s.pos}</span>
          <span>{s.text}</span>
        </div>
      ))}
    </div>
  );
}
