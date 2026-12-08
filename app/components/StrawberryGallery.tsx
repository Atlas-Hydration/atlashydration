"use client";

import { useRef, useState } from "react";
import { resizeShopify, shopifySrcSet } from "@/app/lib/images";
import styles from "./StrawberryProduct.module.css";

// Original pre-Grapefruit storefront assets in their original relative order.
// Exclude the legacy formula, comparison, and facts graphics: their figures
// conflict and aren't verified against a current printed label.
const images = [
  { src: "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/1_e4b7eae7-01d9-430c-9655-7949d910deb6.jpg?v=1771507844", alt: "Strawberry Lemonade pouch and stick on a stone counter" },
  { src: "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/3_ef424a03-cf99-4791-be11-6c35c35c9a78.jpg?v=1771507844", alt: "Strawberry Lemonade pouch and stick ready to travel" },
  { src: "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/4_b0347d0a-fc88-4c2b-b4a7-3946604c666e.jpg?v=1771507860", alt: "Close-up of a Strawberry Lemonade stick pack" },
];

export default function StrawberryGallery() {
  const [selected, setSelected] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const step = (direction: number) => setSelected((index) => (index + direction + images.length) % images.length);

  return (
    <div className={styles.gallery} role="region" aria-label="Strawberry Lemonade product gallery">
      <div
        className={styles.stage}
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
          className={styles.image}
          src={resizeShopify(images[selected].src, 800)}
          srcSet={shopifySrcSet(images[selected].src)}
          sizes="(max-width: 900px) 100vw, 560px"
          alt={images[selected].alt}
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
      <div className={styles.thumbnails}>
        {images.map(({ src, alt }, index) => (
          <button key={src} type="button" className={styles.thumbnail}
            aria-label={`Show ${alt}`} aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <img src={resizeShopify(src, 160)} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <span className={styles.screenReader} aria-live="polite">Image {selected + 1} of {images.length}</span>
    </div>
  );
}
