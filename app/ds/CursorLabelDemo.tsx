"use client";

import { useRef, useState } from "react";
import { CursorLabel } from "@/components/ds";
import styles from "./ds.module.css";

/** A target box for the live CursorLabel. It needs a ref and drag state, hence the client. */
export default function CursorLabelDemo() {
  const target = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <div
        ref={target}
        className={styles.target}
        onPointerDown={() => setBusy(true)}
        onPointerUp={() => setBusy(false)}
        onPointerCancel={() => setBusy(false)}
      >
        HOVER, THEN PRESS
      </div>
      <CursorLabel targetRef={target} idle="CLICK & DRAG" active="KEEP PULLING" busy={busy} />
    </>
  );
}
