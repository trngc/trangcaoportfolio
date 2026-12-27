"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { createOrb, type Orb } from "./orb";
import { useTimeline, type Timeline } from "./timeline";
import s from "./Zeroleet.module.css";

/* The company, people and answers below are invented for the portfolio. Never replace them with client data. */

/* The call is laid out at the product's own size and scaled down to fit the window, so type and
   spacing keep the product's proportions. Phones get a narrower layout at full size instead. */
const DESIGN = 1180;
const NARROW = 700;
const MAX_SCALE = .86;

function useFit() {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ k: .82, narrow: false });
  useLayoutEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const measure = () => {
      const width = host.clientWidth;
      setFit(width < NARROW ? { k: 1, narrow: true } : { k: Math.min(width / DESIGN, MAX_SCALE), narrow: false });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  return { ref, ...fit };
}

function Sphere({ speaking = false }: { speaking?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const orb = useRef<Orb | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    orb.current = createOrb(canvas.current);
    return () => { orb.current?.destroy(); orb.current = null; };
  }, []);
  useEffect(() => { orb.current?.speak(speaking); }, [speaking]);

  return <canvas ref={canvas} className={s.orb} />;
}

/* ---- icons, as drawn in the product ---------------------------------------------- */

const Svg = ({ children, w = 2 }: { children: ReactNode; w?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const Plus = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>;
const Mic = () => <Svg><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></Svg>;
const MicOff = () => <Svg><path d="M9 9v2a3 3 0 0 0 5.1 2.1M15 9.3V6a3 3 0 0 0-5.7-1.3M5 11a7 7 0 0 0 11.9 5M19 11a7 7 0 0 1-.4 2.3M12 18v3M3 3l18 18" /></Svg>;
const Chat = () => <Svg w={1.9}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></Svg>;
const Close = () => <Svg w={2.2}><path d="M6 6l12 12M18 6 6 18" /></Svg>;
const Cc = () => <Svg w={1.8}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6" /></Svg>;
const Speaker = () => <Svg w={1.8}><path d="M11 5 6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></Svg>;
const Check = () => <Svg w={2.4}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>;
const Spin = () => <Svg><path d="M21 12a9 9 0 1 1-6.2-8.6" /></Svg>;
const Chev = () => <Svg><path d="M9 6l6 6-6 6" /></Svg>;
const Menu = () => <Svg w={1.8}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>;
const Share = () => <Svg w={1.8}><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" /></Svg>;
const Expand = () => <Svg w={1.8}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></Svg>;

/** The word to say, in the sphere's colours. It glows once when it is heard. */
const Say = ({ word, heard }: { word: string; heard?: boolean }) => <span className={s.kw} data-heard={heard ? "" : undefined}>{word}</span>;

/* ---- the security program, on the right ----------------------------------------- */

type Tone = "good" | "warn" | "live";
type Row = readonly [text: string, status: string, tone?: Tone];
type Section = { group?: string; name: string; sum?: string; tone?: Tone; rows?: readonly Row[] };

function Program({ sections, rough }: { sections: readonly Section[]; rough?: boolean }) {
  return (
    <div className={s.rpin}>
      <div className={s.rphd}><i><Menu /></i><b>Northbeam Inc.</b>{!rough && <><span><Share />Share</span><i><Expand /></i></>}</div>
      <div className={s.rplist}>
        {sections.map(section => (
          <div key={section.name}>
            {section.group && <p className={s.rpg}>{section.group}</p>}
            <div className={s.rps} data-open={section.rows ? "" : undefined} data-tone={section.tone} data-empty={section.sum ? undefined : ""}>
              <p className={s.rph}><i><Chev /></i><span>{section.name}</span><em>{section.sum}</em></p>
              {section.rows && (
                <ul>{section.rows.map(([text, status, tone]) => <li key={text} data-tone={tone}><span>{text}</span><em>{status}</em></li>)}</ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- the call --------------------------------------------------------------------- */

type CallProps = {
  speaking?: boolean;
  who?: "Zeroleet" | "Maya";
  line: ReactNode;
  /** A card under the words: the step to do, or what Zeroleet heard. The sphere makes room for it. */
  card?: ReactNode;
  /** The reasoning pill: what Zeroleet is working on while it talks. */
  reason?: readonly [title: string, log: string, count: string];
  /** The line above the buttons. Green when an answer is noted. */
  status?: string;
  noted?: boolean;
  muted?: boolean;
  /** The program panel on the right, or nothing while it is closed. */
  program?: readonly Section[] | null;
  /** The first build, before the clean-up. */
  rough?: boolean;
};

function Call({ speaking, who = "Zeroleet", line, card, reason, status, noted, muted, program, rough }: CallProps) {
  const { ref, k, narrow } = useFit();
  return (
    <div ref={ref} className={s.fit} style={{ "--k": k } as CSSProperties} data-narrow={narrow ? "" : undefined}>
      <div className={s.app} data-rough={rough ? "" : undefined}>
        <div className={s.vm} data-card={card ? "" : undefined} data-noted={noted ? "" : undefined}>
          <div className={s.top}>
            <p><b>Zeroleet</b> · onboarding call with Maya Chen</p>
            {!rough && <span className={s.music}><span className={s.eq} data-on={speaking ? "" : undefined}><i /><i /><i /><i /></span>Clair de lune · Debussy</span>}
            <i className={s.cc}><Speaker /></i><i className={s.cc} data-on=""><Cc /></i>
          </div>
          <div className={s.mid}>
            <div className={s.ball} data-listen={speaking ? undefined : ""}><Sphere speaking={speaking} /></div>
            <div className={s.sub}>
              <p className={s.who}>{who}{rough && " · Why now"}</p>
              <div className={s.txt}>{line}</div>
            </div>
          </div>
          {card && <div className={s.cards}>{card}</div>}
          <div className={s.bot}>
            {reason && (
              <p className={s.reason}><i><Spin /></i><b>{reason[0]}</b><span>{reason[1]}</span><em>{reason[2]}</em></p>
            )}
            <p className={s.stat}>{muted ? "Your microphone is off" : status}</p>
            <div className={s.btns}>
              <i><Plus /></i>
              <i data-spot="mic" data-off={muted && !rough ? "" : undefined}>{muted && !rough ? <MicOff /> : <Mic />}</i>
              <i><Chat /></i>
              <i><Close /></i>
            </div>
          </div>
        </div>
        <aside className={s.rp} data-shut={program ? undefined : ""}>{program && <Program sections={program} rough={rough} />}</aside>
      </div>
    </div>
  );
}

type FrameProps = { timeline: Timeline; label: string; caption: string; pointer?: string | null; press?: boolean; below?: ReactNode; children: ReactNode };
const Frame = ({ children, ...rest }: FrameProps) => <Demo app="Zeroleet" {...rest}>{children}</Demo>;

/* ---- the program panel, chapter by chapter ----------------------------------------- */

const CHAPTERS = ["Why now", "Your customers", "Your data", "How you build", "Your team", "Your plan"] as const;
const GROUPS: Record<string, string> = { "Why now": "Company", "Your data": "Product", "Your team": "Organization" };
/** Chapters before `done` are approved, the one at `done` is being worked on. */
const chapters = (done: number, rows?: Record<string, readonly Row[]>): Section[] => CHAPTERS.map((name, index) => ({
  group: GROUPS[name],
  name,
  sum: index < done ? "approved" : index === done ? "working on it" : undefined,
  tone: index < done ? "good" : index === done ? "live" : undefined,
  rows: rows?.[name]
}));

/* ---- opening ------------------------------------------------------------------------ */

const LINES = [
  { who: "Zeroleet", text: "So what’s brought SOC 2 up for you now?" },
  { who: "Maya", text: "We’re closing a bank. They want the report by March." },
  { who: "Zeroleet", text: "A bank deal, by March. Got it." }
] as const;
const OPENING = [3000, 3600, 3400];

export function Opening() {
  const timeline = useTimeline(OPENING);
  const { step, loop } = timeline;
  const { who, text } = LINES[step];
  return (
    <Frame timeline={timeline}
      label="The Zeroleet app during a call. A glowing sphere of dots asks why the company needs a SOC 2 report, the founder answers, and Zeroleet repeats the answer back. Under the words, a small pill shows what Zeroleet is working on."
      caption="The sphere swells when Zeroleet speaks and settles when it listens. Company and people are made up.">
      <Call speaking={who === "Zeroleet"} who={who}
        line={<Typed key={`${loop}-${step}`} on text={text} speed={38} />}
        reason={["Give Zeroleet the context", "Asking why the program is needed now", "3/39"]}
        status={step === 1 ? "Listening" : step === 2 ? "Noted · Why now: a bank deal, by March" : ""} noted={step === 2} />
    </Frame>
  );
}

/* ---- setup: one line, then the step runs by itself ------------------------------------------ */

const INSTALL = ["Downloading Zeroleet for macOS", "Touch ID to allow the install", "Accessibility allowed", "Installed on Maya’s MacBook Pro"] as const;
const ACCESS = ["Full Disk Access", "Accessibility", "Screen Recording", "Notifications"] as const;

function Steps({ done, items = INSTALL }: { done: number; items?: readonly string[] }) {
  return (
    <div className={s.list}>
      {items.map((text, index) => (
        <p key={text} data-state={index < done ? "ok" : index === done ? "cur" : undefined}><i>{index < done ? <Check /> : index === done ? <Spin /> : null}</i>{text}</p>
      ))}
    </div>
  );
}

const QR = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21, y = Math.floor(i / 21);
  const finder = (a: number, b: number) => x >= a && x < a + 7 && y >= b && y < b + 7;
  if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
    const fx = x >= 14 ? x - 14 : x, fy = y >= 14 ? y - 14 : y;
    return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5);
  }
  return ((x * 7 + y * 13 + x * y) % 5) < 2;
});

function Phone({ linked }: { linked: boolean }) {
  return (
    <>
      <div className={s.qr} data-ok={linked ? "" : undefined} data-spot="qr">
        <svg viewBox="0 0 21 21" shapeRendering="crispEdges">{QR.map((on, i) => on && <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" />)}</svg>
        {linked && <span><Check /></span>}
      </div>
      <p className={s.small} data-ok={linked ? "" : undefined}>{linked ? <><Check />Linked · Maya’s iPhone</> : "Scan with your phone’s camera."}</p>
    </>
  );
}

function SetupCard({ step }: { step: number }) {
  if (step === 0) return <div className={s.hero}><span className={s.cta} data-spot="install">Install Zeroleet</span><p className={s.small}>Have your Mac admin password or Touch ID ready.</p></div>;
  if (step <= 4) return <div className={s.hero}><Steps done={step - 1} /></div>;
  return <div className={s.hero}><Phone linked={step >= 6} /></div>;
}

const SETUP = [2600, 900, 900, 900, 1500, 2300, 2800];

export function Setup() {
  const timeline = useTimeline(SETUP);
  const { step, loop } = timeline;
  const phone = step >= 5;
  return (
    <Frame timeline={timeline}
      pointer={step === 0 ? "install" : null} press={step === 0}
      label="Setup inside the call. Zeroleet says one short line, then the step shows itself: an Install button, a checklist that ticks off as the app installs, then a QR code that turns into a tick when the phone is linked. The call moves on by itself."
      caption="One short line, then the step runs by itself and the call moves on.">
      <Call speaking={step === 0 || step === 5} card={<SetupCard step={step} />}
        line={<Typed key={`${loop}-${phone}`} on text={phone ? "Now let’s link your phone for permissions." : "We’re going to install Zeroleet on this Mac."} speed={30} />}
        reason={phone ? ["Link your phone", "Waiting for the camera scan", "2/39"] : ["Install Zeroleet on this Mac", step === 0 ? "Waiting for the install" : "Installing · Touch ID", "1/39"]}
        status={step === 4 ? "Installed" : step === 6 ? "Phone linked" : ""} noted={step === 4 || step === 6} />
    </Frame>
  );
}

/* ---- talk or show --------------------------------------------------------------------------- */

const FLOW = [
  { name: "Install" }, { name: "Allow access" },
  { name: "Why now", ask: "So what’s brought SOC 2 up for you now?" },
  { name: "Customers", ask: "Tell me a bit about your customers." },
  { name: "Data", ask: "What do customers put into your product?" },
  { name: "How you build", ask: "Walk me through what happens when you ship a change." },
  { name: "Team", ask: "How do you see the team changing over the next year?" },
  { name: "The plan", ask: "Here’s your plan. Anything worrying you before we lock it in?" }
] as const;
const WALK = FLOW.map(() => 1700);

export function TalkOrShow() {
  const timeline = useTimeline(WALK);
  const { step } = timeline;
  const talking = step >= 2;
  const stage = FLOW[step];
  return (
    <Frame timeline={timeline}
      label="The whole onboarding in the app. During Install and Allow access the call shows a checklist and the sphere stays quiet. From the third stage the sphere speaks, Zeroleet asks one question per stage, and the program panel on the right fills in."
      caption="Eight stages. The voice joins at the third."
      below={
        <div className={s.flow}>
          <div><b>{talking ? "Talk" : "Show"}</b><span className={s.wave} data-on={talking ? "" : undefined}>{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span></div>
          <ol>{FLOW.map((item, index) => <li key={item.name} data-show={index < 2 ? "" : undefined} data-on={index <= step ? "" : undefined}><i />{item.name}</li>)}</ol>
        </div>
      }>
      <Call speaking={talking}
        line={"ask" in stage ? stage.ask : step === 0 ? "Installing Zeroleet on this Mac." : "Allowing access on this Mac."}
        card={talking ? undefined : <div className={s.hero}><Steps done={step === 0 ? 1 : 2} items={step === 0 ? INSTALL : ACCESS} /></div>}
        reason={[talking ? stage.name : step === 0 ? "Install Zeroleet on this Mac" : "Allow access", talking ? "One open question" : "No voice · moves on when done", `${step + 1}/8`]}
        status={talking ? "" : "Showing, not talking"}
        program={talking ? chapters(step - 2) : null} />
    </Frame>
  );
}

/* ---- one answer, four fields -------------------------------------------------------------------- */

const FIELDS = [
  ["Customers", "About 40"],
  ["Biggest customer", "A bank, a third of revenue"],
  ["Funding", "Seed"],
  ["Runway", "18 months"]
] as const;
const TALK = [2800, 5800, 800, 800, 800, 3800];

export function Interview() {
  const timeline = useTimeline(TALK);
  const { step, loop } = timeline;
  const got = Math.max(0, step - 1);
  const noted = got > 0 ? FIELDS[Math.min(got, FIELDS.length) - 1] : null;
  return (
    <Frame timeline={timeline}
      label="Zeroleet asks one open question about customers. The founder answers in one breath, and four answers are noted one after another in the program panel on the right, so four follow-up questions are skipped."
      caption="One open question, four answers, no follow-ups.">
      <Call speaking={step === 0} who={step === 0 ? "Zeroleet" : "Maya"}
        line={step === 0
          ? <Typed key={`q${loop}`} on text="Tell me a bit about your customers." />
          : <Typed key={`a${loop}`} on text="About forty customers. The bank is the biggest, maybe a third of revenue. We’re seed-funded, with about eighteen months of runway." speed={36} />}
        reason={["Learn the company", got ? `${got} of 4 answers from one question` : "Asking one open question", "2/6"]}
        status={noted ? `Noted · ${noted[0]}: ${noted[1]}` : step === 1 ? "Listening" : ""} noted={!!noted}
        program={chapters(1, { "Your customers": FIELDS.map(([name, value], index) => index < got ? [name, value, "good"] as const : [name, "to ask"] as const) })} />
    </Frame>
  );
}

/* ---- the person has the last word ----------------------------------------------------------------- */

const READBACK = [3400, 1900, 2000, 1300, 3600];

export function LastWord() {
  const timeline = useTimeline(READBACK);
  const { step, loop } = timeline;
  const said = [
    ["Zeroleet", "So: a bank deal, security and uptime in scope, ready by March. Say "],
    ["Maya", "Actually, make it April."],
    ["Zeroleet", "April it is. Say "],
    ["Maya", "Approve."],
    ["Zeroleet", "Thanks. On to your customers."]
  ] as const;
  const [who, text] = said[step];
  const asks = step === 0 || step === 2;
  const approved = step >= 4;
  return (
    <Frame timeline={timeline}
      label="Zeroleet reads back what it heard and shows it on a card, with the word approve in colour. The founder corrects the date by voice, the card updates, and the chapter closes when the founder says Approve."
      caption="Nothing is final until the person says so.">
      <Call speaking={who === "Zeroleet"} who={who}
        line={<><Typed key={`${loop}-${step}`} on text={text} speed={30} />{asks && <span key={`k${loop}-${step}`} className={s.late} style={{ "--d": `${text.length * 30 + 150}ms` } as CSSProperties}><Say word="approve" heard={false} />.</span>}</>}
        card={
          <div className={s.hero}>
            <div className={s.card}>
              <p className={s.ch}>{approved ? <span className={s.ok}><Check />Approved by Maya Chen</span> : "What I heard · Why now"}</p>
              <p className={s.kv}><span>Reason</span><b>A bank deal</b></p>
              <p className={s.kv}><span>In scope</span><b>Security, uptime</b></p>
              <p className={s.kv} data-changed={step === 2 ? "" : undefined}><span>Ready by</span><b>{step >= 2 ? "April" : "March"}</b></p>
            </div>
          </div>
        }
        reason={["Read back · Why now", approved ? "Approved" : "Waiting for your approval", "1/6"]}
        status={step === 1 || step === 3 ? "Listening" : approved ? "Noted · Why now: approved" : "Your turn · say approve, or what to change"} noted={approved}
        program={chapters(approved ? 1 : 0)} />
    </Frame>
  );
}

/* ---- making a voice visible --------------------------------------------------------------------------- */

const PLAN: readonly Row[] = [["Report", "SOC 2 Type 2", "good"], ["Period", "3 months", "good"], ["Ready by", "April", "good"], ["Policies", "standard settings", "good"]];
const VISIBLE = [2600, 1100, 2200, 1100, 1300, 3400];

export function Visible() {
  const timeline = useTimeline(VISIBLE);
  const { step } = timeline;
  const muted = step === 2 || step === 3;
  const plan = step >= 5;
  return (
    <Frame timeline={timeline}
      pointer={step >= 1 && step <= 3 ? "mic" : null} press={step === 1 || step === 3}
      label="The microphone is muted: the button turns red with a crossed-out icon, and the line above it says the microphone is off. After it is switched back on, the plan opens on the right and the sphere glides over with the call instead of jumping."
      caption="The mic says when it is off. The sphere travels with you between screens.">
      <Call speaking={step === 0 || step === 4} muted={muted}
        line={plan ? "Here’s your plan." : "What do customers put into your product?"}
        reason={plan ? ["Build the plan", "SOC 2 Type 2 · ready by April", "6/6"] : ["Your data", "Asking what customers upload", "3/6"]}
        status={plan ? "" : step >= 4 ? "Listening" : ""}
        program={plan ? [...chapters(5).slice(0, 5), { name: "Your plan", sum: "ready to approve", tone: "good", rows: PLAN }] : null} />
    </Frame>
  );
}

/* ---- from prototype to product -------------------------------------------------------------------------- */

const RELAY = [3400, 4200];

export function Relay() {
  const timeline = useTimeline(RELAY);
  const clean = timeline.step === 1;
  return (
    <Frame timeline={timeline}
      label="The same call screen in the first build and after the clean-up. The first build has a larger type size, a longer speaker label, a mic button without a state and three extra steps in the panel. The cleaned-up screen has one type size, a short label, a labelled mic and only the steps that are needed."
      caption="One type size, a mic that shows its state, and three steps fewer."
      below={<div className={s.tabs} data-second={clean ? "" : undefined}><span>First build</span><span>After my clean-up</span></div>}>
      <Call rough={!clean} speaking line="So what’s brought SOC 2 up for you now?"
        reason={clean ? ["Give Zeroleet the context", "Asking why the program is needed now", "3/39"] : undefined}
        program={clean ? chapters(0) : [
          { group: "Setup", name: "Link your phone", sum: "extra step", tone: "warn" },
          { name: "iPhone Mirroring", sum: "extra step", tone: "warn" },
          { name: "Connect accounts", sum: "extra step", tone: "warn" },
          ...chapters(0)
        ]} />
    </Frame>
  );
}
