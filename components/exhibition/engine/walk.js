import { banners, mail, links, rooms, folders, works, more, articles, story, jobs, schools } from '@/content/exhibition';
import { $, $$, still, mouse, mix } from './util';
import * as gallery from './gallery';
import * as visit from './visit';
import * as toy from './toy.js';
import * as peek from './peek.js';
/** [name, where it leads]: a place on the main walk, a side room, or an address. */
const MENU = [
  ['Work', 'main'],
  ['Playground', 'playground'],
  ['Writing', 'writing'],
  ['About', 'about'],
  ['Instagram', 'https://www.instagram.com/serenainux/']
];
let stops = [],
  reading = null,
  back = null;
const go = (y, fast) => scrollTo({ top: y, behavior: still || fast ? 'auto' : 'smooth' }),
  here = () => stops.findLastIndex(s => s.y <= scrollY + 4 + innerHeight * 0.2); // close to a stop counts as standing there, so Next never names the room you are in

/* Moving: scroll, the menu, Next, or the arrow keys */
async function layout() {
  stops = await gallery.layout();
  $('#nav').innerHTML = MENU.map(([name, to]) =>
    to.startsWith('http')
      ? `<a href="${to}" target="_blank" rel="noreferrer">${name}</a>`
      : `<a href="#${to === 'main' ? '' : to}" data-to="${to}">${name}</a>`
  ).join('');
}
$('#nav').onclick = e => {
  const a = e.target.closest('a'),
    to = a?.dataset.to;
  if (!to) return;
  e.preventDefault();
  close();
  if (to !== 'main') enter(to);
  else enter('main', { at: 'Work' });
};

/* The side rooms. The room you leave melts into the one you enter, so nobody has to walk past the other rooms. */
let now = 'main',
  busy = false;
const wait = ms => new Promise(f => setTimeout(f, ms)),
  veil = $('#veil'),
  placeOf = item =>
    folders.includes(item)
      ? 'playground'
      : articles.includes(item)
        ? 'writing'
        : [...story, ...jobs, ...schools].includes(item)
          ? 'about'
          : 'main';
/** `through` is the door that was clicked; `at` is the stop to arrive at on the main walk. */
async function enter(room, { through, at, quiet } = {}) {
  if (busy) return;
  const spot = () => {
    const s = at && stops.find(s => s.name === at || s.title === at);
    return s ? s.y : 0;
  };
  if (room === now) return go(spot());
  busy = true;
  document.body.classList.add('moving');
  if (through && !still) {
    gallery.toDoor(through);
    await wait(640);
  }
  await gallery.snapshot(veil);
  veil.className = room === 'main' ? 'on' : 'on in';
  now = room;
  document.body.dataset.room = room;
  gallery.enter(room);
  stops = gallery.stops();
  scrollTo({ top: spot(), behavior: 'instant' });
  if (!quiet)
    try {
      history.pushState({ room }, '', room === 'main' ? '/' : '#' + room);
    } catch {}
  await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)));
  veil.classList.add('go');
  await wait(still ? 60 : 260);
  document.body.classList.remove('moving');
  await wait(still ? 0 : 340);
  veil.className = '';
  busy = false;
}
/** At the start of a room, going back means going out. */
const atStart = () => now !== 'main' && here() <= 0 && scrollY - stops[0].y < 12;
function backOut() {
  leave();
  swiping = true;
}
const leave = () => {
  close();
  enter('main', { at: 'Rooms' });
};
$('#leave').onclick = leave;
/** What an address like /#writing asks for: a side room, or a stop on the main walk. */
const HOME = location.pathname;
const asked = (hash = location.hash) => {
  const k = hash.slice(1);
  return rooms.some(r => r.key === k)
    ? { room: k }
    : { room: 'main', at: { work: 'Work', project: 'Work', rooms: 'Rooms', contact: 'Contact' }[k] };
};
addEventListener('popstate', () => {
  if (toy.on()) return toy.down();
  if (visit.returning) return;
  if (visit.inside()) return visit.comeBack();
  if (location.pathname !== HOME) return location.reload(); // forward again, to the page of a work
  close();
  const { room, at } = asked();
  enter(room, { at: at || (now === 'main' ? undefined : 'Rooms'), quiet: true });
});
const step = d => {
  if (d < 0 && atStart()) return leave();
  const i = here(),
    n = d > 0 ? i + 1 : scrollY - stops[i].y > 40 ? i : i - 1;
  if (stops[n]) go(stops[n].y);
};
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => (here() < stops.length - 1 ? step(1) : now === 'main' ? go(0, true) : leave());
$('#home').onclick = e => {
  e.preventDefault();
  close();
  enter('main');
};
addEventListener('keydown', e => {
  if (toy.on()) return;
  if (e.key === 'Escape') {
    if (reading) close();
    else if (now !== 'main') leave();
  } else if (e.key === 'ArrowRight' && !reading) {
    e.preventDefault();
    step(1);
  } else if (e.key === 'ArrowLeft' && !reading) {
    e.preventDefault();
    step(-1);
  } else if (['ArrowUp', 'PageUp'].includes(e.key) && !reading && !busy && atStart()) {
    e.preventDefault();
    leave();
  }
});

