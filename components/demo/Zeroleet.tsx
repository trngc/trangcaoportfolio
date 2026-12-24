"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Demo, { Typed } from "./Demo";
import { createOrb, type Orb } from "./orb";
import { useTimeline } from "./timeline";
import s from "./Zeroleet.module.css";

/* The company, people and answers below are invented for the portfolio. */

function Sphere({ speaking = false, className }: { speaking?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const orb = useRef<Orb | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    orb.current = createOrb(canvas.current);
    return () => { orb.current?.destroy(); orb.current = null; };
  }, []);
  useEffect(() => { orb.current?.speak(speaking); }, [speaking]);

  return <canvas ref={canvas} className={className ? `${s.orb} ${className}` : s.orb} />;
}

const Mic = ({ off }: { off?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <rect x="6.500" y="2" width="5" height="8.500" rx="2.500" /><path d="M3.800 8.500a5.200 5.200 0 0 0 10.400 0M9 13.700V16" />
    {off && <path d="M2.500 2.500l13 13" />}
  </svg>
);

function Wave({ on, bars = 5 }: { on?: boolean; bars?: number }) {
  return <span className={s.wave} data-on={on ? "" : undefined}>{Array.from({ length: bars }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span>;
}

/** One line of the call: who speaks, then the words. */
function Line({ who, show, children }: { who: "Zeroleet" | "Founder"; show: boolean; children: ReactNode }) {
  return <div className={s.say} data-in={show ? "" : undefined} data-who={who}><small>{who}</small><p>{children}</p></div>;
}

/* ---- opening ------------------------------------------------------------------ */

const LINES = [
  { who: "Zeroleet", text: "So what’s brought SOC 2 up for you now?" },
  { who: "Founder", text: "We’re closing a bank. They want the report by March." },
  { who: "Zeroleet", text: "A bank deal, by March. Got it." }
] as const;
const CALL = [900, 3000, 3600, 3200];

export function Call() {
  const timeline = useTimeline(CALL);
  const { step, loop } = timeline;
  return (
    <Demo timeline={timeline} tone="dark" className={s.call}
      label="Zeroleet, shown as a glowing sphere of dots, asks a founder why they need a SOC 2 report and repeats the answer back in the founder’s own words."
      caption="The sphere swells when Zeroleet speaks and settles when it listens.">
      <Sphere className={s.big} speaking={step === 1 || step === 3} />
      <div className={s.lines}>
        {LINES.map((line, index) => (
          <Line key={line.text} who={line.who} show={step === index + 1}>
            <Typed key={loop} on={step === index + 1} text={line.text} speed={38} />
          </Line>
        ))}
      </div>
    </Demo>
  );
}

/* ---- talk or show --------------------------------------------------------------- */

const FLOW = [
  { name: "Install", kind: "show" }, { name: "Allow access", kind: "show" },
  { name: "Why now", kind: "talk" }, { name: "Customers", kind: "talk" }, { name: "Data", kind: "talk" },
  { name: "How you build", kind: "talk" }, { name: "Team", kind: "talk" }, { name: "The plan", kind: "talk" }
] as const;
const WALK = [...FLOW.map(() => 1000), 2600];

export function TalkOrShow() {
  const timeline = useTimeline(WALK);
  const step = Math.min(timeline.step, FLOW.length - 1);
  const talking = FLOW[step].kind === "talk";
  return (
    <Demo timeline={timeline} tone="dark" className={s.flow}
      label="The onboarding flow has eight stages. The voice is silent for Install and Allow access, then speaks for the six interview stages."
      caption="Eight stages. The voice joins at the third.">
      <div className={s.mode}>
        <span data-on={talking ? undefined : ""}>Show</span>
        <span data-on={talking ? "" : undefined}>Talk</span>
      </div>
      <Wave on={talking} bars={36} />
      <ol className={s.stages}>
        {FLOW.map((stage, index) => (
          <li key={stage.name} data-kind={stage.kind} data-state={index < step ? "past" : index === step ? "now" : undefined}><i />{stage.name}</li>
        ))}
      </ol>
    </Demo>
  );
}

/* ---- setup without a voice ---------------------------------------------------------- */

const SETUP = [1300, 1500, 1200, 1300, 1300, 2600];

export function Setup() {
  const timeline = useTimeline(SETUP);
  const { step } = timeline;
  const second = step >= 3;
  return (
    <Demo timeline={timeline} tone="aurora" className={s.setup}
      pointer={step === 0 ? "icon" : step === 1 || step === 2 ? "folder" : step >= 4 ? "switch" : null} press={step === 4}
      label="Two setup steps shown as animations. First the app icon is dragged into the Applications folder. Then the Accessibility switch is turned on. The page moves on by itself."
      caption="No voice here. The page moves on when the step is done.">
      <div className={s.steps}>
        <p className={s.stepName} data-in={second ? undefined : ""}><small>Step 1</small>Install Zeroleet</p>
        <p className={s.stepName} data-in={second ? "" : undefined}><small>Step 2</small>Allow Accessibility</p>
        <p className={s.wait} data-ok={step === 2 || step === 5 ? "" : undefined}>
          {step === 2 ? "Zeroleet is open" : step === 5 ? "Accessibility is on" : second ? "Waiting for the switch" : "Waiting for Zeroleet to open"}
        </p>
      </div>
      <div className={s.mac}>
        <div className={s.pane} data-in={second ? undefined : ""}>
          <div className={s.bar}><i /><i /><i /><span>Zeroleet</span></div>
          <div className={s.dmg} data-step={step}>
            <span className={s.app}><i data-spot="icon">Z</i>Zeroleet</span>
            <span className={s.arrow}>→</span>
            <span className={s.app}><i className={s.folder} data-spot="folder" />Applications</span>
          </div>
        </div>
        <div className={s.pane} data-in={second ? "" : undefined}>
          <div className={s.bar}><i /><i /><i /><span>Accessibility</span></div>
          <div className={s.settings}>
            <p>Allow the apps below to control your computer.</p>
            <div><i className={s.z}>Z</i>Zeroleet<span className={s.toggle} data-spot="switch" data-on={step >= 5 ? "" : undefined} /></div>
          </div>
        </div>
      </div>
    </Demo>
  );
}

/* ---- one answer, four fields ------------------------------------------------------------ */

const FIELDS = [
  ["How many customers do you have?", "About 40"],
  ["Who is the biggest?", "A bank, about a third of revenue"],
  ["How are you funded?", "Seed"],
  ["How long is the runway?", "18 months"]
] as const;
const ANSWER = "About forty customers. The bank is the biggest, maybe a third of revenue. We’re seed-funded, with about eighteen months of runway.";
const TALK = [700, 2600, 5600, 700, 700, 700, 3600];

export function Interview() {
  const timeline = useTimeline(TALK);
  const { step, loop } = timeline;
  return (
    <Demo timeline={timeline} tone="dark" className={s.interview}
      label="Zeroleet asks one open question about customers. The founder’s single answer fills four fields, so four follow-up questions are skipped."
      caption="One open question, four answers, no follow-ups.">
      <div className={s.side}>
        <Sphere className={s.small} speaking={step === 1} />
        <Line who="Zeroleet" show={step >= 1}><Typed key={`q${loop}`} on={step >= 1} text="Tell me a bit about your customers." /></Line>
        <Line who="Founder" show={step >= 2}><Typed key={`a${loop}`} on={step >= 2} text={ANSWER} speed={36} /></Line>
      </div>
      <ul className={s.fields}>
        {FIELDS.map(([ask, got], index) => (
          <li key={ask} data-in={step >= index + 3 ? "" : undefined}><span>{ask}</span><b>{got}</b></li>
        ))}
      </ul>
    </Demo>
  );
}

/* ---- the person has the last word ----------------------------------------------------------- */

const READBACK = [1000, 2800, 1700, 1500, 1500, 3400];

export function LastWord() {
  const timeline = useTimeline(READBACK);
  const { step, loop } = timeline;
  const fixed = step >= 3;
  return (
    <Demo timeline={timeline} tone="dark" className={s.last}
      label="Zeroleet reads back what it heard. The founder corrects the date by voice, the card updates, and the chapter closes when the founder says Approve."
      caption="Nothing is saved as final until the person says so.">
      <div className={s.side}>
        <Line who="Zeroleet" show={step >= 1}><Typed key={`r${loop}`} on={step >= 1} text="So: a bank deal, security and uptime in scope, ready by March. Approve?" /></Line>
        <Line who="Founder" show={step >= 2}><Typed key={`f${loop}`} on={step >= 2} text="Actually, make it April." speed={45} /></Line>
        <Line who="Founder" show={step >= 4}><Typed key={`o${loop}`} on={step >= 4} text="Approve." speed={60} /></Line>
      </div>
      <div className={s.heard} data-done={step >= 5 ? "" : undefined}>
        <h4>Why now</h4>
        <p><span>Reason</span><b>A bank deal</b></p>
        <p><span>In scope</span><b>Security, uptime</b></p>
        <p data-changed={fixed ? "" : undefined}><span>Ready by</span><b>{fixed ? "April" : "March"}</b></p>
        <div className={s.stamp}>{step >= 5 ? "Approved" : "Waiting for you"}</div>
      </div>
    </Demo>
  );
}

/* ---- making a voice visible -------------------------------------------------------------------- */

const SCREENS = [1500, 1500, 1500, 1500];

export function Visible() {
  const timeline = useTimeline(SCREENS);
  const { step } = timeline;
  const muted = step >= 2;
  const place = step % 2;
  return (
    <Demo timeline={timeline} tone="dark" className={s.visible}
      label="Left: the sphere glides from one screen’s layout to the next instead of jumping. Right: the microphone button before, looking the same on or off, and after, with a crossed-out red icon and the word Unmute."
      caption="The sphere travels between screens. The mic says when it is off.">
      <div className={s.travel}>
        <div className={s.traveller} data-place={place}><Sphere speaking={place === 0} /></div>
        <p data-in={place === 0 ? "" : undefined}>What do customers put into your product?</p>
        <p data-in={place === 1 ? "" : undefined}>Here’s your plan.</p>
      </div>
      <div className={s.mics}>
        <div><small>Before</small><span className={s.mic}><Mic />Mic</span></div>
        <div><small>After</small><span className={s.mic} data-off={muted ? "" : undefined}><Mic off={muted} />{muted ? "Unmute" : "Mute"}</span></div>
        <p>{muted ? "Microphone is off" : "Microphone is on"}</p>
      </div>
    </Demo>
  );
}

/* ---- from prototype to product -------------------------------------------------------------------- */

const STAGES = [
  { who: "Me", name: "Design", items: ["User flow", "Working HTML prototype", "Conversation script"] },
  { who: "Engineers", name: "Build", items: ["Voice engine", "Backend steps the prototype didn’t have"] },
  { who: "Me", name: "Clean-up", items: ["One type scale on every screen", "Steps the Mac app already does, removed", "A mic button that shows its state"] }
] as const;
const RELAY = [800, 1700, 1700, 1700, 3000];

export function Relay() {
  const timeline = useTimeline(RELAY);
  return (
    <Demo timeline={timeline} tone="dark" className={s.relay}
      label="Three stages in a row: I design the flow, prototype and script; engineers build it; I clean up the interface around what the build added."
      caption="Design didn’t end at handoff.">
      {STAGES.map((stage, index) => (
        <div key={stage.name} data-in={timeline.step > index ? "" : undefined} data-now={timeline.step === index + 1 ? "" : undefined}>
          <small>{stage.who}</small>
          <h4>{stage.name}</h4>
          <ul>{stage.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
    </Demo>
  );
}
