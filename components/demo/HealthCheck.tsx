"use client";

import type { ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { useTimeline } from "./timeline";
import s from "./HealthCheck.module.css";

/* Every company, name and figure below is invented for the portfolio. */

type Mark = "a" | "q" | "r" | "i" | "j";
const MARKS: Record<Mark, string> = { a: "Agreed", q: "Query drafted", r: "Needs review", i: "Issue", j: "Adjusted" };

function Tick({ mark }: { mark: Mark }) {
  return <span className={s.mark} data-mark={mark}>{mark}</span>;
}

function Window({ title = "Meridian Traders", sub = "Year end · 28 February 2026", children, className }: { title?: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className ? `${s.window} ${className}` : s.window}>
      <div className={s.top}><b>{title}</b><span>{sub}</span></div>
      {children}
    </div>
  );
}

/* ---- opening: Sam works down the balance sheet -------------------------- */

const LINES: readonly { name: string; now: string; before: string; mark: Mark; note: string }[] = [
  { name: "Property and equipment", now: "412,300.00", before: "458,100.00", mark: "a", note: "Agrees to the asset register" },
  { name: "Inventory", now: "286,450.00", before: "251,080.00", mark: "a", note: "Agrees to the stock count" },
  { name: "Trade receivables", now: "198,720.00", before: "164,300.00", mark: "r", note: "One balance is over 90 days old" },
  { name: "Bank", now: "64,218.40", before: "71,905.15", mark: "a", note: "Agrees to the bank statement" },
  { name: "Trade payables", now: "143,905.10", before: "150,220.75", mark: "q", note: "Supplier statement missing, request drafted" },
  { name: "VAT control", now: "31,440.00", before: "28,915.00", mark: "a", note: "Agrees to the VAT return" },
  { name: "Rounding", now: "−2.97", before: "0.00", mark: "i", note: "Should be nil at year end" }
];
const OPENING = [900, ...LINES.map(() => 950), 4200];

export function ReviewRun() {
  const timeline = useTimeline(OPENING);
  const { step } = timeline;
  const count = (mark: Mark) => LINES.filter((line, index) => index < step - 1 && line.mark === mark).length;
  return (
    <Demo timeline={timeline} tone="photo" className={s.opening}
      label="Sam checks a balance sheet line by line and marks each line as agreed, needs review, query drafted or issue."
      caption="Sam checks every line and says what it found. Company and figures are made up.">
      <Window>
        <div className={s.table} role="presentation">
          <div className={`${s.row} ${s.th}`}><span>Account</span><span>2026</span><span className={s.wide}>2025</span><span>Check</span><span>Comment</span></div>
          {LINES.map((line, index) => {
            const done = index < step - 1;
            const live = index === step - 1;
            return (
              <div key={line.name} className={s.row} data-live={live ? "" : undefined}>
                <span>{line.name}</span>
                <span><i className={s.sum} data-mark={done ? line.mark : undefined}>{line.now}</i></span>
                <span className={s.wide}>{line.before}</span>
                <span className={s.pop} data-in={done ? "" : undefined}><Tick mark={line.mark} /></span>
                <span className={s.note}>
                  <em className={s.live} data-in={live ? "" : undefined}>Checking against the evidence…</em>
                  <em data-in={done ? "" : undefined}>{line.note}</em>
                </span>
              </div>
            );
          })}
        </div>
        <div className={s.legend}>
          {(["a", "q", "r", "i"] as const).map(mark => <span key={mark}><Tick mark={mark} />{MARKS[mark]} <b>{count(mark)}</b></span>)}
        </div>
      </Window>
    </Demo>
  );
}

/* ---- context: the evidence is scattered ---------------------------------- */

