"use client";

import { useEffect, useState } from "react";
import styles from "./HomeDetails.module.css";

const slides = [
  { title: "Meet Grapefruit Zest", detail: "Bright citrus for your daily water." },
  { title: "1,300 mg electrolytes", detail: "Sodium, potassium and magnesium in every stick." },
  { title: "Zero sugar", detail: "16 individually wrapped sticks per pouch." },
  { title: "Save 20% when you subscribe", detail: "Free shipping on every subscription order." },
];

export default function ProofStrip() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!playing || hovered || reducedMotion) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [playing, hovered, reducedMotion]);

  function step(direction: number) {
    setPlaying(false);
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  const slide = slides[index];

  return (
    <section
      className={styles.strip}
      aria-label="Grapefruit at a glance"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) setPlaying(false);
      }}
    >
      <div className={styles.stripInner}>
        <span className={styles.kicker} aria-hidden="true">THE DAILY MIX</span>
        <div className={styles.slideSlot} aria-live={playing && !reducedMotion ? "off" : "polite"} aria-atomic="true">
          <div className={styles.slide} key={index}>
            <strong>{slide.title}</strong>
            <span>{slide.detail}</span>
          </div>
        </div>
        <div className={styles.controls} aria-label="Banner controls">
          <button type="button" onClick={() => step(-1)} aria-label="Previous highlight">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.5 4.5-3.5 3.5 3.5 3.5" /></svg>
          </button>
          {!reducedMotion && (
            <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause highlights" : "Play highlights"}>
              <svg viewBox="0 0 16 16" aria-hidden="true">{playing ? <path d="M6 4.5v7m4-7v7" /> : <path d="m6 4.5 5 3.5-5 3.5z" />}</svg>
            </button>
          )}
          <button type="button" onClick={() => step(1)} aria-label="Next highlight">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.5 4.5 3.5 3.5-3.5 3.5" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
