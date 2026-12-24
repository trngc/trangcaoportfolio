"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { createOrb, type Orb } from "./orb";
import { useTimeline, type Timeline } from "./timeline";
import s from "./Zeroleet.module.css";

/* The company, people and answers below are invented for the portfolio. Never replace them with client data. */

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

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

type FrameProps = { timeline: Timeline; label: string; caption: string; pointer?: string | null; press?: boolean; below?: ReactNode; children: ReactNode };
const Frame = ({ children, ...rest }: FrameProps) => <Demo app="Zeroleet" {...rest}>{children}</Demo>;

/* ---- the call screen ------------------------------------------------------------ */

type Topic = readonly [name: string, status: string, tone?: "good" | "warn" | "live"];

type CallProps = {
  speaking?: boolean;
  /** How big the sphere is drawn, by what else is on the screen. */
  sphere?: "large" | "small";
  /** Slides the sphere to the corner of a screen that is mostly content. */
  corner?: boolean;
  who?: "Zeroleet" | "Maya";
  line: ReactNode;
  /** Which part of the call this is. */
  chapter?: string;
  topics: readonly Topic[];
  muted?: boolean;
  /** The first build, before the clean-up. */
  rough?: boolean;
  children?: ReactNode;
};

function Call({ speaking, sphere = "large", corner, who = "Zeroleet", line, chapter, topics, muted, rough, children }: CallProps) {
  return (
    <div className={s.app}>
      <div className={s.call} data-sphere={sphere} data-corner={corner ? "" : undefined} data-rough={rough ? "" : undefined}>
        <p className={s.top}><b>Zeroleet</b> onboarding call with Maya Chen</p>
        <div className={s.ball}><Sphere speaking={speaking} /></div>
        <div className={s.say} data-who={who}><small>{who}{rough && " · Why now"}</small><div>{line}</div></div>
        {children}
        {chapter && <p className={s.chapter}>{chapter}</p>}
        <div className={s.bar}>
          <span><Icon><path d="M9 3.500v11M3.500 9h11" /></Icon></span>
          <span data-spot="mic" data-off={muted ? "" : undefined}>
            <Icon><rect x="6.500" y="2" width="5" height="8.500" rx="2.500" /><path d="M3.800 8.500a5.200 5.200 0 0 0 10.400 0M9 13.700V16" />{muted && <path d="M2.500 2.500l13 13" />}</Icon>
            {!rough && (muted ? "Unmute" : "Mute")}
          </span>
          <span><Icon><path d="M9 3a6 5.500 0 1 1-2.600 10.500L3.500 14.500l.8-2.600A5.500 5.500 0 0 1 9 3z" /></Icon></span>
        </div>
      </div>
      <aside className={s.program}>
        <p><b>Northbeam Inc.</b><span>SOC 2</span></p>
        <ul>{topics.map(([name, status, tone]) => <li key={name} data-tone={tone}>{name}<span>{status}</span></li>)}</ul>
      </aside>
    </div>
  );
}

const CHAPTERS = ["Why now", "Your customers", "Your data", "How you build", "Your team", "Your plan"] as const;
/** The program panel with the first `done` chapters approved and the next one open. */
const program = (done: number, live = true): Topic[] => CHAPTERS.map((name, index) =>
  index < done ? [name, "Approved", "good"] : index === done && live ? [name, "Listening", "live"] : [name, "Not started"]);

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
      label="The Zeroleet app during a call. A glowing sphere of dots asks why the company needs a SOC 2 report, and repeats the answer back in the founder’s own words. A panel on the right lists the chapters of the program."
      caption="The sphere swells when Zeroleet speaks and settles when it listens. Company and people are made up.">
      <Call speaking={who === "Zeroleet"} who={who} topics={program(0)} chapter="Why now · 1 of 6"
        line={<Typed key={`${loop}-${step}`} on text={text} speed={38} />} />
    </Frame>
  );
}

/* ---- setup: a split screen with an animation -------------------------------------------- */

