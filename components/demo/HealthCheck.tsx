"use client";

import type { ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { useTimeline, type Timeline } from "./timeline";
import s from "./HealthCheck.module.css";

/* Every company, name and figure below is invented for the portfolio. Never replace them with client data. */

const APP = "Fidorn";

type Mark = "a" | "q" | "r" | "i" | "j";
const MARKS: Record<Mark, string> = { a: "Agreed", q: "Query drafted", r: "Needs review", i: "Issue", j: "Adjusted" };

function Tick({ mark }: { mark: Mark }) {
  return <span className={s.mark} data-mark={mark}>{mark}</span>;
}

/* ---- the whole app -------------------------------------------------------- */

type Stage = "collect" | "verify" | "finalize";
const STAGES: readonly { id: Stage | "review" | "report"; name: string; count: string }[] = [
  { id: "collect", name: "Collect & prepare data", count: "0/4" },
  { id: "verify", name: "Verify & resolve", count: "0/7" },
  { id: "finalize", name: "Finalize statements", count: "0/6" },
  { id: "review", name: "Review & sign off", count: "0/2" },
  { id: "report", name: "Report to the client", count: "0/1" }
];
/** Sam's steps in the menu. The last two need a person. */
const STEPS = [
  "Check fixed assets", "Agree the stock count", "Flag old customer balances", "Verify bank balances",
  "Review supplier balances", "Agree the VAT return", "Investigate rounding"
] as const;

type ShellProps = {
  stage?: Stage;
  /** Steps done in "Verify & resolve". */
  done?: number;
  running?: boolean;
  /** Steps that wait for a person. */
  yours?: readonly number[];
  /** Folds the step menu away, as the app does when a document opens. */
  folded?: boolean;
  reviewer?: boolean;
  view?: "AFS" | "Xero";
  children: ReactNode;
};

function Shell({ stage = "verify", done = STEPS.length, running, yours = [], folded, reviewer, view = "Xero", children }: ShellProps) {
  const order = STAGES.findIndex(item => item.id === stage);
  return (
    <div className={s.app} data-folded={folded ? "" : undefined}>
      <div className={s.rail}><i>◧</i><i>◆</i><i data-on="">▦</i><b>{reviewer ? "J" : "M"}</b></div>
      <div className={s.menu}><div>
        <div className={s.run}><span className={s.button} data-ready="">{running ? "❚❚ Pause" : "▶ Launch Sam"}</span><span>↻</span></div>
        <div className={s.people}>
          <p><span>Preparer</span><b>Mai Tran</b></p>
          <p><span>Reviewer</span><b>Jonas Reed</b></p>
          <p className={s.role} data-reviewer={reviewer ? "" : undefined}><span>Preparer</span><span data-spot="reviewer">Reviewer</span></p>
        </div>
        {STAGES.map((item, index) => (
          <div key={item.id} className={s.stage} data-on={item.id === stage ? "" : undefined}>
            <p><b>{item.name}</b><span>{index < order ? "✓" : item.id === "verify" && stage === "verify" ? `${Math.max(0, done - yours.length)}/${STEPS.length}` : item.count}</span></p>
            {item.id === "verify" && stage === "verify" && STEPS.map((step, at) => (
              <p key={step} className={s.step} data-state={yours.includes(at) ? "yours" : at < done ? "done" : at === done && running ? "now" : undefined}>
                <i />{step}{yours.includes(at) && <em>Review</em>}
              </p>
            ))}
          </div>
        ))}
      </div></div>
      <div className={s.main}>
        <div className={s.head}>
          <h4>Acme Traders</h4><span className={s.chip}>{reviewer ? "Reviewing" : "Editing"}</span>
          <span className={s.chip}>Year end <b>28 February 2026</b></span>
          <span className={s.toggle} data-afs={view === "AFS" ? "" : undefined}><span data-spot="xero">Xero</span><span data-spot="afs">AFS</span></span>
        </div>
        {children}
        <div className={s.chat}>Ask Sam anything…<i>↑</i></div>
      </div>
    </div>
  );
}

const TABS = ["Balance Sheet", "Profit or Loss", "AR", "AP", "FAR"];
const Tabs = () => <div className={s.tabs}>{TABS.map((tab, index) => <span key={tab} data-on={index === 0 ? "" : undefined}>{tab}</span>)}</div>;

type LineItem = { name: string; now: string; before: string; mark: Mark; note: string };
const LINES: readonly LineItem[] = [
  { name: "Property and equipment", now: "412,300.00", before: "458,100.00", mark: "a", note: "Agrees to the asset register" },
  { name: "Inventory", now: "286,450.00", before: "251,080.00", mark: "a", note: "Agrees to the stock count" },
  { name: "Trade receivables", now: "198,720.00", before: "164,300.00", mark: "r", note: "One balance is over 90 days old" },
  { name: "Bank", now: "64,218.40", before: "71,905.15", mark: "a", note: "Agrees to the bank statement" },
  { name: "Trade payables", now: "143,905.10", before: "150,220.75", mark: "q", note: "Supplier statement missing, request drafted" },
  { name: "VAT control", now: "31,440.00", before: "28,915.00", mark: "a", note: "Agrees to the VAT return" },
  { name: "Rounding", now: "−2.97", before: "0.00", mark: "i", note: "Should be nil at year end" }
];

type SheetProps = {
  /** Lines checked so far; the next one is being checked. */
  checked?: number;
  running?: boolean;
  /** Changes to a line, by name. */
  edit?: Readonly<Record<string, Partial<LineItem> & { editing?: boolean }>>;
  /** Line with something open under it. */
  open?: string;
  /** Line that `under` belongs to, and whether it is unfolded. */
  slot?: string;
  unfolded?: boolean;
  under?: ReactNode;
  /** Lines the reader should look at; the others step back. */
  focus?: readonly string[];
};

function Sheet({ checked = LINES.length, running, edit = {}, open, slot, unfolded, under, focus }: SheetProps) {
  return (
    <>
      <Tabs />
      <div className={s.sheet}>
        <div className={`${s.row} ${s.th}`}><span>Account</span><span>2026</span><span>2025</span><span>Check</span><span>Comment</span></div>
        {LINES.map((base, index) => {
          const { editing, ...change } = edit[base.name] ?? {};
          const line = { ...base, ...change };
          const done = index < checked;
          const live = Boolean(running) && index === checked;
          return (
            <div key={base.name} className={s.line} data-dim={focus && !focus.includes(base.name) ? "" : undefined}>
              <div className={s.row} data-live={live || open === base.name ? "" : undefined} data-spot={base.name}>
                <span>{line.name}</span>
                <span><i className={s.sum} data-spot={`${base.name} sum`} data-mark={done ? line.mark : undefined} data-edit={editing ? "" : undefined}>{line.now}</i></span>
                <span>{line.before}</span>
                <span className={s.pop} data-in={done ? "" : undefined}><Tick mark={line.mark} /></span>
                <span className={s.note}>
                  <em className={s.live} data-in={live ? "" : undefined}>Checking against the evidence…</em>
                  <em data-in={done ? "" : undefined}>{line.note}</em>
                </span>
              </div>
              {base.name === slot && <div className={s.fold} data-in={unfolded ? "" : undefined}><div>{under}</div></div>}
            </div>
          );
        })}
      </div>
      <div className={s.legend}>{(["a", "q", "r", "i", "j"] as const).map(mark => <span key={mark}><Tick mark={mark} />{MARKS[mark]}</span>)}</div>
    </>
  );
}

type FrameProps = { timeline: Timeline; label: string; caption: string; pointer?: string | null; press?: boolean; children: ReactNode };
const Frame = ({ children, ...rest }: FrameProps) => <Demo app={APP} title="Financial Health Check" tall {...rest}>{children}</Demo>;

/* ---- opening: Sam works down the balance sheet -------------------------------- */

const OPENING = [900, ...LINES.map(() => 950), 4200];

export function ReviewRun() {
  const timeline = useTimeline(OPENING);
  const checked = Math.max(0, timeline.step - 1);
  const running = timeline.step > 0 && timeline.step <= LINES.length;
  return (
    <Frame timeline={timeline}
      label="The Financial Health Check app. Sam works down the balance sheet line by line, ticks its steps in the menu and marks each line as agreed, needs review, query drafted or issue."
      caption="Sam checks every line and says what it found. Company and figures are made up.">
      <Shell done={timeline.step > LINES.length ? LINES.length : checked} running={running} yours={timeline.step > LINES.length ? [2, 6] : []}>
        <Sheet checked={timeline.step > LINES.length ? LINES.length : checked} running={running} />
      </Shell>
    </Frame>
  );
}

/* ---- context: the evidence comes from everywhere -------------------------------- */

const FILES = [
  ["XLSX", "Balance_Sheet_Feb2026.xlsx", "Xero"], ["PDF", "Statement_Feb.pdf", "Bank"], ["XLSX", "Stock_Count.xlsx", "Client email"],
  ["XLSX", "Asset_Register.xlsx", "Shared drive"], ["PDF", "VAT_Return_Feb.pdf", "Tax portal"], ["PDF", "Payslips_Feb.pdf", "Payroll"],
  ["XLSX", "Aged_Receivables.xlsx", "Xero"], ["PDF", "Loan_Agreement.pdf", "Shared drive"], ["PDF", "Supplier_Statement.pdf", "Client email"]
] as const;
const MISSING = FILES.length - 1;
const GATHER = [1200, ...FILES.map(() => 520), 3400];

export function Scattered() {
  const timeline = useTimeline(GATHER);
  const read = Math.min(timeline.step, MISSING);
  const over = timeline.step > MISSING;
  return (
    <Frame timeline={timeline}
      label="The source documents screen. Nine files from Xero, the bank, client emails, a shared drive, the tax portal and payroll are read one by one. Eight are verified and one is missing."
      caption="One year end, evidence from six places. Sam finds it and says what is missing.">
      <Shell stage="collect" running={!over}>
        <div className={s.docsHead}><b>Source documents</b><span>{read} of {FILES.length} verified{over ? " · 1 missing" : ""}</span></div>
        <div className={s.docs}>
          {FILES.map(([type, name, from], index) => {
            const missing = index === MISSING;
            const state = index < timeline.step ? (missing ? "missing" : "ok") : index === timeline.step && timeline.step > 0 ? "now" : undefined;
            return (
              <div key={name} data-state={state}>
                <i>{type}</i><b>{name}</b><span>{from}</span>
                <em>{state === "ok" ? "✓ Verified" : state === "missing" ? "Missing · request drafted" : state === "now" ? "Reading…" : "Not checked yet"}</em>
              </div>
            );
          })}
        </div>
      </Shell>
    </Frame>
  );
}

/* ---- who does what ----------------------------------------------------------------- */

const SPLIT = [1500, 2200, 2200, 4200];
const YOURS = ["Trade receivables", "Trade payables", "Rounding"];

export function WhoDoesWhat() {
  const timeline = useTimeline(SPLIT);
  const { step } = timeline;
  return (
    <Frame timeline={timeline}
      label="The checked balance sheet. First the four lines Sam settled are in focus. Then the three lines that need judgment are in focus, each with a question for the accountant, and the menu marks two steps as Review."
      caption="Four lines had a right answer. Three need a person.">
      <Shell yours={step >= 2 ? [2, 6] : []}>
        <div className={s.banner}>
          <b>✦ {step < 2 ? "Sam" : "You"}</b>
          <span>{step === 0 ? "7 lines checked" : step === 1 ? "4 lines have a right answer · settled" : "3 lines need your judgment"}</span>
        </div>
        <Sheet
          focus={step === 1 ? LINES.filter(line => line.mark === "a").map(line => line.name) : step >= 2 ? YOURS : undefined}
          edit={step >= 2 ? {
            "Trade receivables": { note: "Will this customer ever pay?" },
            "Trade payables": { note: "Send the request to the client?" },
            Rounding: { note: "Write it off?" }
          } : {}}
        />
      </Shell>
    </Frame>
  );
}

/* ---- Sam shows its work --------------------------------------------------------------- */

const STATEMENT = [
  ["Opening balance", "70,118.25"], ["Card sales", "130,126.90"], ["Supplier payments", "−96,412.75"],
  ["Salaries", "−38,200.00"], ["Bank charges", "−1,414.00"], ["Closing balance", "64,218.40"]
] as const;
const PROOF = [1300, 1100, 2400, 1200, 4600];

export function ShowsItsWork() {
  const timeline = useTimeline(PROOF);
  const { step } = timeline;
  const doc = step >= 4;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Bank" : step === 3 ? "source" : null} press={step === 1 || step === 3}
      label="The accountant opens the Bank line and sees the sources Sam compared and why they agree. A click on the bank statement opens it beside the table with the closing balance highlighted."
      caption="From a tick, to the reason, to the document.">
      <Shell folded={doc}>
        <div className={s.split} data-doc={doc ? "" : undefined}>
          <div className={s.left}>
            <Sheet open={step >= 1 ? "Bank" : undefined} slot="Bank" unfolded={step >= 2} under={
                <div className={s.card}>
                  <div>
                    <h5>Compare sources</h5>
                    <p><span>Xero · Balance sheet</span><span>64,218.40</span></p>
                    <p data-live={step >= 3 ? "" : undefined}><u data-spot="source">Bank statement, page 4 ↗</u><span>64,218.40 <em>✓ agrees</em></span></p>
                  </div>
                  <div>
                    <h5>Why it agrees</h5>
                    <p>✓ Closing balance matches to the cent</p>
                    <p>✓ No unmatched lines up to year end</p>
                  </div>
                </div>
            } />
          </div>
          <div className={s.doc}><div>
            <div className={s.docHead}><b>Statement_Feb.pdf</b><span>Opened from Bank</span></div>
            {STATEMENT.map(([name, sum], index) => <p key={name} data-hit={index === STATEMENT.length - 1 ? "" : undefined}><span>{name}</span><span>{sum}</span></p>)}
          </div></div>
        </div>
      </Shell>
    </Frame>
  );
}

