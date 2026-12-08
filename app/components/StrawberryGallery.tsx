"use client";

import { useRef, useState } from "react";
import { PRODUCTS } from "@/app/data/products";
import { resizeShopify, shopifySrcSet } from "@/app/lib/images";
import styles from "./StrawberryProduct.module.css";

// Use original product photographs, not older promotional graphics with legacy claims.
const strawberryImages = PRODUCTS["strawberry-lemonade"].images;
const images = [strawberryImages[0], strawberryImages[2]];
export default function StrawberryGallery() {
  const [selected, setSelected] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const step = (direction: number) => setSelected((index) => (index + direction + images.length) % images.length);

  return (
    <div className="fp-gallery" role="region" aria-label="Strawberry Lemonade product gallery">
      <div
        className="fp-gallery__main"
        onTouchStart={(event) => {
          // Leave pinch-zoom and normal vertical scrolling alone.
          touch.current = event.touches.length === 1
            ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
            : null;
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          const end = event.changedTouches[0];
          touch.current = null;
          if (!start || !end) return;
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
        }}
        onTouchCancel={() => { touch.current = null; }}
      >
        <img
          className={`fp-gallery__slide-img ${styles.image}`}
          src={resizeShopify(images[selected], 800)}
          srcSet={shopifySrcSet(images[selected])}
          sizes="(max-width: 900px) 100vw, 560px"
          alt={selected === 0 ? "Atlas Strawberry Lemonade electrolyte mix pouch" : `Strawberry Lemonade product image ${selected + 1}`}
          loading="eager"
          decoding="async"
          draggable={false}
        />
        <button type="button" className="fp-gallery__arrow fp-gallery__arrow--prev" aria-label="Previous Strawberry image" onClick={() => step(-1)}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button type="button" className="fp-gallery__arrow fp-gallery__arrow--next" aria-label="Next Strawberry image" onClick={() => step(1)}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
      <div className={`fp-gallery__thumbs ${styles.thumbnails}`}>
        {images.map((src, index) => (
          <button key={src} type="button" className={`fp-gallery__thumb${index === selected ? " active" : ""}`}
            aria-label={`Show Strawberry image ${index + 1}`} aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <img src={resizeShopify(src, 160)} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <span className={styles.screenReader} aria-live="polite">Image {selected + 1} of {images.length}</span>
    </div>
  );
}
