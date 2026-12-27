import "@fontsource/dm-mono/latin-500.css";
import type { Metadata } from "next";
import Draggable from "@/components/play/Draggable";
import Folder, { type FolderProps } from "@/components/play/Folder";
import { Move } from "@/components/ui/icons";
import { Pic } from "@/components/ui/Media";
import { LINKS } from "@/lib/site";
import s from "./play.module.css";

export const metadata: Metadata = { title: "Play" };

type Placed = FolderProps & { x: number; y: number; rotate: number };

const FOLDERS: readonly Placed[] = [
  {
    x: -469, y: 240, rotate: 14, label: "AI Music Video", meta: "Nov 2025", title: "First Love",
    cover: "folder/first-love-cover", photos: ["folder/first-love-1", "folder/first-love-3", "folder/first-love-2"]
  },
  {
    x: 118, y: 238, rotate: 15, label: "Mini Case Study", meta: "May 2026", title: "BelairDirect",
    cover: "folder/belair-cover", photos: ["folder/belair-1", "folder/belair-3", "folder/belair-2"]
  },
  {
    x: 412, y: 238, rotate: -5, label: "Demo", meta: "August 2026", title: "Chuchube Cafe", href: LINKS.chuchubeCafe,
    cover: "folder/coffee-cover", photos: ["folder/coffee-1", "folder/coffee-3", "folder/coffee-2"]
  },
  {
    x: 569, y: 468, rotate: -11, label: "@Serenainux", meta: "Instagram", title: "Design Content Creator", href: LINKS.contentCreator,
    cover: "folder/instagram-cover", photos: ["folder/creator-1", "folder/creator-3", "folder/creator-2"]
  },
  {
    x: -128, y: 720, rotate: -10, label: "UI App", meta: "Dec 2025", title: "SeraFlow - Wellbeing",
    cover: "folder/seraflow-cover", photos: ["folder/seraflow-1", "folder/seraflow-3", "folder/seraflow-2"]
  },
  {
    x: 449, y: 749, rotate: 0, label: "UI App", meta: "Oct 2025", title: "Gallery Wall Builder",
    cover: "folder/gallery-cover", photos: ["folder/gallery-1", "folder/gallery-3", "folder/gallery-2"]
  }
];

export default function PlayPage() {
  return (
    <section className={s.board}>
      <div className={s.title}>
        <h1 className="t-h2">My Playground Folders</h1>
        <p>Snapshots, explorations, and side-projects</p>
        <p className={s.hint}><Move size={20} /> DRAG TO MOVE</p>
      </div>

      <Draggable x={-559} y={597}><Pic name="play/stickers" alt="Stickers of coffee, cameras and design tools" className={s.stickers} /></Draggable>
      <Draggable x={-219} y={409} rotate={-4}><Pic name="play/tc" alt="Trang Cao logo" className={s.tc} /></Draggable>
      <Draggable x={-409} y={738} rotate={9}><Pic name="play/doll" alt="Boxed build-a-designer doll" className={s.doll} /></Draggable>
      <Draggable x={228} y={598}><Pic name="play/pins" alt="Blue push pins" /></Draggable>

      {FOLDERS.map(({ x, y, rotate, ...folder }) => (
        <Draggable key={folder.title} x={x} y={y} rotate={rotate}><Folder {...folder} /></Draggable>
      ))}
    </section>
  );
}
