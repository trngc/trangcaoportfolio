import { $, still, clamp, ease } from './util';
import * as gallery from './gallery';

/**
 * Going into the page of a work without leaving the gallery.
 *
 * The page loads in a frame, out of sight, while the visitor is still looking at the work. When they open it, the camera
 * turns to face the work, the room of the page appears over the moving picture, and its screen grows out of the one on the wall
 * (`lead` in components/story/Room.tsx draws that part). Nothing is loaded or swapped on the way, in or out, so nothing can
 * stutter. The address in the browser follows along, and an address opened directly is simply the page.
 */
const HOME = location.pathname,
  FLIGHT = 1050, // ms, the camera
  state = { page: null, item: null, mesh: null, phase: 'out' }; // out, in (on the way), there
let entry = 0, // length of the history when the page was opened
  hooks = {};
/** For walk.js: what to do on arriving back. */
export const setup = h => (hooks = h);
export const inside = () => state.phase !== 'out';
/** The page covers everything, so the gallery can rest. */
export const covered = () => state.phase === 'there';

/* Loading ahead */
export function prepare(item) {
  if (state.page?.item === item || inside()) return;
  drop();
  const view = document.createElement('iframe');
  view.className = 'visit';
  view.title = item.title;
  view.src = item.href;
  view.inert = true;
  state.page = { item, view, room: null };
  document.body.append(view);
}
function drop() {
  state.page?.view.remove();
  state.page = null;
}
/* What the page inside talks to (components/story/Embedded.tsx and Room.tsx). */
window.__gallery = {
  home: HOME,
  /** A page is already open, so another one loading in the frame just shows itself. */
  get open() {
    return covered();
  },
  /** The room of the page is drawn and can be led. */
  ready(win, room) {
    if (state.page?.view.contentWindow === win) state.page.room = room;
  },
  /** The page inside moved on, to the next room for example. */
  at(path, title) {
    if (!covered()) return;
    document.title = title;
    if (location.pathname !== path) put('replaceState', path);
  },
  leave
};
/** Past Next's own version of these, which would answer to the new address. */
const put = (how, path) => {
  try {
    History.prototype[how].call(history, { ...history.state, visit: true }, '', path);
  } catch {}
};

/* In */
let last = 0,
  waited = 0,
  shown = 0,
  grown = 0,
  said = 0;
const title = document.title;
export function visit(item, mesh) {
  prepare(item);
  Object.assign(state, { item, mesh, phase: 'in' });
  waited = shown = grown = said = 0;
  last = performance.now();
  document.documentElement.classList.add('visiting');
  state.page.view.classList.add('near'); // on the screen from here on, still see-through
  put('pushState', item.href);
  entry = history.length;
  gallery.face(mesh, FLIGHT);
}
/** Runs after every frame of the gallery. Each part has its own clock, and they overlap: one movement, not a row of them. */
export function frame() {
  if (state.phase !== 'in') return;
  const time = performance.now(),
    dt = Math.min(40, time - last),
    { view, room } = state.page,
    way = gallery.progress();
  last = time;
  if (!room) {
    if ((waited += dt) > 6000) location.reload(); // the address is already the page's
    return;
  }
  if (still) shown = grown = said = 1;
  if (way > 0.8) shown = clamp(shown + dt / 300); // the camera is all but square by now, so the two pictures lie on each other
  if (shown > 0.45) grown = clamp(grown + dt / 620);
  if (grown > 0.55) said = clamp(said + dt / 380);
  room.lead(gallery.frameOf(state.mesh), ease(shown), ease(grown), ease(said));
  if (said < 1 || way < 1) return;
  room.arrive();
  state.phase = 'there';
  view.inert = false;
  view.contentWindow.focus();
  document.title = view.contentDocument.title || title;
  document.querySelectorAll('.top, main').forEach(el => (el.inert = true));
}

/* Out: through the browser's Back button, “All work”, or a link in the menu of the page. */
function leave(hash) {
  if (!covered()) return;
  // The page goes first and the history after it, or the frame would flash the page before this one on its way out.
  const deep = history.length - entry + 1;
  comeBack(() => {
    const home = () => location.pathname !== HOME && put('replaceState', HOME);
    returning = true;
    addEventListener(
      'popstate',
      () => {
        home();
        setTimeout(() => (returning = false));
      },
      { once: true }
    );
    history.go(-deep);
    setTimeout(() => {
      home();
      returning = false;
      if (hash && hash !== '#work') hooks.go?.(hash);
    }, 300);
  });
}
/** The history is being put back after leaving a page, which walk.js should not answer to. */
export let returning = false;
export function comeBack(after) {
  if (!inside()) return;
  const { view } = state.page;
  state.phase = 'out';
  state.page = null;
  document.title = title;
  document.querySelectorAll('.top, main').forEach(el => (el.inert = false));
  view.inert = true;
  document.documentElement.classList.add('leaving');
  hooks.back?.();
  // The camera steps back while the page melts away over it. One frame first, so the gallery is drawn before it shows.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const fade = view.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still ? 1 : 380, easing: 'ease-in-out', fill: 'forwards' });
      fade.onfinish = () => {
        view.remove();
        document.documentElement.classList.remove('visiting', 'leaving');
        after?.();
      };
    })
  );
}