/* Looking at one work */
const panel = $('#detail'),
  everything = [...banners, mail, ...links, ...rooms, ...works, ...more, ...folders, ...articles, ...story, ...jobs, ...schools];
function open(item, here) {
  if (item.key) return enter(item.key, { through: here && gallery.find(item) });
  const place = placeOf(item);
  if (!item.url && place !== now) return enter(place).then(() => open(item));
  if (item.embed) return toy.show(item);
  if (item.loose) return;
  if (item.play && item.href) {
    home = scrollY;
    remember(); // so “All work” leads back to the table
    return location.assign(item.href);
  }
  if (item.url) {
    const a = document.createElement('a');
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noreferrer';
    return a.click();
  }
  if (item.walk) return item.walk === 'Work' ? go(stops.find(s => s.name === 'Work').y) : enter(item.walk.toLowerCase()); // the banners lead somewhere
  const mesh = gallery.find(item);
  if (!mesh) return;
  const cap = works.includes(item)
      ? works.indexOf(item)
      : schools.includes(item)
        ? 11
        : more.includes(item)
          ? gallery.wallOf(item)
          : 4 + [more, articles, story, jobs].findIndex(g => g.includes(item)),
    stop = stops.find(s => s.cap === cap);
  const next = stops.slice(stops.indexOf(stop)).find(s => s.cap !== cap);
  home = scrollY;
  if (!here && (scrollY < stop.y - 4 || (next && scrollY > next.y - innerHeight * 0.25))) go(stop.y, true);
  hold = scrollY;
  back = document.activeElement;
  reading = item;
  document.body.classList.add('reading');
  if (canOpen(item)) {
    remember(); // for “All work”, should the page be reloaded meanwhile
    return visit.visit(item, mesh);
  }
  gallery.approach(mesh);
  panel.inert = false;
  panel.classList.add('on');
  const [small, h, p, a, em] = ['small', 'h2', 'p', 'a', 'em'].map(q => $(q, panel));
  small.textContent = item.from;
  h.textContent = item.title;
  p.textContent = item.more || '';
  a.hidden = !item.href;
  em.hidden = !item.soon;
  $('#links').replaceChildren(
    ...(item.links || []).map(([t, u]) => {
      const l = document.createElement('a');
      l.textContent = t;
      l.href = u;
      l.target = '_blank';
      l.rel = 'noreferrer';
      return l;
    })
  );
  if (item.href) {
    a.href = item.href;
    a.textContent = item.cta || (articles.includes(item) ? 'Read the article' : 'Open case study');
  }
  $('#close').focus({ preventScroll: true });
}
/* Closing always leads back to exactly where the visitor stood before opening. */
const SETTLE = 800;
let home = 0,
  hold = 0,
  freed = -9e9;
