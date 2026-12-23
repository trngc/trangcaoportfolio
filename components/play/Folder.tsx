import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./Folder.module.css";

export type FolderProps = {
  label: string;
  meta: string;
  title: string;
  cover: MediaName;
  /** Three pictures that fan out of the folder on hover. */
  photos: readonly [MediaName, MediaName, MediaName];
  href?: string;
};

export default function Folder({ label, meta, title, cover, photos, href }: FolderProps) {
  const body = (
    <>
      {photos.map(name => <Pic key={name} name={name} alt="" className={s.photo} />)}
      <Pic name={cover} alt="" className={s.cover} />
      <span className={s.front}>
        <Pic name="folder/front" alt="" />
        <span className={s.label}>{label}</span>
        <span className={s.meta}>{meta}</span>
        <span className={s.title}>{title}</span>
      </span>
    </>
  );
  return href ? (
    <a className={s.folder} href={href} target="_blank" rel="noreferrer" draggable={false}>{body}</a>
  ) : (
    <div className={s.folder} tabIndex={0} role="group" aria-label={title}>{body}</div>
  );
}
