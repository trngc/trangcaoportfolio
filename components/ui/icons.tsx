type IconProps = { size?: number; className?: string };

const stroke = (d: string) =>
  function Icon({ size = 18, className }: IconProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}
        strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d={d} />
      </svg>
    );
  };

export const ArrowLeft = stroke("M19 12H5m6-6-6 6 6 6");
export const ArrowUp = stroke("M12 19V5m-6 6 6-6 6 6");
export const ArrowDown = stroke("M12 5v14m6-6-6 6-6-6");
export const ArrowUpRight = stroke("M7 17 17 7M8 7h9v9");
export const ChevronLeft = stroke("m14.5 6-6 6 6 6");
export const ChevronRight = stroke("m9.5 6 6 6-6 6");
export const ChevronDown = stroke("m6 9.5 6 6 6-6");
export const Move = stroke("M12 3v18M3 12h18M9.5 5.5 12 3l2.5 2.5M9.5 18.5 12 21l2.5-2.5M5.5 9.5 3 12l2.5 2.5M18.5 9.5 21 12l-2.5 2.5");
export const Info = stroke("M12 11v5m0-8.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z");
export const Eye = stroke("M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z");
export const Warning = stroke("M12 9v4.5m0 3v.01M10.3 4.3 2.7 17.5A2 2 0 0 0 4.4 20.5h15.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z");
export const Bolt = stroke("M13 3 5 13.5h6L10.5 21 19 10.5h-6L13 3Z");