visit.setup({
  back: () => {
    close();
    if (!resized) return;
    resized = false;
    layout();
  },
  go: hash => {
    const { room, at } = asked(hash);
    enter(room, { at });
  }
});
let resized = false;
function close() {
  if (!reading || visit.inside()) return;
  reading = null;
  freed = performance.now();
  if (scrollY !== home) scrollTo({ top: home, behavior: 'instant' });
  gallery.approach(null);
  document.body.classList.remove('reading');
  panel.classList.remove('on');
  panel.inert = true;
  back?.focus?.({ preventScroll: true });
}
/* A case study opens in the same tab, so the browser's Back button has to find its way to this exact spot. */
const SPOT = 'exhibition-spot';
function remember() {
  try {
    sessionStorage.setItem(SPOT, JSON.stringify({ room: now, y: home }));
  } catch {}
}
$('a', panel).addEventListener('click', remember);
function spotBefore() {
  try {
    const returning = sessionStorage.getItem('exhibition-return'); // set by “All work” on a case study
    sessionStorage.removeItem('exhibition-return');
    if (returning || performance.getEntriesByType('navigation')[0]?.type === 'back_forward')
      return JSON.parse(sessionStorage.getItem(SPOT));
  } catch {}
  return null;
}
$('#close').onclick = close;
$('#picks').onclick = e => {
  const b = e.target.closest('button');
  if (b) open(b.item);
};
$('#open').onclick = () => gallery.current && open(gallery.current);
addEventListener(
  'scroll',
  () => {
    if (reading) {
      if (Math.abs(scrollY - hold) > 2) close();
    } else if (performance.now() - freed < SETTLE && Math.abs(scrollY - home) > 2) scrollTo({ top: home, behavior: 'instant' });
  },
  { passive: true }
);
/* While a work is open, a swipe only closes it. The rest of that swipe, trackpad momentum included, is swallowed so the walk stays put. */
let pulled = 0,
  fromStart = false,
  looked = false,
  last = 0,
  power = 0,
  axis = '',
  swiping = false,
  touchY = null,
  held = false;
addEventListener(
  'wheel',
  e => {
    if (lifted || busy) return e.preventDefault();
    if (e.ctrlKey) return;
    const when = performance.now(),
      force = Math.abs(e.deltaY) + Math.abs(e.deltaX),
      gap = when - last;
    // momentum arrives without a pause and only gets weaker; a pause or a stronger push is a new swipe
    if (visit.inside()) return e.preventDefault();
    if (reading) {
      e.preventDefault();
      if (force > 3) {
        close();
        swiping = true;
      }
    } else if (when - freed < SETTLE || (swiping && (gap < 140 || (gap < 900 && force <= power)))) e.preventDefault();
    else swiping = false;
    if (!e.defaultPrevented) {
      // sideways looks around, up and down walks; one swipe does one or the other
      if (gap > 140 || !axis) axis = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? 'x' : 'y';
      if (axis === 'x') {
        e.preventDefault();
        if (now === 'about') travel(e.deltaX * 1.1);
        else if (gallery.look(e.deltaX * 0.0019)) looked = true;
      } else if (now !== 'main') {
        if (gap > 200 || e.deltaY > 0) {
          pulled = 0;
          fromStart = atStart();
        }
        if (e.deltaY < 0 && atStart()) {
          e.preventDefault();
          if (fromStart && (pulled -= e.deltaY) > 50) {
            pulled = 0;
            backOut();
          }
        }
      }
    }
    last = when;
    power = force;
  },
  { passive: false }
);
addEventListener(
  'touchstart',
  e => {
    touchY = e.touches[0].clientY;
    held = !!reading;
  },
  { passive: true }
);
addEventListener(
  'touchmove',
  e => {
    if (lifted) return e.preventDefault();
    if (!held && !busy && e.touches.length === 1 && e.touches[0].clientY - touchY > 80 && atStart()) {
      touchY = 1e9;
      return leave();
    }
    if (!held || e.touches.length > 1) return;
    e.preventDefault();
    if (reading && Math.abs(e.touches[0].clientY - touchY) > 24) close();
  },
  { passive: false }
);
addEventListener('keydown', e => {
  if (
    reading &&
    (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key) || (e.key === ' ' && !e.target.closest('a,button')))
  ) {
    e.preventDefault();
    close();
  }
});
/* The About room is one long wall that turns a corner: moving sideways goes along it, and it always comes to rest facing a wall. */
let rest = 0;
function travel(px) {
  looked = true;
  scrollTo({ top: scrollY + (px * (stops[1].y - stops[0].y)) / innerWidth, behavior: 'instant' });
  clearTimeout(rest);
  rest = setTimeout(() => {
    if (now === 'about' && !grab && !reading) settleView();
  }, 170);
}
const settleView = () => go(stops.reduce((a, b) => (Math.abs(b.y - scrollY) < Math.abs(a.y - scrollY) ? b : a)).y);
/* The same by dragging with the mouse, or a finger moved sideways */
let grab = null,
  dragged = false;