const EVIDENCE = [
  { file: "statement_feb.pdf", from: "Bank", line: "Bank", sum: "64,218.40" },
  { file: "stock_count.xlsx", from: "Client email", line: "Inventory", sum: "286,450.00" },
  { file: "asset_register.xlsx", from: "Shared drive", line: "Property and equipment", sum: "412,300.00" },
  { file: "vat_return.pdf", from: "Tax portal", line: "VAT control", sum: "31,440.00" },
  { file: "payslips_feb.pdf", from: "Payroll", line: "Salaries payable", sum: "18,960.00" }
] as const;
const SCATTER = [1300, 700, 700, 700, 700, 3200];

export function Scattered() {
  const timeline = useTimeline(SCATTER);
  return (
    <Demo timeline={timeline} className={s.scatter}
      label="Five files from five different places are matched, one by one, to lines on the balance sheet."
      caption="Five balances, five places to look.">
      {EVIDENCE.map((item, index) => (
        <div key={item.file} className={s.match} data-in={timeline.step > index ? "" : undefined} style={{ "--i": index } as React.CSSProperties}>
          <span className={s.file}><b>{item.file}</b><small>{item.from}</small></span>
          <span className={s.wire} />
          <span className={s.line}><b>{item.line}</b><span>{item.sum}</span></span>
        </div>
      ))}
    </Demo>
  );
}

/* ---- who does what -------------------------------------------------------- */

const JOBS: readonly { ask: string; who: "sam" | "you" }[] = [
  { ask: "Does the bank balance match the statement?", who: "sam" },
  { ask: "Will this customer ever pay?", who: "you" },
  { ask: "Which documents are missing?", who: "sam" },
  { ask: "Is this a repair or a new asset?", who: "you" },
  { ask: "Does the balance sheet still balance?", who: "sam" },
  { ask: "Is the file ready to sign?", who: "you" }
];
const SORT = [700, ...JOBS.map(() => 1150), 3200];

export function WhoDoesWhat() {
  const timeline = useTimeline(SORT);
  const column = (who: "sam" | "you") => (
    <div className={s.lane} data-who={who}>
      <div className={s.laneHead}><b>{who === "sam" ? "Sam" : "Accountant"}</b><span>{who === "sam" ? "Has a right answer" : "Needs judgment"}</span></div>
      {JOBS.map((job, index) => job.who === who && (
        <p key={job.ask} className={s.job} data-in={index < timeline.step ? "" : undefined}>{job.ask}</p>
      ))}
    </div>
  );
  return (
    <Demo timeline={timeline} className={s.lanes}
      label="Six review questions sort themselves into two columns. Questions with a right answer go to Sam. Questions that need judgment go to the accountant."
      caption="One rule decides who gets the question.">
      {column("sam")}{column("you")}
    </Demo>
  );
}

/* ---- Sam shows its work ----------------------------------------------------- */

const SHEET = [
  ["Opening balance", "70,118.25"], ["Card sales", "130,126.90"], ["Supplier payments", "−96,412.75"],
  ["Salaries", "−38,200.00"], ["Bank charges", "−1,414.00"], ["Closing balance", "64,218.40"]
] as const;
const PROOF = [1300, 1100, 2400, 1200, 4200];

