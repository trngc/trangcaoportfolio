import { clamp } from './util';
import * as gallery from './gallery';

/** The name of the project under the pointer, with a button that opens it. On a phone the first tap brings it up. */
const el = document.createElement('div'),
  title = document.createElement('b'),
  kind = document.createElement('small'),
  button = document.createElement('button');
el.className = 'peek';
button.type = 'button';
button.textContent = 'Open';
el.append(title, kind, button);
document.body.append(el);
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
    y = b.bottom - 6 + h > innerHeight - 12 ? b.top + 6 - h : b.bottom - 6;
  el.style.transform = `translate(${clamp(b.x, w, innerWidth - w)}px,${Math.max(y, 64)}px) translateX(-50%)`;
}