let lifted = null; // something from the playground table, under the pointer or finger
$('#gallery').addEventListener('pointerdown', e => {
  if (e.button) return;
  if (!reading && gallery.lift(e.clientX, e.clientY)) {
    lifted = { x: e.clientX, y: e.clientY };
    dragged = false;
    return;
  }
  grab = { x: e.clientX, y: e.clientY, v: 0, from: here() };
  dragged = false;
});
addEventListener('pointermove', e => {
  if (lifted) {
    if (dragged || Math.hypot(e.clientX - lifted.x, e.clientY - lifted.y) > 5) {
      dragged = true;
      gallery.drag(e.clientX, e.clientY);
    }
    return;
  }
  if (!grab || reading) return;
  const dx = e.clientX - grab.x;
  if (!dragged) {
    if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - grab.y)) return;
    dragged = true;
  }
  if (now === 'about') travel(-dx * 1.4);
  else if (gallery.look(-dx * gallery.perPixel())) looked = true;
  grab.v = mix(grab.v, dx, 0.5);
  grab.x = e.clientX;
});
for (const end of ['pointerup', 'pointercancel'])
  addEventListener(end, () => {
    if (lifted) {
      lifted = null;
      gallery.drop();
      return;
    }
    const was = grab;
    grab = null;
    if (was && dragged) {
      if (now === 'about') {
        const i = here(),
          k = stops.reduce((a, b, n) => (Math.abs(b.y - scrollY) < Math.abs(stops[a].y - scrollY) ? n : a), 0),
          n = Math.abs(was.v) > 5 && k === was.from ? k - Math.sign(was.v) : k;
        clearTimeout(rest);
        go((stops[n] || stops[k] || stops[i]).y);
      } else gallery.look(-was.v * 7 * gallery.perPixel());
    }
  });
$('#gallery').addEventListener('click', e => {
  if (dragged) {
    dragged = false;
    return;
  }
  if (reading) return close();
  const m = gallery.pick(e.clientX, e.clientY);
  if (!m) return peek.show(null);
  const item = m.userData.item;
  // a finger cannot point first: the first tap says what it is, the next one opens it
  if (item.play && !item.loose && !mouse.seen && peek.showing() !== item) return peek.show(m.userData.thing);
  open(item, true);
});
$('#list').innerHTML = everything.map((w, i) => `<li><button data-i="${i}">${w.title}</button></li>`).join('');
$('#list').onclick = e => {
  const b = e.target.closest('button');
  if (b) open(everything[b.dataset.i]);
};

let wide = innerWidth,
  tall = innerHeight;
