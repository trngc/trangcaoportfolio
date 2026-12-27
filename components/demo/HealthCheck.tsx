"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { useTimeline, type Timeline } from "./timeline";
import s from "./HealthCheck.module.css";

/* Every company, name and figure below is invented for the portfolio. Never replace them with client data.
   The interface itself follows the Fidorn product: same layout, type, colours and components. */

const APP = "Fidorn";

/** The product is laid out for this width; the window scales it to fit. */
const DESIGN = 1180;
/** Below this the window shows the phone layout, unscaled. */
const NARROW = 700;
/** Never larger than this, so a wide window shows more rows, not bigger text. */
const MAX_SCALE = .86;

/* ---- check marks, as in the product ------------------------------------------- */

type Mark = "a" | "i" | "q" | "r" | "j";
const MARKS: readonly [Mark, string][] = [["a", "Agreed"], ["i", "Issue"], ["q", "Query drafted"], ["r", "Needs review"], ["j", "Adjusted"]];
const Tick = ({ mark, small }: { mark: Mark; small?: boolean }) => <span className={s.xk} data-mark={mark} data-small={small ? "" : undefined}>{mark}</span>;

/* ---- icons ------------------------------------------------------------------ */

const Spark = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M7.5 1.5l1.3 3.9 3.9 1.3-3.9 1.3-1.3 3.9-1.3-3.9-3.9-1.3 3.9-1.3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><circle cx="12.3" cy="2.7" r="1" fill="currentColor" /></svg>
);
const Chev = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Down = () => <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Refresh = () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M13.6 2.2v3.2h-3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Clock = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.8" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5v3.2l2 1.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Mail = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.3" /><path d="M2.6 4.6L8 8.6l5.4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Pencil = () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.5 2.5l3 3-8 8H2.5v-3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
const Upload = () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 11V3M4.5 6.5L8 3l3.5 3.5M3 13.5h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Check = () => <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Panel = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.2" stroke="currentColor" strokeWidth="1.4" /><path d="M6 3v10" stroke="currentColor" strokeWidth="1.4" /></svg>;
const Gear = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" strokeLinecap="round" /></svg>;
/** A document, with its type written on it, as on the product's source tiles. */
const FileIcon = ({ type }: { type: string }) => (
  <svg className={s.ficon} width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
    <path d="M3.5 1.5h19l9 9v28a2 2 0 0 1-2 2h-26a2 2 0 0 1-2-2v-35a2 2 0 0 1 2-2z" fill="var(--hc-panel)" stroke="var(--hc-border2)" />
    <path d="M22.5 1.5v7a2 2 0 0 0 2 2h7" fill="none" stroke="var(--hc-border2)" />
    <text x="17" y="27" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="var(--hc-faint)" letterSpacing=".3">{type}</text>
  </svg>
);

/* ---- the workflow, as Sam runs it ------------------------------------------- */

type Group = { name: string; sam: readonly string[]; people?: readonly string[] };
const GROUPS: readonly Group[] = [
  { name: "Collect & prepare data", sam: ["Connect to Xero and retrieve financial data", "Pull balance sheet and profit & loss", "Retrieve aged receivables and payables", "Gather supporting documents"] },
  {
    name: "Verify & resolve",
    sam: ["Check fixed assets and disposals", "Review balance sheet movements", "Flag unusual customer balances", "Verify bank balances against statements", "Flag unusual supplier balances", "Review VAT returns and reconciliations", "Check opening balance differences"],
    people: ["Investigate suspense and rounding differences", "Compile outstanding client queries"]
  },
  { name: "Finalize statements & assess health", sam: ["Roll forward prior-year working papers", "Import trial balance into Draftworx", "Validate trial balance and account mappings", "Compare financial statement totals", "Review statement of changes in equity", "Assess financial health"] },
  { name: "Review & sign off", sam: ["Send to the reviewer", "Review and leave notes", "Approve and lock"] },
  { name: "Report to the client", sam: ["Send the report to the client"] }
];
const TOTAL = GROUPS.reduce((sum, group) => sum + group.sam.length + (group.people?.length ?? 0), 0);

type Flow = {
  /** Group being worked on. */
  group: number;
  /** Sam's steps done in that group. */
  done: number;
  running?: boolean;
  /** Person step that is current, by index in `people`. */
  cur?: number;
  /** Count shown on the "to review" pill of the open group. */
  toReview?: number;
};