/* ---- Sam says when it isn't sure ---------------------------------------------------------- */

const UNSURE = [1300, 1100, 2800, 1300, 4000];

export function NotSure() {
  const timeline = useTimeline(UNSURE);
  const { step } = timeline;
  const decided = step >= 4;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Trade receivables" : step === 3 ? "allow" : null} press={step === 1 || step === 3}
      label="The accountant opens Trade receivables, which Sam marked as needs review. Sam lists what it found and suggests an allowance. The accountant chooses it, and the line shows who decided."
      caption="Sam brings the facts. The accountant picks.">
      <Shell yours={decided ? [6] : [2, 6]}>
        <Sheet open={step >= 1 ? "Trade receivables" : undefined} slot="Trade receivables" unfolded={step >= 2}
          edit={decided ? { "Trade receivables": { mark: "j", note: "Allowance · decided by Mai" } } : {}}
          under={
              <div className={s.card}>
                <div>
                  <h5>Why it needs a person</h5>
                  <p><b>Harbour Lane Studio</b><span>24,600.00</span></p>
                  <p>! Invoice is 97 days old</p>
                  <p>! No payment since year end, two reminders</p>
                </div>
                <div>
                  <h5>Sam can’t tell if they will pay. It suggests an allowance.</h5>
                  <div className={s.choice} data-picked={decided ? "" : undefined}><span>They will pay</span><span data-spot="allow">Make an allowance</span></div>
                </div>
              </div>
          } />
      </Shell>
    </Frame>
  );
}

