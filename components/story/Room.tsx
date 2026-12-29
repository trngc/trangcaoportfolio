"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./Room.module.css";

export type RoomProps = {
  /** The letters on the wall. */
  name: ReactNode;
  /** Picture of the window, for the reflection on the floor. */
  image: string;
  /** Colour of the desktop, the same one the work has in the gallery. */
  paint: string;
  /** What hangs in the frame. Its first child is the screen. */
  children: ReactNode;
  /** The card at the bottom of the room. */
  label: ReactNode;
  /** Walk away from the work instead of up to it. */
  leaving?: boolean;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
/** The same sums as `draw` below, for the start of the walk only. */
const FIRST_VIEW = `(function(){var el=document.currentScript.parentElement,q=function(k){return el.querySelector('[data-part="'+k+'"]')},mac=q("mac"),view=q("view"),d=mac.querySelector("[data-desktop]"),W=view.offsetWidth,H=view.offsetHeight,p=W<810,w=mac.offsetWidth,h=d.offsetHeight,s=Math.min((p?.84:.54)*W/w,(p?.47:.48)*H/h),f=H*(p?.2:.255),c=el.style;if(scrollY>4)return;mac.style.transform="translate3d(0,"+(f-mac.offsetTop)+"px,0) scale("+s+")";c.setProperty("--w",w*s+"px");c.setProperty("--h",h*s+"px");c.setProperty("--screen",h+"px");c.setProperty("--from",f+"px");c.setProperty("--y","0px");el.dataset.ready="";document.body.dataset.room=""})()`;
const FRAMES = 24; // the walking figure: 8 by 3

/**
 * One room of the gallery with a single work in it. Scrolling walks up to the
 * work until its screen is part of the page, or, when leaving, back from it.
 * The screen is laid out at its size in the page; the room is laid out at the
 * size of the viewport. Both grow around the top centre of the frame.
 */
export default function Room({ name, image, paint, children, label, leaving }: RoomProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const part = (key: string) => el.querySelector<HTMLElement>(`[data-part="${key}"]`)!;
    const [stage, view, mac, person] = ["stage", "view", "mac", "person"].map(part);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const screen = mac.querySelector<HTMLElement>("[data-screen]") ?? (mac.firstElementChild!.firstElementChild as HTMLElement);
      const W = view.offsetWidth, H = view.offsetHeight, w = mac.offsetWidth, h = screen.offsetHeight, phone = W < 810;
      const small = Math.min(((phone ? .84 : .54) * W) / w, ((phone ? .47 : .48) * H) / h);
      const from = H * (phone ? .2 : .255), to = mac.offsetTop;

      let p = clamp(-box.top / Math.max(1, el.offsetHeight - stage.offsetHeight));
      if (still.matches) p = Math.round(p);
      if (leaving) p = 1 - p;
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
      if (!leaving) document.body.toggleAttribute("data-room", p < .6 && box.bottom > 80);
      el.dataset.ready = "";
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };

    draw();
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
  }, [leaving]);

  return (
    <section ref={root} suppressHydrationWarning className={s.room} data-leaving={leaving ? "" : undefined} style={{ "--paint": paint } as React.CSSProperties}>
      <div className={s.stage} data-part="stage" suppressHydrationWarning>
        <div className={s.view} data-part="view">
          <div className={s.walls} aria-hidden="true">
            <i className={s.left} /><i className={s.right} /><i className={s.back} /><i className={s.floor} />
            <div className={s.mirror}><img src={image} alt="" /></div>
          </div>
          <div className={s.letters}>{name}</div>
        </div>
        <div className={s.mac} data-part="mac">
          {children}
          <span className={s.bezel} aria-hidden="true" />
        </div>
        <div className={s.front}>
          <span className={s.person} data-part="person" aria-hidden="true" />
          <div className={s.label}>{label}</div>
        </div>
      </div>
      {/* The first view is set before the first paint, so arriving from the gallery has something to land on. */}
      {!leaving && <script dangerouslySetInnerHTML={{ __html: FIRST_VIEW }} />}
    </section>
  );
}
