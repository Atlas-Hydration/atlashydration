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
        <h3 id="hydration-starter-pack-title">Hydration Starter Pack</h3>
        <p>2 Grapefruit pouches (32 sticks) + a 26 oz Atlas bottle.</p>
        <div className={styles.links}>
          <Link href="/products/grapefruit">Shop Grapefruit <span aria-hidden="true">↗</span></Link>
          <Link href="/products/bottle">Shop the bottle <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