export function ShowsItsWork() {
  const timeline = useTimeline(PROOF);
  const { step } = timeline;
  return (
    <Demo timeline={timeline} className={s.proof}
      pointer={step === 1 ? "bank" : step === 3 ? "source" : null} press={step === 1 || step === 3}
      label="The accountant opens the Bank line, sees the sources Sam compared and the reasons, then opens the bank statement beside it with the closing balance highlighted."
      caption="From a tick, to the reason, to the document.">
      <div className={s.split} data-doc={step >= 4 ? "" : undefined}>
        <Window sub="Balance sheet">
          <div className={s.table}>
            <div className={`${s.row} ${s.slim}`}><span>Inventory</span><span><i className={s.sum} data-mark="a">286,450.00</i></span><span><Tick mark="a" /></span></div>
            <div className={`${s.row} ${s.slim}`} data-live={step >= 1 ? "" : undefined} data-spot="bank"><span>Bank</span><span><i className={s.sum} data-mark="a">64,218.40</i></span><span><Tick mark="a" /></span></div>
            <div className={s.fold} data-in={step >= 2 ? "" : undefined}><div>
              <div className={s.card}>
                <h4>Compare sources</h4>
                <p className={s.pair}><span>Accounting system<small>Balance sheet</small></span><span>64,218.40</span></p>
                <p className={s.pair} data-live={step >= 3 ? "" : undefined}><span><u data-spot="source">Bank statement ↗</u><small>Closing balance, page 4</small></span><span>64,218.40<small className={s.ok}>✓ agrees</small></span></p>
                <h4>Why it agrees</h4>
                <p className={s.why}>Closing balance matches to the cent</p>
                <p className={s.why}>No unmatched lines up to year end</p>
              </div>
            </div></div>
            <div className={`${s.row} ${s.slim}`}><span>VAT control</span><span><i className={s.sum} data-mark="a">31,440.00</i></span><span><Tick mark="a" /></span></div>
          </div>
        </Window>
        <div className={s.doc}>
          <div className={s.top}><b>statement_feb.pdf</b><span>Page 4</span></div>
          <div className={s.paper}>
            {SHEET.map(([name, sum], index) => <p key={name} data-hit={index === SHEET.length - 1 ? "" : undefined}><span>{name}</span><span>{sum}</span></p>)}
          </div>
        </div>
      </div>
    </Demo>
  );
}

/* ---- Sam says when it isn't sure ------------------------------------------- */

const UNSURE = [1500, 1500, 1500, 1500, 3600];

export function NotSure() {
  const timeline = useTimeline(UNSURE);
  const { step } = timeline;
  return (
    <Demo timeline={timeline} className={s.unsure}
      pointer={step === 3 ? "allow" : null} press={step === 3}
      label="Sam marks a customer balance as needs review, lists what it found and suggests a next step. The accountant chooses, and the line shows who decided."
      caption="Sam brings the facts. The accountant picks.">
      <Window title="Harbour Lane Studio" sub="Trade receivables">
        <div className={s.verdict}>
          <span className={s.flip} data-in={step < 4 ? "" : undefined}><Tick mark="r" /> Needs review</span>
          <span className={s.flip} data-in={step >= 4 ? "" : undefined}><Tick mark="j" /> Decided by the accountant</span>
          <b>24,600.00</b>
        </div>
        <ul className={s.found}>
          <li data-in="">Invoice is 97 days old</li>
          <li data-in={step >= 1 ? "" : undefined}>No payment since year end</li>
          <li data-in={step >= 1 ? "" : undefined} style={{ transitionDelay: ".25s" }}>Two reminders, no reply</li>
        </ul>
        <div className={s.ask} data-in={step >= 2 ? "" : undefined}>
          <p><b>Sam can’t tell if they will pay.</b> It suggests an allowance.</p>
          <div className={s.choice} data-picked={step >= 4 ? "" : undefined}>
            <span>They will pay</span><span data-spot="allow">Make an allowance</span>
          </div>
        </div>
      </Window>
      <div className={s.states}>
        {(["a", "q", "r", "i", "j"] as const).map(mark => <span key={mark} data-on={mark === (step >= 4 ? "j" : "r") ? "" : undefined}><Tick mark={mark} />{MARKS[mark]}</span>)}
      </div>
    </Demo>
  );
}

/* ---- people stay responsible -------------------------------------------------- */

const ADJUST = [1200, 1100, 1300, 2700, 1100, 1900, 1200, 3400];

