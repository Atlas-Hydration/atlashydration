"use client";

import { useState } from "react";
import { grapefruitTotal } from "@/app/data/grapefruitComparison";
import styles from "./HomeDetails.module.css";

const highlights = [
  { title: "Meet Grapefruit Zest", detail: "Bright citrus for your daily water." },
  { title: `${grapefruitTotal} electrolytes per stick`, detail: "With sodium, potassium and magnesium." },
  { title: "Zero sugar", detail: "16 individually wrapped sticks per pouch." },
  { title: "20% off with Subscribe & Save", detail: "Free shipping on subscription orders." },
];

function HighlightList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className={styles.highlights} aria-hidden={duplicate || undefined}>
      {highlights.map(({ title, detail }) => (
        <li className={styles.highlight} key={title}>
          <strong>{title}</strong>
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProofStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.strip} aria-label="Grapefruit at a glance" data-paused={paused}>
      <div className={styles.stripInner}>
        <div className={styles.window}>
          <div className={styles.track}>
            <HighlightList />
            <HighlightList duplicate />
          </div>
        </div>
        <button
          className={styles.pause}
          type="button"
          aria-label={paused ? "Resume banner motion" : "Pause banner motion"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </section>
  );
}
