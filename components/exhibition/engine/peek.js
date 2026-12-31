import { clamp } from './util';
import * as gallery from './gallery';

/** The name of the project under the pointer, on a small paper card, with the word that opens it. On a phone the first tap brings it up. */
const el = document.createElement('div'),
  card = document.createElement('div'),
  title = document.createElement('b'),
  kind = document.createElement('small'),
  button = document.createElement('button');
el.className = 'peek';
button.type = 'button';
button.innerHTML =
  '<span>Open</span><svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M1.5 8.500 8.500 1.500M2.800 1.500h5.700v5.700"/></svg>';
card.append(title, kind, button);
el.append(card);
document.body.append(el);
const GAP = 8;
let thing = null,
  left = 0; // when the pointer left the thing
export const showing = () => thing?.it || null;
export const onOpen = f => (button.onclick = () => thing && f(thing.it));
export function show(o) {
  if (o === thing) return;
  thing = o;
  gallery.point(o);
  el.classList.toggle('on', !!o);
  el.inert = !o;
  if (!o) return;
  title.textContent = o.it.title;
  kind.textContent = o.it.kind;
  button.setAttribute('aria-label', 'Open ' + o.it.title);
}
/** Once a frame. `over` is the thing under the mouse, or undefined where there is no mouse. */
export function frame(over, t) {
  if (over !== undefined && !el.matches(':hover')) {
    if (over) {
      left = t;
      show(over);
    } else if (t - left > 220) show(null); // time enough to reach the button
  } else left = t;
  if (!thing) return;
  const b = gallery.boxOf(thing),
    w = el.offsetWidth / 2 + 12,
    h = el.offsetHeight,
    above = b.bottom + GAP + h > innerHeight - 12;
  el.dataset.side = above ? 'top' : '';
  el.style.transform = `translate(${clamp(b.x, w, innerWidth - w)}px,${Math.max(above ? b.top - GAP - h : b.bottom + GAP, 64)}px) translateX(-50%)`;
}