addEventListener('resize', () => {
  if (innerWidth !== wide || Math.abs(innerHeight - tall) > 140) {
    wide = innerWidth;
    tall = innerHeight;
    if (visit.inside()) return (resized = true);
    close();
    layout();
  }
});
/* The loading bar: it only ever moves forward, and at the end the dark halves open onto the gallery. */
const bar = $('#wait i');
let filled = 0.06;
gallery.onProgress(p => {
  if (p > filled) bar.style.transform = `scaleX(${(filled = p)})`;
});
history.scrollRestoration = 'manual';
Promise.all(['400', '500', '700'].map(w => document.fonts.load(w + ' 40px Satoshi')))
  .then(async () => {
    await layout();
    const before = spotBefore(),
      { room, at } = before || asked();
    if (room !== 'main') {
      now = room;
      document.body.dataset.room = room;
      gallery.enter(room);
      stops = gallery.stops();
    }
    const stop = at && stops.find(s => s.name === at);
    scrollTo({ top: before ? before.y : stop ? stop.y : 0, behavior: 'instant' });
    openUp();
  })
  .catch(error => {
    console.error(error);
    location.replace('/classic');
  }); // no 3D on this device: the simple home page still works
const cur = $('#cur');
peek.onOpen(open);
/* The page of a work is loaded ahead: when the visitor has stood in front of it for a moment, or points at it. */
let looking = null,
  since = 0;
const canOpen = item => item?.href && (works.includes(item) || more.includes(item));
function lookAhead(t) {
  const over = gallery.over?.userData.item,
    item = canOpen(over) ? over : gallery.current;
  if (item !== looking || reading || busy || gallery.progress() > 0) {
    looking = item;
    since = t;
  } else if (canOpen(item) && !reading && !busy && t - since > (item === over ? 160 : 700)) visit.prepare(item);
}
requestAnimationFrame(function loop(t) {
  if (visit.covered() || toy.on()) return requestAnimationFrame(loop); // nothing of the gallery can be seen
  gallery.frame(t);
  visit.frame();
  lookAhead(t);
  const playing = document.body.classList.contains('play') && !reading && !busy && !(lifted && dragged),
    pointed = gallery.over?.userData.thing;
  if (!playing) peek.show(null);
  peek.frame(playing && mouse.seen ? (pointed && !pointed.it.loose ? pointed : null) : undefined, t);
  if (mouse.seen) {
    cur.style.opacity = document.elementFromPoint(mouse.x, mouse.y)?.closest?.('a,button') ? 0 : 1;
    cur.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
    if (gallery.over) $('span', cur).textContent = gallery.over.userData.item.label || 'View';
    cur.classList.toggle('hold', !!lifted);
    cur.classList.toggle(
      'view',
      !!gallery.over &&
        !gallery.over.userData.item.play &&
        !(lifted && dragged) &&
        document.elementFromPoint(mouse.x, mouse.y)?.id === 'gallery'
    );
  }
  if (stops.length) {
    const i = here(),
      n = stops[i + 1],
      b = $('#next b');
    if (n && b.textContent !== n.title) b.textContent = n.title;
    const last = !n;
    if (last) b.textContent = now === 'main' ? 'Entrance' : 'All rooms';
    $('#next span').textContent = last ? 'Back to' : 'Next';
    $('#prev').hidden = i < 1 && now === 'main';
    $('#hint').classList.toggle('off', now !== 'main' || scrollY > 60);
    $('#around').classList.toggle('on', !looked && !reading && !gallery.closeUp() && gallery.canLook());
    const at = now === 'main' ? (i > 0 && ((stops[i].cap >= 0 && stops[i].cap < 5) || stops[i].cap >= 12) ? 'main' : '') : now;
    $$('#nav a').forEach(a =>
      a.dataset.to && a.dataset.to === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
    );
  }
  requestAnimationFrame(loop);
});

function openUp() {
  bar.style.transform = 'scaleX(1)';
  setTimeout(() => $('#wait').classList.add('off'), still ? 0 : 380);
}
