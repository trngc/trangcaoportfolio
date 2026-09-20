# fold-site

Portfolio site. Next.js App Router, TypeScript (strict), no Tailwind.

    npm run dev      # http://localhost:3000
    npm run build
    npm run lint

## Layout

| Path | What |
| --- | --- |
| `styles/tokens.css`, `styles/system.css` | Copied unchanged from `fold-ds`. Imported first in `app/layout.tsx`. |
| `styles/additions.css` | Styles for components added here (Prose, Figure, Split, the navigating TopBar). Same `fd-*` rules; candidates to move back into `fold-ds`. |
| `styles/site.css` | Page shell only: body, header and main frame. |
| `components/ds/` | The design system as typed components. `index.ts` exports each one with its prop type. |
| `content/projects.ts` | The case studies the home arc reads from. Placeholders for now. |
| Covers | Placeholder: a solid ink block at `--project-cover-w/h` (150x100, 3:2) in `styles/site.css`. Swap the block for the image at the same size and the arc geometry is unchanged. |
| `lib/nav.ts` | The one list of nav routes. Add a section there and the top bar picks it up. |
| `app/ds` | Every component with its variants — the living version of `fold-ds/preview.html`. |
| `components/hero/` | The crumple hero, ported from `fold-drag`. `lib/` is pure (mesh, silhouette, wires), `hooks/` holds input, the frame sequence and callout stacking. |
| `styles/hero.css` | Places the hero. The pieces inside it are ds components. |

## The hero

Press the sheet and pull toward its centre to crumple it; drag back out to flatten.
Pressure scrubs the rendered stills in `public/frames`, and without them the photo
is warped live by the mesh instead. Pressure lives in refs and is drawn inside one
`requestAnimationFrame` loop in `Hero.tsx` — it is never React state. Only the
cycling-phrase index and the flat/loaded flag re-render.

`FRAMES.crop` in `hooks/useFrameSequence.ts` records how the stills are framed
against `portrait.jpg`; it is what makes the mesh-to-stills handover invisible.
Re-render the stills and you have to re-measure it.

## Headline swap

The same swap is available on its own as `LetterSwap` for type that is not a
Headline — the work section's `[ SELECTED WORK ]` heading uses it at mono size with
`MONO_SWAP` timing. There is one implementation of the effect.

`<Headline animate="swap">` turns each character on a 3D box so an identical back
face takes its place. It plays once on scrolling into view (`trigger="hover"` for
the other behaviour), needs plain-string children, and carries the whole string as
the heading's `aria-label` with the split spans hidden — otherwise a screen reader
spells the title out. Under `prefers-reduced-motion` it renders the plain string
with no split. Used on `/work` only.

The animated variant needs `line-height: 1.12` where the display face runs `.94`,
or the top and bottom faces sit in the neighbouring line. Negative block margins
take the difference back, so a one-line heading occupies exactly the height it did
before; a heading that wraps grows 0.18em per extra line.

## Site shell

The top bar is sticky and fades out while you scroll down, returning as soon as the
page moves up. `StickyHeader` is a client island that only flips a class; direction
comes from scroll deltas held in refs and read once per animation frame, and the bar
it wraps stays a server component. It also publishes its own height as
`--site-header-h`, which the scroll container uses as `scroll-padding-top` so
snapped sections do not sit under it.

The home page is one section per screen, using CSS scroll snapping only — no scroll
hijacking, so momentum, Page Down, Space and the scrollbar all behave normally.
Sections are `calc(100dvh - var(--site-header-h))`: a full viewport (dvh, for mobile
chrome) less the bar they snap below. Below 900px the hero is taller than a screen,
so it opts out of snapping and the page falls back to proximity snapping; under
`prefers-reduced-motion` the whole page does the same and loses smooth scrolling.

## The arc

`ArcCarousel` is a conveyor, not a ring: each item is placed from its own progress
along an open arc, so items can enter at one end and leave at the other. One rAF
loop writes the transforms; nothing about the motion is React state. It stacks into
a plain column when the items cannot clear each other, and lays out statically under
`prefers-reduced-motion`.

The arc is described the way you see it — `chordRatio` (a share of the container
width) and `rise` (pixels the apex clears that chord) — and the radius follows:
`radius = (chord² / 4 + rise²) / (2 · rise)`, `theta = asin((chord / 2) / radius)`.
A wide chord over a small rise is a long shallow sweep. `apexY` places the apex
from the top of the container, clamped so the lowest card stays inside. Re-measured
on resize, once per animation frame.

The home arc: chord = the full section width, rise 135px, apex 370px down, 27s.
Cards are 23% of the section, portrait 3:4, and the title is 17% of the card width.
The end cards sit past the section edges where they are faded out, so the arc clips
horizontally (`overflow-x: clip`) rather than letting the page scroll sideways.

## Server and client

Everything is a server component except the pieces that need the browser:
`CursorLabel`, `CyclingPhrase`, `Clock` (live time) and `TopBarNav` (the active
link needs the current path, which only a client component can read). `TopBar`
itself stays on the server and renders the last two as islands.

## Before publishing

Set the Instagram profile URL in `lib/nav.ts`.
