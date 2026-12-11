"use client";

import { useCart } from "@/app/context/CartContext";
import { GRAPEFRUIT_STARTER as offer } from "@/app/data/products";
import styles from "./GrapefruitStarterPack.module.css";

export default function GrapefruitStarterPack() {
  const { addToCart } = useCart();
  return (
    <section className={styles.card} id="hydration-starter-pack" aria-labelledby="hydration-starter-pack-title">
      <img
        className={styles.photo}
        src={offer.image}
        alt="Two Atlas Grapefruit Zest pouches and one Atlas Performance Water Bottle"
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.body}>
        <div>
          <p className={styles.kicker}>32 sticks + Atlas bottle</p>
          <h3 id="hydration-starter-pack-title">Hydration Starter Pack</h3>
          <p className={styles.description}>Two Grapefruit Zest pouches and our 26 oz Performance Bottle.</p>
        </div>
        <div className={styles.value} aria-label="Starter Pack pricing">
          <div className={styles.prices}>
            <strong>${offer.price.toFixed(2)}</strong>
            <s aria-label={`Price when purchased separately: $${offer.separateValue.toFixed(2)}`}>${offer.separateValue.toFixed(2)}</s>
          </div>
          <span className={styles.savings}>Save ${offer.savings.toFixed(2)}</span>
          <span className={styles.shipping}>Free shipping</span>
        </div>
        <button className={styles.cta} type="button" onClick={() => addToCart(offer.slug)}>
          Add Starter Pack to cart
        </button>
      </div>
    </section>
  );
}
