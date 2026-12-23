import s from "./Receipts.module.css";

const QUOTES = [
  {
    text: "Trang is incredibly creative and genuinely great at what she does. She brings fresh ideas to the table and consistently turns them into thoughtful, well-executed designs.",
    from: "Dorian, CREATIVE DRIRECTOR @ ARTUR.ART"
  },
  {
    text: "Trang is exceptionally creative and consistently delivers high-quality work. She brings innovative thinking to every project and turns ideas into thoughtful, polished designs with great attention to detail.",
    from: "Muhammad, CEO @ SPEC AI"
  }
];

export default function Receipts() {
  return (
    <section className={s.section}>
      <h2 className={`t-label ${s.heading}`}>THE RECEIPTS // 02</h2>
      <div className={s.quotes}>
        <span className={s.mark} aria-hidden="true">&quot;</span>
        {QUOTES.map(({ text, from }) => (
          <figure key={from}>
            <blockquote>{text}</blockquote>
            <figcaption>— {from}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
