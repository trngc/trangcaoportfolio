"use client";

import { useSyncExternalStore } from "react";

export type ClockProps = {
  /** IANA zone the time is shown in, so it matches the place beside it. */
  timeZone: string;
};

// One tick per minute, on the minute. The snapshot is the minute number, so it only
// changes when the display would.
const MINUTE = 60_000;
function subscribe(notify: () => void) {
  let id: ReturnType<typeof setTimeout>;
  const next = () => { notify(); id = setTimeout(next, MINUTE - (Date.now() % MINUTE)); };
  id = setTimeout(next, MINUTE - (Date.now() % MINUTE));
  return () => clearTimeout(id);
}
const minuteNow = () => Math.floor(Date.now() / MINUTE);
// The server can't know the reader's moment, and a prerendered time would be stale
// anyway: render the placeholder there and fill in on the client.
const noTime = () => null;

/** Live time for the top bar. The only part of the bar that needs the client. */
export default function Clock({ timeZone }: ClockProps) {
  const minute = useSyncExternalStore(subscribe, minuteNow, noTime);
  const text = minute == null
    ? "--:-- --"
    : new Date(minute * MINUTE).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone });
  return <b>{text}</b>;
}
