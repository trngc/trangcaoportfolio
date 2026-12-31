"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { around } from "@/lib/gallery";
import { roomIsUp } from "./Doorway";
import Screen from "./Screen";
import type { Work } from "./works";
import s from "./Room.module.css";

export type RoomProps = {
  /** The letters on the wall. */
  name: ReactNode;
  /** For the reflection on the floor and the colour of the desktop, the same one it has in the gallery. */
  work: Work;
  /** What hangs in the frame. Its first child is the screen. */
  children: ReactNode;
  /** The card at the bottom of the room. */
  label: ReactNode;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
/** The same sums as `draw` below, for the start of the walk only. */
const FIRST_VIEW = `(function(){var el=document.currentScript.parentElement,q=function(k){return el.querySelector('[data-part="'+k+'"]')},mac=q("mac"),view=q("view"),d=mac.querySelector("[data-desktop],[data-screen]"),W=view.offsetWidth,H=view.offsetHeight,p=W<810,w=mac.offsetWidth,h=d.offsetHeight,s=Math.min((p?.84:.54)*W/w,(p?.47:.48)*H/h),f=H*(p?.2:.255),c=el.style;if(scrollY>4)return;try{if(parent!==window&&parent.__gallery&&!parent.__gallery.open){document.documentElement.dataset.entering="";c.setProperty("--shown","0");document.documentElement.style.setProperty("--said","0")}}catch(e){}mac.style.transform="translate3d(0,"+(f-mac.offsetTop)+"px,0) scale("+s+")";c.setProperty("--w",w*s+"px");c.setProperty("--h",h*s+"px");c.setProperty("--screen",h+"px");c.setProperty("--from",f+"px");c.setProperty("--y","0px");el.dataset.ready="";document.body.dataset.room=""})()`;
const FRAMES = 24; // the walking figure: 8 by 3

/**
 * One room of the gallery with a single work in it. Scrolling walks up to the
 * work until its screen is part of the page.
 * The screen is laid out at its size in the page; the room is laid out at the
 * size of the viewport. Both grow around the top centre of the frame.
 */
export default function Room({ name, work, children, label }: RoomProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const part = (key: string) => el.querySelector<HTMLElement>(`[data-part="${key}"]`)!;
    const [stage, view, mac, person] = ["stage", "view", "mac", "person"].map(part);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let led = false; // on the way in, the gallery moves the screen

    const draw = () => {
      frame = 0;
      if (led) return;
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const screen = mac.querySelector<HTMLElement>("[data-desktop], [data-screen]")!;
      const W = view.offsetWidth, H = view.offsetHeight, w = mac.offsetWidth, h = screen.offsetHeight, phone = W < 810;
      const small = Math.min(((phone ? .84 : .54) * W) / w, ((phone ? .47 : .48) * H) / h);
      const from = H * (phone ? .2 : .255), to = mac.offsetTop;

      let p = clamp(-box.top / Math.max(1, el.offsetHeight - stage.offsetHeight));
      if (still.matches) p = Math.round(p);
      const e = smooth(clamp(p / .92));
      // Growing by a constant ratio reads as walking at a steady pace.
      const size = small * Math.pow(1 / small, e), grown = size / small, y = from + (to - from) * e;

      mac.style.transform = p === 1 ? "none" : `translate3d(0, ${y - to}px, 0) scale(${size})`;
      const css = el.style;
      css.setProperty("--w", `${w * small}px`);
      css.setProperty("--h", `${h * small}px`);
      css.setProperty("--screen", `${h}px`);
      css.setProperty("--from", `${from}px`);
      css.setProperty("--y", `${y - from}px`);
      css.setProperty("--k", String(grown));
      css.setProperty("--near", String(1 + e * 2.6));
      css.setProperty("--room", String(1 - smooth(clamp((p - .5) / .4))));
      css.setProperty("--frame", String(1 - smooth(clamp((p - .74) / .24))));
      css.setProperty("--label", String(1 - clamp((p - .06) / .2)));
      const step = (20 + Math.floor(p * 60)) % FRAMES; // 20: standing still
      person.style.backgroundPosition = `${((step % 8) / 7) * 100}% ${(Math.floor(step / 8) / 2) * 100}%`;
      document.body.toggleAttribute("data-room", p < .6 && box.bottom > 80);
      el.dataset.ready = "";
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };

    draw();
    roomIsUp();

    const page = document.documentElement;
    const gallery = around();
    if (gallery && !gallery.open) {
      page.dataset.entering = ""; // as FIRST_VIEW does, where it ran
      el.style.setProperty("--shown", "0");
      page.style.setProperty("--said", "0");
      const screen = mac.querySelector<HTMLElement>("[data-desktop], [data-screen]")!;
      const bezel = mac.querySelector<HTMLElement>("[data-part='bezel']")!;
      gallery.ready(window, {
        lead(on, shown, grown, said) {
          led = true;
          const W = view.offsetWidth, H = view.offsetHeight, w = mac.offsetWidth, h = screen.offsetHeight, phone = W < 810;
          const small = Math.min(((phone ? .84 : .54) * W) / w, ((phone ? .47 : .48) * H) / h);
          // The frame on the wall is measured with its black edge, the screen here without.
          const edge = on.h * .021;
          const to = { x: (W - w * small) / 2, y: H * (phone ? .2 : .255), w: w * small, h: h * small };
          const mix = (a: number, b: number) => a + (b - a) * grown;
          const x = mix(on.x + edge, to.x), y = mix(on.y + edge, to.y), wide = mix(on.w - edge * 2, to.w), high = mix(on.h - edge * 2, to.h);
          // The screen covers the frame like a picture that is cropped to it, and is uncropped as it grows.
          const size = Math.max(wide / w, high / h), cutX = (w - wide / size) / 2, cutY = (h - high / size) / 2;
          mac.style.transform = `translate3d(${x + wide / 2 - W / 2}px, ${y - cutY * size - mac.offsetTop}px, 0) scale(${size})`;
          screen.style.clipPath = `inset(${cutY}px ${cutX}px round ${16 / Math.min(1, size * 1.7)}px)`;
          bezel.style.inset = `${cutY}px ${cutX}px auto`;
          bezel.style.height = `${h - cutY * 2}px`;
          bezel.style.setProperty("--bezel", `${mix(edge / size, phone ? 5 : 9)}px`); // as thick as on the wall, then thinner
          el.style.setProperty("--shown", String(shown));
          page.style.setProperty("--said", String(said));
        },
        arrive() {
          led = false;
          screen.style.clipPath = bezel.style.inset = bezel.style.height = "";
          bezel.style.removeProperty("--bezel");
          el.style.removeProperty("--shown");
          page.style.removeProperty("--said");
          page.removeAttribute("data-entering");
          draw();
        }
      });
    }

    const resize = new ResizeObserver(queue);
    resize.observe(mac);
    resize.observe(view);
    addEventListener("scroll", queue, { passive: true });
    return () => {
      resize.disconnect();
      removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
      document.body.removeAttribute("data-room");
    };
  }, []);

  return (
    <section ref={root} suppressHydrationWarning className={s.room} style={{ "--paint": work.paint } as React.CSSProperties}>
      <div className={s.stage} data-part="stage" suppressHydrationWarning>
        <div className={s.view} data-part="view">
          <div className={s.walls} aria-hidden="true">
            <i className={s.left} /><i className={s.right} /><i className={s.back} /><i className={s.floor} />
            <div className={s.mirror}><Screen work={work} /></div>
          </div>
          <div className={s.letters}>{name}</div>
        </div>
        <div className={s.mac} data-part="mac">
          {children}
          <span className={s.bezel} data-part="bezel" aria-hidden="true" />
        </div>
        <div className={s.front}>
          <span className={s.person} data-part="person" aria-hidden="true" />
          <div className={s.label}>{label}</div>
        </div>
      </div>
      {/* The first view is set before the first paint, so arriving from the gallery has something to land on. */}
      <script dangerouslySetInnerHTML={{ __html: FIRST_VIEW }} />
    </section>
  );
}
