import Image from "next/image";
import type { CSSProperties } from "react";
import media from "@/content/media.json";

export type MediaName = keyof typeof media;

export type PicProps = {
  /** Key in content/media.json, e.g. "specai/agents". */
  name: MediaName;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Above the fold: load it right away. */
  eager?: boolean;
  /** A different picture for the phone layout (max-width 809px), as on the Framer site. */
  mobile?: MediaName;
};

export function Pic({ name, alt, className, style, eager, mobile }: PicProps) {
  if (mobile) {
    return (
      <>
        <Pic name={name} alt={alt} className={`${className ?? ""} only-wide`} style={style} eager={eager} />
        <Pic name={mobile} alt={alt} className={`${className ?? ""} only-phone`} style={style} eager={eager} />
      </>
    );
  }
  const { file, width, height } = media[name];
  return (
    <Image
      src={file}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      unoptimized={file.endsWith(".gif")}
      draggable={false}
    />
  );
}

export type ClipProps = {
  name: MediaName;
  label: string;
  className?: string;
  /** A different recording for the phone layout (max-width 809px). */
  mobile?: MediaName;
};

/** A silent looping screen recording. */
export function Clip({ name, label, className, mobile }: ClipProps) {
  if (mobile) {
    return (
      <>
        <Clip name={name} label={label} className={`${className ?? ""} only-wide`} />
        <Clip name={mobile} label={label} className={`${className ?? ""} only-phone`} />
      </>
    );
  }
  const { file, width, height } = media[name];
  return (
    <video
      src={file}
      width={width}
      height={height}
      className={className}
      aria-label={label}
      style={{ width: "100%", aspectRatio: `${width} / ${height}`, objectFit: "cover" }}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    />
  );
}
