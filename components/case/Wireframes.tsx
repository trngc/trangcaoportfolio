import { Pic, type MediaName } from "@/components/ui/Media";
import s from "./Wireframes.module.css";

export type Wireframe = { image: MediaName; alt: string; note: string };

/** Sideways-scrolling strip; the design note covers a frame on hover or focus. */
export default function Wireframes({ frames }: { frames: readonly Wireframe[] }) {
  return (
    <ul className={s.strip}>
      {frames.map(({ image, alt, note }) => (
        <li key={image} className={s.frame} tabIndex={0}>
          <Pic name={image} alt={alt} />
          <p>{note}</p>
        </li>
      ))}
    </ul>
  );
}
