// Small helpers shared by the exhibition.
export const $ = (q, el = document) => el.querySelector(q),
  $$ = (q, el = document) => [...el.querySelectorAll(q)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t,
  ease = t => t * t * (3 - 2 * t);
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
export const mouse = { x: innerWidth / 2, y: innerHeight / 2, seen: false };
addEventListener('pointermove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.seen = e.pointerType === 'mouse';
});
/** The gallery is always white, whatever the device prefers. Return true here for the night version. */
export const isDark = () => false;
/** The frame of the walk (24 frames in img/walk.webp) where she stands still. */
export const STAND = 20;

/** Where the pictures and data of the exhibition live, under public/. */
export const FILES = '/exhibition/';
