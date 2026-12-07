import Link from "next/link";
import styles from "./GrapefruitStarterPack.module.css";

export default function GrapefruitStarterPack() {
  return (
    <section className={styles.card} id="hydration-starter-pack" aria-labelledby="hydration-starter-pack-title">
      <img
        className={styles.photo}
        src="/images/products/grapefruit/atlas-grapefruit-starter-pack.webp"
        alt="Two Atlas Grapefruit Zest pouches and one Atlas Performance Water Bottle"
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.body}>
        <p className={styles.kicker}>Bundle preview</p>
        <h3 id="hydration-starter-pack-title">Hydration Starter Pack</h3>
        <p>2 Grapefruit pouches (32 sticks) + a 26 oz Atlas bottle.</p>
        <div className={styles.value}>
          <div className={styles.prices}>
            <strong aria-label="Bundle price 59 dollars and 99 cents">$59.99</strong>
            <s aria-label="Regular individual prices total 83 dollars and 97 cents">$83.97</s>
          </div>
          <span className={styles.savings}>Save $23.98</span>
        </div>
        <Link href="/products/grapefruit" className={styles.cta}>
          Shop Grapefruit separately <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
