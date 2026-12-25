# trangcaoportfolio

My portfolio, hand-coded. Next.js App Router, TypeScript (strict), CSS Modules. No UI
library, no CSS framework, no animation library.

    npm install
    npm run assets   # images, videos and fonts, into public/
    npm run dev      # http://localhost:3000

    npm run build
    npm run lint
    npm run typecheck

## Layout

| Path | What |
| --- | --- |
| `app/` | One folder per page. URLs match the old site, so existing links keep working. |
| `components/site/` | Header, theme toggle, footer, contact section. |
| `components/home/` | Sections of the home page, in the order they appear in `app/page.tsx`. |
| `components/case/` | Case study kit: page frame, side menu, tabs, wireframe strip, accordion, before/after slider. |
| `components/play/` | The folder that fans out, and dragging on the playground. |
| `content/` | Lists that pages read from: `works.ts`, `articles.ts`, and `media.json`. |
| `styles/` | `tokens.css` (colours, fonts) and `base.css` (reset, type presets, reveal). |

## Common edits

- **Text in a case study:** it is plain JSX in `app/<page>/page.tsx`.
- **A new additional work:** add a line to `content/works.ts`.
- **An image:** put the file in `public/media/`, add it to `content/media.json`, then use
  `<Pic name="folder/file" alt="..." />`. Names are type-checked.
- **A colour:** `styles/tokens.css`. Light and dark sit next to each other.

## Notes

- **Theme.** `data-theme` on `<html>`, set by a small inline script before first paint:
  the saved choice first, then the system setting.
- **Hover artwork on the home cards** is positioned in `cqw`, so one set of numbers works at
  every card width.
- **Hero ring** (`components/home/ring.ts`) is plain WebGL 2: drag or flick to spin, click a card
  to open it. Cards are listed in `content/ring.ts`, files (720x780) in `public/media/ring`.
- **Cursor.** One component, `components/site/Cursor.tsx`. Put `data-cursor="view"`, `"soon"` or
  `"drag"` on an element to use it; the system pointer is hidden only there.
- **Dragging** writes CSS variables from refs and never re-renders. A drag swallows the click
  after it, so dropping a folder does not open its link.
- **Scroll reveal and the reading bar** are CSS scroll-driven animations. Browsers without
  support just show the content.
- **Assets.** `scripts/fetch-assets.mjs` downloads anything missing and also runs before
  `build`. Once `public/media` and `public/fonts` are committed it has nothing to do.

## Case studies with a sticky menu

`/health-check` and `/zeroleet` use `components/story/Story.tsx`: a list of sections (`id`, `title`, `gist`, `body`) on the right and
the sticky menu on the left (a bar on phones). The animated interfaces are real markup in `components/demo/`: each one is a list
of steps with durations (`useTimeline`), plays only while on screen, has a pause button and rests on its last step with reduced
motion. All companies and figures in them are invented. Never replace them with client data.

Every demo shows the whole app in a window on a Mac desktop (`Demo.tsx`), and follows the page's light or dark theme. The
desktop pictures are in `public/media/desktop`.

## Bookshelf

"Additional works" is `components/home/Bookshelf.tsx`: CSS 3D books that turn to their cover. To add one, put a 640x854 cover
with a plain top third in `public/media/books` and add an entry to `content/works.ts`.

## Featured cards

The four featured projects share one card (`components/home/ProjectCard.tsx`): the same app window on a plain wall, with the same
small hover. Only the wall changes, from `public/media/walls` (one light and one dark picture per colour).