export function Adjust() {
  const timeline = useTimeline(ADJUST);
  const { step, loop } = timeline;
  const proposed = step >= 5;
  const approved = step >= 7;
  return (
    <Demo timeline={timeline} className={s.adjust}
      pointer={step === 1 ? "cell" : step === 4 ? "propose" : step === 6 ? "approve" : null} press={step === 1 || step === 4 || step === 6}
      label="The accountant changes the rounding balance to zero. A journal line opens with an account Sam suggests, the accountant types the reason and proposes it, and a reviewer approves it."
      caption="A number changes only with a journal, a reason and a second person.">
      <Window sub="Balance sheet">
        <div className={s.table}>
          <div className={`${s.row} ${s.slim}`}><span>VAT control</span><span><i className={s.sum} data-mark="a">31,440.00</i></span><span><Tick mark="a" /></span></div>
          <div className={`${s.row} ${s.slim}`} data-live="">
            <span>Rounding</span>
            <span><i className={s.sum} data-spot="cell" data-mark={approved ? "a" : proposed ? "j" : "i"} data-edit={step >= 1 && !proposed ? "" : undefined}>{step >= 2 ? "0.00" : "−2.97"}</i></span>
            <span><Tick mark={approved ? "a" : proposed ? "j" : "i"} /></span>
          </div>
          <div className={s.fold} data-in={step >= 2 && step < 5 ? "" : undefined}><div>
            <div className={s.journal}>
              <span><small>Credit</small>Rounding 2.97</span>
              <span><small>Debit</small><em>✦</em> Bank charges</span>
              <span className={s.reason}><small>Why</small><Typed key={loop} on={step >= 3} text="Cents left by bank fee rounding" speed={55} /></span>
              <span className={s.button} data-spot="propose" data-ready={step >= 4 ? "" : undefined}>Propose</span>
            </div>
          </div></div>
          <div className={s.fold} data-in={proposed ? "" : undefined}><div>
            <div className={s.trail}>
              <p><b>AJE-01</b> proposed by the preparer<small>Cents left by bank fee rounding</small></p>
              <span className={s.button} data-ready="" data-spot="approve" data-done={approved ? "" : undefined}>{approved ? "Approved by the reviewer" : "Approve"}</span>
            </div>
          </div></div>
          <div className={`${s.row} ${s.slim}`}><span>Trade payables</span><span><i className={s.sum} data-mark="q">143,905.10</i></span><span><Tick mark="q" /></span></div>
        </div>
      </Window>
    </Demo>
  );
}

/* ---- beyond Xero ----------------------------------------------------------------- */

const GROUPS = [
  { name: "Property and equipment", sum: "412,300.00", from: [["Motor vehicles", "394,000.00"], ["Computer equipment", "18,300.00"]] },
  { name: "Trade and other receivables", sum: "201,720.00", from: [["Accounts receivable", "198,720.00"], ["Staff loans", "3,000.00"]] },
  { name: "Cash and cash equivalents", sum: "64,218.40", from: [["Current account", "52,018.40"], ["Savings account", "12,200.00"]] },
  { name: "Borrowings", sum: "220,000.00", from: [["Vehicle loan", "120,000.00"], ["Equipment loan", "100,000.00"]] }
] as const;
const VIEWS = [2600, 1000, 3800, 900];

export function TwoViews() {
  const timeline = useTimeline(VIEWS);
  const afs = timeline.step >= 2;
  return (
    <Demo timeline={timeline} className={s.views}
      pointer={timeline.step === 1 ? "afs" : timeline.step === 3 ? "accounts" : null} press={timeline.step === 1 || timeline.step === 3}
      label="Switching from the Xero view to the annual financial statements view folds single accounts into statement lines, with the same totals."
      caption="Same numbers, two shapes: the books, and the statements they turn into.">
      <Window sub={afs ? "Annual Financial Statements view" : "Xero view"}>
        <div className={s.switch} data-afs={afs ? "" : undefined}>
          <span data-spot="accounts">Xero view</span>
          <span data-spot="afs">AFS view</span>
        </div>
        <div className={s.groups} data-afs={afs ? "" : undefined}>
          {GROUPS.map((group, index) => (
            <div key={group.name} className={s.group} style={{ "--i": index } as React.CSSProperties}>
              <div className={s.folded}><p><b>{group.name}</b><b>{group.sum}</b></p></div>
              <div className={s.accounts}><div>{group.from.map(([name, sum]) => <p key={name}><span>{name}</span><span>{sum}</span></p>)}</div></div>
            </div>
          ))}
        </div>
      </Window>
    </Demo>
  );
}