function Install({ step }: { step: number }) {
  const second = step >= 3;
  return (
    <div className={s.setup}>
      <div className={s.steps}>
        <div className={s.dots}><i data-on="" /><i data-on={second ? "" : undefined} /><i /></div>
        <div className={s.names}>
          <p data-in={second ? undefined : ""}><small>Step 1 of 3</small>Install Zeroleet on this Mac</p>
          <p data-in={second ? "" : undefined}><small>Step 2 of 3</small>Allow Accessibility</p>
        </div>
        <p className={s.wait} data-ok={step === 2 || step === 5 ? "" : undefined}>
          {step === 2 ? "✓ Zeroleet is open" : step === 5 ? "✓ Accessibility is on" : second ? "Waiting for the switch" : "Waiting for Zeroleet to open"}
        </p>
      </div>
      <div className={s.stage}>
        <div className={s.pane} data-in={second ? undefined : ""}>
          <div className={s.paneBar}><i /><i /><i /><span>Zeroleet</span></div>
          <h4>Drag Zeroleet to Applications</h4>
          <div className={s.dmg} data-step={step}>
            <span><i className={s.z} data-spot="icon">Z</i>Zeroleet</span><b>→</b><span><i className={s.folder} data-spot="folder" />Applications</span>
          </div>
        </div>
        <div className={s.pane} data-in={second ? "" : undefined}>
          <div className={s.paneBar}><i /><i /><i /><span>Accessibility</span></div>
          <h4>Let the apps below control this Mac</h4>
          <div className={s.apps}>
            <p><i className={s.z}>Z</i>Zeroleet<span className={s.switch} data-spot="switch" data-on={step >= 5 ? "" : undefined} /></p>
            <p><i />Screen recorder<span className={s.switch} /></p>
          </div>
        </div>
      </div>
    </div>
  );
}

const SETUP = [1300, 1500, 1200, 1300, 1300, 2800];

