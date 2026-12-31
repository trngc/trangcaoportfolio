import { folders, more, works } from "@/content/exhibition";

export type Work = {
  title: string;
  from: string;
  href: string;
  /** Colour of the desktop behind the app. */
  paint: string;
  picture: string;
  /** The picture fills the screen instead of being a window on it. */
  fill?: boolean;
  /** Which part of a filling picture to keep, as an object-position. */
  keep?: string;
};

type Entry = { title: string; from: string; href?: string; img: string; paint?: string; screen?: string; fill?: boolean; keep?: string };

const withPage = (entries: unknown): Work[] => (entries as Entry[]).flatMap(({ title, from, href, img, paint, screen, fill, keep }) =>
  href ? [{ title, from, href, paint: paint ?? "#e6e6e4", picture: screen ?? `/exhibition/img/${img}.webp`, fill, keep }] : []);

/** Every work with a page, in the order they hang in the gallery. */
export const WORKS: readonly Work[] = withPage([...works, ...more]);
/** Small case studies that lie on the Playground table. */
export const MINIS: readonly Work[] = withPage(folders);