/* ---- people stay responsible ----------------------------------------------------------------- */

const ADJUST = [1200, 1100, 1300, 2700, 1100, 1900, 1300, 1300, 3600];

export function Adjust() {
  const timeline = useTimeline(ADJUST);
  const { step, loop } = timeline;
  const proposed = step >= 5;
  const reviewer = step >= 7;
  const approved = step >= 8;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Rounding sum" : step === 4 ? "propose" : step === 6 ? "reviewer" : step === 7 ? "approve" : null} press={step === 1 || step === 4 || step === 6 || step === 7}
      label="The accountant changes the rounding balance to zero. A journal line opens with an account Sam suggests. The accountant types the reason and proposes it. The view switches to the reviewer, who approves it."
      caption="A number changes only with a journal, a reason and a second person.">
      <Shell reviewer={reviewer} yours={approved ? [] : [6]}>
        <Sheet open="Rounding" slot="Rounding" unfolded={step >= 2}
          edit={{
            Rounding: {
              now: step >= 2 ? "0.00" : "−2.97", editing: step >= 1 && !proposed,
              mark: approved ? "a" : proposed ? "j" : "i",
              note: approved ? "AJE-01 · approved by Jonas" : proposed ? "AJE-01 · needs approval" : "Should be nil at year end"
            }
          }}
          under={
              proposed ? (
                <div className={s.journal} data-trail="">
                  <span><small>AJE-01 · proposed by Mai</small>Cents left by bank fee rounding</span>
                  <span className={s.button} data-ready={reviewer ? "" : undefined} data-spot="approve">{approved ? "✓ Approved" : "Approve"}</span>
                </div>
              ) : (
                <div className={s.journal}>
                  <span><small>Credit</small>Rounding 2.97</span>
                  <span><small>Debit</small>✦ Bank charges</span>
                  <span className={s.reason}><small>Why</small><Typed key={loop} on={step >= 3} text="Cents left by bank fee rounding" speed={55} /></span>
                  <span className={s.button} data-spot="propose" data-ready={step >= 4 ? "" : undefined}>Propose</span>
                </div>
              )
          } />
      </Shell>
    </Frame>
  );
}