function Workflow({ flow, reviewer }: { flow: Flow; reviewer?: boolean }) {
  const before = GROUPS.slice(0, flow.group).reduce((sum, group) => sum + group.sam.length + (group.people?.length ?? 0), 0);
  const progress = before + flow.done;
  return (
    <div className={s.wfp}>
      <div className={s.wfctl}>
        <span className={s.btn} data-dark="">{flow.running ? "❚❚ Pause" : progress === 0 ? "▶ Launch Sam" : "▶ Resume"}</span>
        <span className={s.btn}><Refresh /></span><span className={s.btn}>←</span><span className={s.btn}>→</span>
        <span className={s.prog}>{progress}/{TOTAL}</span>
        <span className={s.btn}>⇤</span>
      </div>
      <div className={s.team}>
        <p><span>Preparer</span><i className={s.av}>M</i><b>Mai Tran</b><Down /></p>
        <p><span>Reviewer</span><i className={s.av} data-rv="">JR</i><b>Jonas Reed</b><Down /></p>
      </div>
      <div className={s.role}>
        <span>View as</span>
        <span className={s.rb} data-on={reviewer ? undefined : ""}><i className={s.av}>M</i>Preparer</span>
        <span className={s.rb} data-on={reviewer ? "" : undefined} data-spot="reviewer"><i className={s.av} data-rv="">JR</i>Reviewer</span>
      </div>
      <ol className={s.wflist}>
        {GROUPS.map((group, index) => {
          const open = index === flow.group;
          const finished = index < flow.group;
          const count = group.sam.length + (group.people?.length ?? 0);
          return (
            <li key={group.name} className={s.wfg} data-open={open ? "" : undefined} data-done={finished ? "" : undefined}>
              <p className={s.wfgh}>
                <span className={s.wfgc}><Chev /></span>
                <span className={s.wfgn} data-run={open && flow.running ? "" : undefined}>{group.name}</span>
                {open && flow.toReview ? <span className={s.pill}>{flow.toReview} to review</span> : null}
                <span className={s.wfgp}>{finished ? "✓" : `${open ? flow.done : 0}/${count}`}</span>
              </p>
              {open && (
                <>
                  {(flow.done > 0 || flow.running) && (
                    <div className={s.wfrsn}>
                      {group.sam.slice(0, flow.done + (flow.running ? 1 : 0)).map((step, at) => {
                        const live = flow.running && at === flow.done;
                        return (
                          <p key={step} data-live={live ? "" : undefined}>
                            {live ? <span className={s.dots}><i /><i /><i /></span> : <span className={s.wfrm}>✓</span>}
                            <span>{step}</span>
                          </p>
                        );
                      })}
                    </div>
                  )}
                  {group.people?.map((step, at) => (
                    <p key={step} className={s.wfi} data-state={flow.cur === at ? "cur" : flow.done >= group.sam.length ? "need" : undefined}>
                      <span className={s.wfm} /><span>{step}</span>
                    </p>
                  ))}
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---- the app: rail, workflow, workspace ------------------------------------- */

/** Scales the product, laid out at its own width, to the window. */
function useFit() {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ k: .82, narrow: false });
  useLayoutEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const measure = () => {
      const width = host.clientWidth;
      // Wide windows show more of the product rather than larger type.
      setFit(width < NARROW ? { k: 1, narrow: true } : { k: Math.min(width / DESIGN, MAX_SCALE), narrow: false });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  return { ref, ...fit };
}

type ShellProps = {
  flow: Flow;
  reviewer?: boolean;
  /** A document is open beside the table: the workflow folds into a small bar, as in the product. */
  folded?: boolean;
  children: ReactNode;
};

function Shell({ flow, reviewer, folded, children }: ShellProps) {
  const { ref, k, narrow } = useFit();
  return (
    <div ref={ref} className={s.fit} style={{ "--k": k } as CSSProperties} data-narrow={narrow ? "" : undefined}>
      <div className={s.app} data-folded={folded ? "" : undefined}>
        <div className={s.rail}>
          <i><Panel /></i><i>◆</i><i data-on="">▦</i>
          <span className={s.me}>{reviewer ? "J" : "M"}</span><i><Gear /></i>
        </div>
        <div className={s.wfwrap}><Workflow flow={flow} reviewer={reviewer} /></div>
        <div className={s.main}>
          {folded && (
            <div className={s.minibar}>
              <span className={s.btn} data-dark="">▶ Resume</span><span className={s.btn}><Refresh /></span><span className={s.btn}>←</span><span className={s.btn}>→</span><span className={s.btn}>↗</span>
            </div>
          )}
          <div className={s.wshead}>
            <h4>Acme Traders</h4>
            <span className={s.rwrole}>{reviewer ? <><i className={s.av} data-rv="">JR</i>Reviewing</> : <><Pencil />Editing</>}</span>
            <span className={s.hsbtn}><Clock />History</span>
            <span className={s.perbox}><span>Year end</span><b>28 February 2026</b><Down /></span>
            <span className={s.mailbtn}><Mail /><i>3</i></span>
          </div>
          <div className={s.content}>{children}</div>
          <div className={s.fab}><span>Ask Sam anything…</span><i>↑</i></div>
        </div>
      </div>
    </div>
  );
}

/* ---- the health check table ----------------------------------------------------- */

type LineItem = { name: string; now: string; before: string; change: string; pct: string; mark: Mark; note: string; section: string };
const LINES: readonly LineItem[] = [
  { name: "Property and equipment", now: "412,300.00", before: "458,100.00", change: "−45,800.00", pct: "−10.0%", mark: "a", note: "Matches the asset register · no new or sold assets", section: "Non-current assets" },
  { name: "Inventory", now: "286,450.00", before: "251,080.00", change: "35,370.00", pct: "+14.1%", mark: "a", note: "Agrees to the stock count", section: "Current assets" },
  { name: "Trade receivables", now: "198,720.00", before: "164,300.00", change: "34,420.00", pct: "+20.9%", mark: "r", note: "Unclear · one balance is over 90 days old", section: "Current assets" },
  { name: "Bank", now: "64,218.40", before: "71,905.15", change: "−7,686.75", pct: "−10.7%", mark: "a", note: "Agrees to the bank statement", section: "Current assets" },
  { name: "Trade payables", now: "143,905.10", before: "150,220.75", change: "−6,315.65", pct: "−4.2%", mark: "q", note: "Supplier statement missing · request drafted", section: "Current liabilities" },
  { name: "VAT control", now: "31,440.00", before: "28,915.00", change: "2,525.00", pct: "+8.7%", mark: "a", note: "Agrees to the VAT return", section: "Current liabilities" },
  { name: "Rounding", now: "−2.97", before: "0.00", change: "−2.97", pct: "—", mark: "i", note: "Wrong · should be nil at year end", section: "Clearing accounts" }
];
const TABS = ["Balance sheet", "Profit or loss", "Aged receivables", "Aged payables", "Fixed asset register"];

type Edit = Partial<LineItem> & { editing?: boolean };
type SheetProps = {
  /** Lines checked so far; the next one is being checked while `running`. */
  checked?: number;
  running?: boolean;
  edit?: Readonly<Record<string, Edit>>;
  /** Line that is selected, with `under` unfolding below it. */
  open?: string;
  unfolded?: boolean;
  under?: ReactNode;
  /** Lines the reader should look at; the others step back. */
  focus?: readonly string[];
  /** The grey strip under the tabs: what Sam is doing, or what is left. */
  strip: ReactNode;
  needs?: number;
  view?: "AFS" | "Xero";
  /** Replaces the table body, for the AFS and Xero views. */
  body?: ReactNode;
};

function Sheet({ checked = LINES.length, running, edit = {}, open, unfolded, under, focus, strip, needs, view = "AFS", body }: SheetProps) {
  const scroll = useRef<HTMLDivElement>(null);
  const lines = LINES.map(line => ({ ...line, ...edit[line.name] }));
  const marks = lines.slice(0, checked).map(line => line.mark);
  const count = (mark: Mark) => marks.filter(value => value === mark).length;

  // Like the product, a selected line scrolls to the top of the table. The line Sam is on only scrolls into view.
  const live = running ? LINES[checked]?.name : undefined;
  useEffect(() => {
    const box = scroll.current;
    if (!box) return;
    const head = box.querySelector("thead")?.offsetHeight ?? 0;
    const row = box.querySelector<HTMLElement>(`[data-line="${open ?? live}"]`);
    if (!row) { box.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const above = row.previousElementSibling?.hasAttribute("data-section") ? row.previousElementSibling as HTMLElement : row;
    if (open) { box.scrollTo({ top: Math.max(0, above.offsetTop - head), behavior: "smooth" }); return; }
    // Keep the live line clear of the "Ask Sam" box that floats over the bottom.
    const bottom = row.offsetTop + row.offsetHeight + 90 - box.clientHeight;
    box.scrollTo({ top: Math.max(0, bottom), behavior: "smooth" });
  }, [open, live, unfolded]);

  return (
    <div className={s.panel}>
      <div className={s.toolbar}>
        <h5>Financial health check</h5>
        <span className={s.sync}><i />Last sync just now</span>
        <span className={s.btn}><Refresh />Refresh</span>
        <span className={s.tools}>
          {needs ? <span className={s.btn} data-on="">Needs you · {needs}</span> : null}
          <span className={s.matc}>Materiality <b>12,000.00</b></span>
          <span className={s.bsv}><span data-on={view === "AFS" ? "" : undefined} data-spot="afs">AFS</span><span data-on={view === "Xero" ? "" : undefined} data-spot="xero">Xero</span></span>
        </span>
      </div>
      <div className={s.schk}>
        <span className={s.schv}>›</span><Spark /><b>Sam checks</b>
        <span>{count("a") + count("j")} of {LINES.length} agree</span>
        <span className={s.scb}>{count("i")} differ</span>
        <span className={s.sct}>{LINES.length - checked + count("r") + count("q")} not done</span>
      </div>
      <div className={s.tabs}>{TABS.map((tab, index) => <span key={tab} data-on={index === 0 ? "" : undefined}>{tab}</span>)}</div>
      <div className={s.xfocus}>{strip}</div>
      <div className={s.scroll} ref={scroll}>
        <table className={s.table}>
          <thead><tr><th>Account</th><th>2026</th><th>2025</th><th>Variance</th><th>Variance %</th><th>Check</th><th>Comment</th></tr></thead>
          <tbody>
            {body ?? lines.map((line, index) => {
              const done = index < checked;
              const live = Boolean(running) && index === checked;
              const { editing } = edit[line.name] ?? {};
              const first = index === 0 || LINES[index - 1].section !== line.section;
              return [
                first && <tr key={`${line.section}-h`} className={s.xsec} data-section="" data-dim={focus ? "" : undefined}><td colSpan={7}>{line.section}</td></tr>,
                <tr key={line.name} className={s.xrow} data-line={line.name} data-dim={focus && !focus.includes(line.name) ? "" : undefined} data-live={live ? "" : undefined} data-sel={open === line.name ? "" : undefined} data-spot={line.name}>
                  <td>{line.name}</td>
                  <td><i className={s.xpill} data-mark={done ? line.mark : undefined} data-edit={editing ? "" : undefined} data-spot={`${line.name} sum`}>{line.now}</i></td>
                  <td>{line.before}</td>
                  <td>{line.change}</td>
                  <td>{line.pct}</td>
                  <td><span className={s.pop} data-in={done ? "" : undefined}><Tick mark={line.mark} /></span></td>
                  <td className={s.xcm}>
                    <em className={s.shim} data-in={live ? "" : undefined}>Checking against the evidence…</em>
                    <em data-in={done ? "" : undefined}>{line.note}</em>
                  </td>
                </tr>,
                open === line.name && under ? (
                  <tr key={`${line.name}-under`} className={s.under}><td colSpan={7}><div className={s.fold} data-in={unfolded ? "" : undefined}><div>{under}</div></div></td></tr>
                ) : null
              ];
            })}
          </tbody>
        </table>
      </div>
      <div className={s.foot}>
        {MARKS.map(([mark, name]) => <span key={mark}><Tick mark={mark} small />{name} {count(mark)}</span>)}
      </div>
    </div>
  );
}

/** The strip under the tabs, in the product's words. */
const Strip = ({ who = "Sam", state, step, detail, action }: { who?: string; state: string; step: string; detail?: string; action?: string }) => (
  <>
    <span className={s.xforb}>✦</span><b>{who}</b><span>{state}</span><span className={s.xft}>{step}</span>
    {detail && <span className={s.xfw}>· {detail}</span>}
    {action && <span className={s.xfa}>{action}</span>}
  </>
);

/** The card under a selected line: the sources Sam compared, and why the line has its colour. */
type Source = { name: string; sub: string; value: string; result: string; tone?: "ok" | "bad" | "an" | "warn"; spot?: string; live?: boolean; link?: boolean };
function Detail({ sources, title, children }: { sources: readonly Source[]; title: string; children: ReactNode }) {
  return (
    <div className={s.ic}>
      <div className={s.cmp}>
        <p className={s.ich}>Compare sources</p>
        {sources.map(source => (
          <div key={source.name} className={s.cr} data-live={source.live ? "" : undefined}>
            <span><span data-spot={source.spot} className={source.link ? s.link : undefined}>{source.name}{source.link && <i> ↗</i>}</span><small>{source.sub}</small></span>
            <span className={s.crv}>{source.value}<em data-tone={source.tone ?? "ok"}>{source.result}</em></span>
          </div>
        ))}
      </div>
      <div className={s.why}>
        <p className={s.ich}>{title}</p>
        {children}
      </div>
    </div>
  );
}

type FrameProps = { timeline: Timeline; label: string; caption: string; pointer?: string | null; press?: boolean; children: ReactNode };
const Frame = ({ children, ...rest }: FrameProps) => <Demo app={APP} title="Fidorn · Financial health check" tall {...rest}>{children}</Demo>;

const VERIFY = 1;
const SAM_STEPS = GROUPS[VERIFY].sam;

/* ---- opening: Sam works down the balance sheet -------------------------------- */

const OPENING = [1100, ...LINES.map(() => 1150), 4400];

export function ReviewRun() {
  const timeline = useTimeline(OPENING);
  const { step } = timeline;
  const over = step > LINES.length;
  const checked = over ? LINES.length : Math.max(0, step - 1);
  const running = step > 0 && !over;
  return (
    <Frame timeline={timeline}
      label="The Financial Health Check app. Sam works down the balance sheet line by line, ticks its steps in the workflow and marks each line as agreed, needs review, query drafted or issue."
      caption="Sam checks every line and says what it found. Company and figures are made up.">
      <Shell flow={{ group: VERIFY, done: checked, running, toReview: over ? 2 : undefined }}>
        <Sheet checked={checked} running={running}
          strip={running
            ? <Strip state="is checking" step={SAM_STEPS[checked]} detail={`${LINES[checked].name} · 2026 against the evidence`} />
            : over ? <Strip state="last step" step={SAM_STEPS[SAM_STEPS.length - 1]} detail="7 lines checked · 2 need you" action="Show the lines ↓" />
              : <Strip state="is ready" step="Verify & resolve" detail="Launch Sam to check every line" />} />
      </Shell>
    </Frame>
  );
}

/* ---- context: the evidence comes from everywhere -------------------------------- */

const FILES = [
  ["XLSX", "Balance_Sheet_Feb2026.xlsx", "Xero · pulled 09:41"], ["XLSX", "Profit_and_Loss_FY2026.xlsx", "Xero · pulled 09:41"],
  ["XLSX", "Aged_Receivables_Feb2026.xlsx", "Xero · pulled 09:41"], ["XLSX", "Aged_Payables_Feb2026.xlsx", "Xero · pulled 09:41"],
  ["PDF", "Bank_Statement_Feb2026.pdf", "client email"], ["XLSX", "Stock_Count_28Feb2026.xlsx", "client email"],
  ["XLSX", "Asset_Register_FY2026.xlsx", "shared drive"], ["PDF", "VAT_Return_Jan–Feb2026.pdf", "tax portal"],
  ["PDF", "Payroll_Summary_FY2026.pdf", "payroll"], ["PDF", "Loan_Agreement.pdf", "shared drive"],
  ["PDF", "Supplier_Statements_Feb2026.pdf", "client"], ["PDF", "Share register", "client"]
] as const;
const MISSING = 10;
const READ = FILES.length - 1;
const GATHER = [1300, ...FILES.slice(0, READ).map(() => 560), 3600];

export function Scattered() {
  const timeline = useTimeline(GATHER);
  const { step } = timeline;
  const over = step > READ;
  const verified = Math.min(step, READ) - (step > MISSING ? 1 : 0);
  return (
    <Frame timeline={timeline}
      label="The source documents screen. Files from Xero, client emails, a shared drive, the tax portal and payroll are read one by one. Most are verified and one supplier statement is missing, so Sam drafts a request."
      caption="One year end, evidence from six places. Sam finds it and says what is missing.">
      <Shell flow={{ group: 0, done: step === 0 ? 0 : over ? 4 : step < 5 ? 2 : 3, running: step > 0 && !over }}>
        <div className={s.panel} data-docs="">
          <p className={s.ditog}>Source documents · FY Feb 2026<span className={s.dicount}>{step === 0 ? `${FILES.length} documents · not checked yet` : `${verified} of ${FILES.length} verified`}</span><span className={s.btn}><Upload />Upload</span></p>
          <div className={s.fgrid}>
            {FILES.map(([type, name, from], index) => {
              const state = index < step && index < READ ? (index === MISSING ? "missing" : "ok") : index === step && step > 0 && !over ? "now" : step > 0 && index > step && index < step + 5 && !over ? "wait" : undefined;
              return (
                <div key={name} className={s.ftile} data-state={state}>
                  <FileIcon type={type} />
                  <span className={s.fn}>{name}</span>
                  {state === "ok" ? <span className={s.fchip}><Check />Verified</span>
                    : state === "missing" ? <span className={s.fchip} data-bad="">Missing</span>
                      : <span className={s.frs}>{state === "now" ? <em className={s.shimText}>Reading {index % 2 ? "3 pages" : "the Feb 2026 period"}…</em> : state === "wait" ? "Waiting" : "Not checked yet"}</span>}
                  {state !== "now" && state !== "wait" && <span className={s.fsrc}>{state === "missing" ? "Not received · request drafted" : from}</span>}
                </div>
              );
            })}
          </div>
          <div className={s.gatebar}><span className={s.btn} data-dark={over ? "" : undefined} data-off={over ? undefined : ""}>Continue → Health check</span></div>
        </div>
      </Shell>
    </Frame>
  );
}

/* ---- who does what ----------------------------------------------------------------- */

const SPLIT = [1600, 2400, 2400, 4400];
const YOURS = ["Trade receivables", "Trade payables", "Rounding"];

export function WhoDoesWhat() {
  const timeline = useTimeline(SPLIT);
  const { step } = timeline;
  return (
    <Frame timeline={timeline}
      label="The checked balance sheet. First the four lines Sam settled are in focus. Then the three lines that need judgment are in focus, each with a question for the accountant, and the workflow marks the person steps."
      caption="Four lines had a right answer. Three need a person.">
      <Shell flow={{ group: VERIFY, done: SAM_STEPS.length, toReview: step >= 2 ? 3 : undefined, cur: step >= 2 ? 0 : undefined }}>
        <Sheet needs={step >= 2 ? 3 : undefined}
          focus={step === 1 ? LINES.filter(line => line.mark === "a").map(line => line.name) : step >= 2 ? YOURS : undefined}
          edit={step >= 2 ? {
            "Trade receivables": { note: "Will this customer ever pay?" },
            "Trade payables": { note: "Send the request to the client?" },
            Rounding: { note: "Write it off?" }
          } : {}}
          strip={step === 0 ? <Strip state="last step" step="Check opening balance differences" detail="7 lines checked" />
            : step === 1 ? <Strip state="settled" step="4 lines have a right answer" detail="agreed to the evidence" />
              : <Strip who="You" state="next" step="3 lines need your judgment" detail="Sam has drafted a question for each" action="Back to the lines ↓" />} />
      </Shell>
    </Frame>
  );
}

/* ---- Sam shows its work --------------------------------------------------------------- */

const STATEMENT = [
  ["Opening balance", "70,118.25"], ["Card sales", "130,126.90"], ["Supplier payments", "−96,412.75"],
  ["Salaries", "−38,200.00"], ["Bank charges", "−1,414.00"], ["Interest received", "0.00"]
] as const;
const PROOF = [1400, 1200, 2600, 1300, 4800];

export function ShowsItsWork() {
  const timeline = useTimeline(PROOF);
  const { step } = timeline;
  const doc = step >= 4;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Bank" : step === 3 ? "source" : null} press={step === 1 || step === 3}
      label="The accountant opens the Bank line and sees the sources Sam compared and why they agree. A click on the bank statement opens it beside the table with the closing balance highlighted."
      caption="From a tick, to the reason, to the document.">
      <Shell flow={{ group: VERIFY, done: SAM_STEPS.length, toReview: 2 }} folded={doc}>
        <div className={s.split} data-doc={doc ? "" : undefined}>
          <Sheet open={step >= 1 ? "Bank" : undefined} unfolded={step >= 2}
            strip={<Strip state="last step" step="Verify bank balances against statements" detail="Bank · closing balance against the statement" />}
            under={
              <Detail title="Why it's green" sources={[
                { name: "Xero · Balance sheet", sub: "Pulled today 09:41", value: "64,218.40", result: "anchor", tone: "an", link: true },
                { name: "Bank statement · Feb 2026", sub: "Closing balance · page 4", value: "64,218.40", result: "✓ agrees", spot: "source", live: step >= 3, link: true }
              ]}>
                <div className={s.ck}><span>✓</span>Closing balance matches to the cent</div>
                <div className={s.ck}><span>✓</span>No unmatched lines up to year end</div>
                <div className={s.ck}><span>✓</span>Same account number as in Xero</div>
              </Detail>
            } />
          <aside className={s.doc}>
            <div className={s.dtab}><span className={s.dtype}>PDF</span><b>Bank_Statement_Feb2026.pdf</b><i>✕</i></div>
            <div className={s.dhead}><b>Bank_Statement_Feb2026.pdf</b><span>Client email · page 4 of 4 · opened from Bank</span><em><i />1 highlighted</em></div>
            <div className={s.drows}>
              <p className={s.dcol}><span>Description</span><span>28 Feb 2026</span></p>
              {STATEMENT.map(([name, sum]) => <p key={name}><span>{name}</span><span>{sum}</span></p>)}
              <p data-hit=""><span>Closing balance</span><span>64,218.40</span></p>
            </div>
          </aside>
        </div>
      </Shell>
    </Frame>
  );
}

/* ---- Sam says when it isn't sure ---------------------------------------------------------- */

const UNSURE = [1400, 1200, 3000, 1400, 4200];

export function NotSure() {
  const timeline = useTimeline(UNSURE);
  const { step } = timeline;
  const decided = step >= 4;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Trade receivables" : step === 3 ? "allow" : null} press={step === 1 || step === 3}
      label="The accountant opens Trade receivables, which Sam marked as needs review. Sam lists what it found and suggests an allowance. The accountant chooses it, and the line shows who decided."
      caption="Sam brings the facts. The accountant picks.">
      <Shell flow={{ group: VERIFY, done: SAM_STEPS.length, toReview: decided ? 1 : 2, cur: 0 }}>
        <Sheet open={step >= 1 ? "Trade receivables" : undefined} unfolded={step >= 2}
          edit={decided ? { "Trade receivables": { mark: "j", note: "Allowance · decided by Mai" } } : {}}
          strip={<Strip state="last step" step="Flag unusual customer balances" detail="Aged receivables · balances over 90 days" />}
          under={
            <Detail title="Why it needs a reviewer" sources={[
              { name: "Xero · Aged receivables", sub: "As at 28 Feb 2026", value: "198,720.00", result: "✓ agrees", link: true },
              { name: "Harbour Lane Studio · INV-1182", sub: "Invoice dated 23 Nov 2025", value: "24,600.00", result: "97 days old", tone: "warn", link: true }
            ]}>
              <div className={s.issue}>
                <span className={s.icn} data-mark="r">1</span>
                <div>
                  <b>Harbour Lane Studio may not pay · <span className={s.vdr}>Unclear</span></b>
                  <p>No payment since year end · two reminders sent</p>
                  <span className={s.chips}><span>Invoice ↗</span><span>Reminders ↗</span></span>
                </div>
                <div className={s.act}>
                  <small><Spark size={10} /> Sam suggests an allowance</small>
                  <span className={s.choice} data-picked={decided ? "" : undefined}><span className={s.btn}>They will pay</span><span className={s.btn} data-spot="allow">Make an allowance</span></span>
                </div>
              </div>
            </Detail>
          } />
      </Shell>
    </Frame>
  );
}

/* ---- people stay responsible ----------------------------------------------------------------- */

const ADJUST = [1300, 1200, 1400, 2800, 1200, 2000, 1400, 1400, 3800];

export function Adjust() {
  const timeline = useTimeline(ADJUST);
  const { step, loop } = timeline;
  const proposed = step >= 5;
  const reviewer = step >= 7;
  const approved = step >= 8;
  return (
    <Frame timeline={timeline}
      pointer={step === 1 ? "Rounding sum" : step === 4 ? "propose" : step === 6 ? "reviewer" : step === 7 ? "approve" : null} press={step === 1 || step === 4 || step === 6 || step === 7}
      label="The accountant changes the rounding balance to zero. A journal opens with an account Sam suggests. The accountant types the reason and proposes it. The view switches to the reviewer, who approves it."
      caption="A number changes only with a journal, a reason and a second person.">
      <Shell flow={{ group: VERIFY, done: SAM_STEPS.length, toReview: approved ? 1 : 2, cur: 0 }} reviewer={reviewer}>
        <Sheet open="Rounding" unfolded={step >= 2}
          edit={{
            Rounding: {
              now: step >= 2 ? "0.00" : "−2.97", editing: step >= 1 && !proposed,
              mark: approved ? "a" : proposed ? "j" : "i",
              note: approved ? "AJE-01 · approved by Jonas" : proposed ? "AJE-01 · waiting for the reviewer" : "Wrong · should be nil at year end"
            }
          }}
          strip={<Strip state="last step" step="Investigate suspense and rounding differences" detail="Rounding · should be nil at year end" />}
          under={
            <Detail title="Why it's red" sources={[
              { name: "Xero · Balance sheet", sub: "Pulled today 09:41", value: "−2.97", result: "anchor", tone: "an", link: true },
              { name: "Expected", sub: "Firm policy · rounding cleared at year end", value: "0.00", result: approved || proposed ? "✓ clears it" : "Δ 2.97", tone: approved || proposed ? "ok" : "bad" }
            ]}>
              <div className={s.issue}>
                <span className={s.icn} data-mark={approved ? "a" : proposed ? "j" : "i"}>1</span>
                <div>
                  <b>Rounding left over · 2.97 · <span className={approved ? s.vdok : s.vdw}>{approved ? "Cleared" : "Wrong"}</span></b>
                  {proposed ? (
                    <p className={s.trail}><small>AJE-01 · proposed by Mai</small>Cents left by bank fee rounding</p>
                  ) : (
                    <div className={s.journal}>
                      <span><small>Credit</small>Rounding 2.97</span>
                      <span><small>Debit</small><Spark size={10} /> Bank charges</span>
                      <span className={s.reason}><small>Why</small><Typed key={loop} on={step >= 3} text="Cents left by bank fee rounding" speed={55} /></span>
                    </div>
                  )}
                </div>
                <div className={s.act}>
                  <small>{proposed ? (approved ? "Approved by Jonas" : "Needs a second person") : "Under the 10.00 firm limit"}</small>
                  {proposed
                    ? <span className={s.btn} data-dark={reviewer ? "" : undefined} data-off={reviewer ? undefined : ""} data-spot="approve">{approved ? "✓ Approved" : "Approve"}</span>
                    : <span className={s.btn} data-spot="propose" data-dark={step >= 4 ? "" : undefined}>Propose journal</span>}
                </div>
              </div>
            </Detail>
          } />
      </Shell>
    </Frame>
  );
}

/* ---- beyond Xero --------------------------------------------------------------------------------- */

const GROUPED = [
  { name: "Property and equipment", sum: "412,300.00", before: "458,100.00", from: [["Motor vehicles", "394,000.00", "436,500.00"], ["Computer equipment", "18,300.00", "21,600.00"]] },
  { name: "Trade and other receivables", sum: "201,720.00", before: "166,800.00", from: [["Accounts receivable", "198,720.00", "164,300.00"], ["Staff loans", "3,000.00", "2,500.00"]] },
  { name: "Cash and cash equivalents", sum: "64,218.40", before: "71,905.15", from: [["Current account", "52,018.40", "60,105.15"], ["Savings account", "12,200.00", "11,800.00"]] },
  { name: "Borrowings", sum: "220,000.00", before: "260,000.00", from: [["Vehicle loan", "120,000.00", "150,000.00"], ["Equipment loan", "100,000.00", "110,000.00"]] }
] as const;
const VIEWS = [2900, 1100, 4800];

/** A table row that folds open or shut: every cell grows from nothing, so the columns stay aligned. */
function Morph({ cells, shown, index, group }: { cells: readonly ReactNode[]; shown: boolean; index: number; group?: string }) {
  return (
    <tr className={s.morph} data-group={group} style={{ "--i": index } as CSSProperties}>
      {cells.map((cell, at) => (
        <td key={at} className={at === 6 ? s.xcm : undefined}><div className={s.cell} data-in={shown ? "" : undefined}><div><div>{cell}</div></div></div></td>
      ))}
    </tr>
  );
}

export function TwoViews() {
  const timeline = useTimeline(VIEWS);
  const afs = timeline.step >= 2;
  return (
    <Frame timeline={timeline}
      pointer={timeline.step === 1 ? "afs" : null} press={timeline.step === 1}
      label="Switching from the Xero view to the annual financial statements view folds eight single accounts into four statement lines with the same totals."
      caption="Same numbers, two shapes: the books, and the statements they turn into.">
      <Shell flow={{ group: 2, done: 3 }}>
        <Sheet view={afs ? "AFS" : "Xero"}
          strip={afs ? <Strip state="grouped" step="As in the financial statements" detail="8 accounts in 4 lines · same totals" />
            : <Strip state="shows" step="Every account in Xero's order" detail="8 accounts" />}
          body={GROUPED.flatMap((group, index) => [
            <Morph key={group.name} shown={afs} index={index} group=""
              cells={[<><span className={s.xgch}>›</span>{group.name}</>, group.sum, group.before, "—", "—", <Tick key="t" mark="a" />, "2 accounts"]} />,
            ...group.from.map(([name, sum, before]) => (
              <Morph key={name} shown={!afs} index={index} cells={[name, sum, before, "—", "—", <Tick key="t" mark="a" />, "Agrees to the ledger"]} />
            ))
          ])} />
      </Shell>
    </Frame>
  );
}
