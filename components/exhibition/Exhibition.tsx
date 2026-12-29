"use client";

import { memo, useEffect } from "react";
import { articles, more, works } from "@/content/exhibition";
import { NAV } from "@/lib/site";

type Entry = { title: string; href?: string };

const PAGES = ([...works, ...more, ...articles] as Entry[]).filter(entry => entry.href);

/**
 * The markup the engine works on. After the first render the engine owns this DOM
 * (texts, classes, lists), so the component has no state and never renders again.
 */
function Exhibition() {
  useEffect(() => {
    // Runs once per page load: a module is only evaluated the first time.
    import("./engine/walk").catch(error => {
      console.error(error);
      location.replace("/classic");
    });
  }, []);

  return (
    <>
      {/* Plain links on purpose: they work before the engine takes over the menu. */}
      <header className="top">
        <a href="#" id="home" aria-label="Back to the entrance">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/exhibition/img/logo.png" alt="Trang Cao" width="44" />
        </a>
        <nav id="nav" aria-label="Primary">
          {NAV.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
      </header>
      <main>
        <h1 className="sr">Trang Cao, product designer for AI startups and next-gen brands</h1>
        <canvas id="gallery" aria-hidden="true" />
        <div className="hint" id="hint">
          <p id="intro">Open to full-time product design roles and select projects. Canada</p>
          Scroll, or press Next to walk in
        </div>
        <div className="caption off" id="caption" aria-live="polite">
          <h2 /><p /><button id="open">View</button><div id="picks" />
        </div>
        <button id="leave">← All rooms</button>
        <div className="steps">
          <button id="prev" aria-label="Go back one stop" hidden>←</button>
          <button className="next" id="next"><span>Next</span><b /></button>
        </div>
        <p id="around" aria-hidden="true">← Swipe sideways to look around →</p>
        <aside className="detail" id="detail" aria-label="About this work" inert>
          <button id="close" aria-label="Close">Close</button>
          <div><small /><h2 /><p /><a href="#">Open</a><div id="links" /><em>Coming soon</em></div>
        </aside>
        <ul className="sr" id="list">
          {PAGES.map(page => <li key={page.title}><a href={page.href}>{page.title}</a></li>)}
        </ul>
        <div className="walk" />
        <canvas id="frame" aria-hidden="true" hidden />
        <canvas id="veil" aria-hidden="true" />
        <div id="wait" role="status">
          <div><p><i /></p><span>Loading<b>....</b></span></div>
        </div>
      </main>
      <div className="cur" id="cur" aria-hidden="true"><span>View</span></div>
      <noscript>
        <style>{"#wait { display: none !important }"}</style>
        <p className="noscript"><a href="/classic">Open the simple version of this portfolio</a></p>
      </noscript>
    </>
  );
}

export default memo(Exhibition);