/* ---- beyond Xero --------------------------------------------------------------------------------- */

const GROUPS = [
  { name: "Property and equipment", sum: "412,300.00", from: [["Motor vehicles", "394,000.00"], ["Computer equipment", "18,300.00"]] },
  { name: "Trade and other receivables", sum: "201,720.00", from: [["Accounts receivable", "198,720.00"], ["Staff loans", "3,000.00"]] },
  { name: "Cash and cash equivalents", sum: "64,218.40", from: [["Current account", "52,018.40"], ["Savings account", "12,200.00"]] },
  { name: "Borrowings", sum: "220,000.00", from: [["Vehicle loan", "120,000.00"], ["Equipment loan", "100,000.00"]] }
] as const;
const VIEWS = [2800, 1000, 4600];

export function TwoViews() {
  const timeline = useTimeline(VIEWS);
  const afs = timeline.step >= 2;
  return (
    <Frame timeline={timeline}
      pointer={timeline.step === 1 ? "afs" : null} press={timeline.step === 1}
      label="Switching from the Xero view to the annual financial statements view folds eight single accounts into four statement lines with the same totals."
      caption="Same numbers, two shapes: the books, and the statements they turn into.">
      <Shell stage="finalize" view={afs ? "AFS" : "Xero"}>
        <Tabs />
        <div className={s.groups} data-afs={afs ? "" : undefined}>
          <p className={s.groupsHead}><span>{afs ? "Annual Financial Statements" : "Accounts in Xero"}</span><span>2026</span></p>
          {GROUPS.map((group, index) => (
            <div key={group.name} style={{ "--i": index } as React.CSSProperties}>
              <div className={s.folded}><p><b>{group.name}</b><b>{group.sum}</b></p></div>
              <div className={s.accounts}><div>{group.from.map(([name, sum]) => <p key={name}><span>{name}</span><span>{sum}</span></p>)}</div></div>
            </div>
          ))}
        </div>
      </Shell>
    </Frame>
  );
}