export function Setup() {
  const timeline = useTimeline(SETUP);
  const { step } = timeline;
  return (
    <Frame timeline={timeline}
      pointer={step === 0 ? "icon" : step === 1 || step === 2 ? "folder" : step >= 4 ? "switch" : null} press={step === 4}
      label="The setup screen, split in two. On the left the current step, on the right an animation of it: first the app icon is dragged into the Applications folder, then the Accessibility switch is turned on. The page moves on by itself."
      caption="No voice here. The page moves on when the step is done.">
      <Install step={step} />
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
const WALK = [1700, 1700, ...FLOW.slice(2).map(() => 1700)];

export function TalkOrShow() {
  const timeline = useTimeline(WALK);
  const { step } = timeline;
  const talking = step >= 2;
  const stage = FLOW[step];
  return (
    <Frame timeline={timeline}
      label="The whole onboarding in the app. During Install and Allow access the screen shows an animation and the voice is silent. From the third stage the sphere appears and Zeroleet asks one question per stage."
      caption="Eight stages. The voice joins at the third."
      below={
        <div className={s.flow}>
          <div><b>{talking ? "Talk" : "Show"}</b><span className={s.wave} data-on={talking ? "" : undefined}>{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span></div>
          <ol>{FLOW.map((item, index) => <li key={item.name} data-show={index < 2 ? "" : undefined} data-on={index <= step ? "" : undefined}><i />{item.name}</li>)}</ol>
        </div>
      }>
      <div className={s.swap} data-in={talking ? undefined : ""}><Install step={step === 0 ? 1 : 5} /></div>
      <div className={s.swap} data-in={talking ? "" : undefined}>
        <Call speaking={talking} topics={program(Math.max(0, step - 2))} line={"ask" in stage ? stage.ask : ""} chapter={talking ? `${stage.name} · ${step - 1} of 6` : undefined} />
      </div>
    </Frame>
  );
}

/* ---- one answer, four fields -------------------------------------------------------------------- */

const FIELDS = [
  ["How many customers do you have?", "About 40"],
  ["Who is the biggest?", "A bank, a third of revenue"],
  ["How are you funded?", "Seed"],
  ["How long is the runway?", "18 months"]
] as const;
const TALK = [2800, 5800, 750, 750, 750, 3800];

export function Interview() {
  const timeline = useTimeline(TALK);
  const { step, loop } = timeline;
  const got = Math.max(0, step - 1);
  return (
    <Frame timeline={timeline}
      label="Zeroleet asks one open question about customers. The founder’s single answer fills four fields on the screen, so four follow-up questions are skipped."
      caption="One open question, four answers, no follow-ups.">
      <Call sphere="small" speaking={step === 0} who={step === 0 ? "Zeroleet" : "Maya"} topics={program(1)} chapter="Your customers · 2 of 6"
        line={step === 0
          ? <Typed key={`q${loop}`} on text="Tell me a bit about your customers." />
          : <Typed key={`a${loop}`} on text="About forty customers. The bank is the biggest, maybe a third of revenue. We’re seed-funded, with about eighteen months of runway." speed={36} />}>
        <ul className={s.fields}>
          {FIELDS.map(([ask, answer], index) => <li key={ask} data-in={index < got ? "" : undefined}><span>{ask}</span><b>{answer}</b></li>)}
        </ul>
      </Call>
    </Frame>
  );
}

/* ---- the person has the last word ----------------------------------------------------------------- */

const READBACK = [3200, 1900, 1600, 1300, 3600];

export function LastWord() {
  const timeline = useTimeline(READBACK);
  const { step, loop } = timeline;
  const said = [
    ["Zeroleet", "So: a bank deal, security and uptime in scope, ready by March. Approve?"],
    ["Maya", "Actually, make it April."],
    ["Zeroleet", "April it is. Approve?"],
    ["Maya", "Approve."],
    ["Zeroleet", "Thanks. On to your customers."]
  ] as const;
  const [who, text] = said[step];
  const approved = step >= 4;
  return (
    <Frame timeline={timeline}
      label="Zeroleet reads back what it heard and shows it on a card. The founder corrects the date by voice, the card updates, and the chapter closes when the founder says Approve."
      caption="Nothing is final until the person says so.">
      <Call sphere="small" speaking={who === "Zeroleet"} who={who} topics={program(approved ? 1 : 0)} chapter="Why now · 1 of 6"
        line={<Typed key={`${loop}-${step}`} on text={text} />}>
        <div className={s.heard} data-done={approved ? "" : undefined}>
          <h4>Why now</h4>
          <p><span>Reason</span><b>A bank deal</b></p>
          <p><span>In scope</span><b>Security, uptime</b></p>
          <p data-changed={step >= 2 ? "" : undefined}><span>Ready by</span><b>{step >= 2 ? "April" : "March"}</b></p>
          <span className={s.approve}>{approved ? "✓ Approved" : "Say “Approve”"}</span>
        </div>
      </Call>
    </Frame>
  );
}

/* ---- making a voice visible --------------------------------------------------------------------------- */

const VISIBLE = [2600, 1100, 2200, 1100, 1300, 3400];

export function Visible() {
  const timeline = useTimeline(VISIBLE);
  const { step } = timeline;
  const muted = step === 2 || step === 3;
  const plan = step >= 5;
  return (
    <Frame timeline={timeline}
      pointer={step >= 1 && step <= 4 ? "mic" : null} press={step === 1 || step === 3}
      label="The microphone is muted and turns red with a crossed-out icon and the word Unmute. After it is switched back on, the sphere glides from the middle of the question screen to the corner of the plan screen instead of jumping."
      caption="The mic says when it is off. The sphere travels with you between screens.">
      <Call corner={plan} speaking={step === 0 || step === 4} topics={program(plan ? 5 : 2)} muted={muted}
        line={plan ? "Here’s your plan." : muted ? "Your microphone is off." : "What do customers put into your product?"} chapter={plan ? undefined : "Your data · 3 of 6"}>
        <div className={s.plan} data-in={plan ? "" : undefined}>
          {[["Report", "SOC 2 Type 2"], ["Period", "3 months"], ["Ready by", "April"], ["Policies", "Standard settings"]].map(([name, value]) => <p key={name}><span>{name}</span><b>{value}</b></p>)}
        </div>
      </Call>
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
      label="The same call screen in the first build and after the clean-up. The first build has a larger, uneven type size, a longer speaker label, a mic button without a state and three extra steps. The cleaned-up screen has one type size, a short label, a labelled mic and only the steps that are needed."
      caption="One type size, a mic that shows its state, and three steps fewer."
      below={<div className={s.tabs} data-second={clean ? "" : undefined}><span>First build</span><span>After my clean-up</span></div>}>
      <Call rough={!clean} speaking line="So what’s brought SOC 2 up for you now?" chapter={clean ? "Why now · 1 of 6" : undefined}
        topics={clean ? program(0) : [["Link your phone", "Extra step", "warn"], ["iPhone Mirroring", "Extra step", "warn"], ["Connect accounts", "Extra step", "warn"], ...program(0)]} />
    </Frame>
  );
}
