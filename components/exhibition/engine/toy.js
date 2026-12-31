/* A thing from the table that can really be played with: its own small page, hung over the table in a see-through frame. */
let box,
  frame,
  back = null;
export const on = () => !!box?.open;
function build() {
  box = document.createElement('dialog');
  box.className = 'toy';
  const b = document.createElement('button');
  b.type = 'button';
  b.innerHTML = '← Back<span> to the table</span>';
  b.onclick = close;
  frame = document.createElement('iframe');
  box.append(b, frame);
  box.addEventListener('cancel', e => {
    e.preventDefault();
    close();
  });
  document.body.append(box);
}
export function show(item) {
  if (on()) return;
  if (!box) build();
  back = document.activeElement;
  frame.title = item.title;
  frame.className = '';
  frame.onload = () => {
    const w = frame.contentWindow;
    if (!on() || w.location.href === 'about:blank') return;
    frame.className = 'ready';
    w.focus();
    w.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !w.document.querySelector('dialog[open]')) close();
    });
  };
  frame.src = item.embed;
  box.showModal();
  document.body.classList.add('toying');
  history.pushState({ toy: true }, ''); // so Back puts the thing down instead of leaving the site
}
/** Asks the browser to go back; `down` follows from there. */
const close = () => on() && history.back();
export function down() {
  box.close();
  document.body.classList.remove('toying');
  frame.remove(); // frees its drawing surface, and the next visit starts fresh
  frame = document.createElement('iframe');
  box.append(frame);
  back?.focus?.({ preventScroll: true });
}
