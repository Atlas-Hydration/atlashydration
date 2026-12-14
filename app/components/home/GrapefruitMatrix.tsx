import Image from "next/image";
import { comparisonMatrix, comparisonProducts, formatComparisonAmount, grapefruitTotal, electrolyteBasis } from "@/app/data/grapefruitComparison";
import styles from "./GrapefruitMatrix.module.css";

export default function GrapefruitMatrix() {
  return (
    <section id="grapefruit-comparison-table" className={styles.section} aria-labelledby="grapefruit-matrix-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>The Grapefruit Zest Formula</p>
            <h2 id="grapefruit-matrix-title">See what’s in <em>every stick.</em></h2>
          </div>
          <div>
            <strong>{grapefruitTotal} total electrolytes. Zero sugar.</strong>
            <p>Here’s how Atlas compares with three citrus mixes.</p>
          </div>
        </div>
        <div className={styles.grid}>
          <figure className={styles.photo}>
            <Image src="/images/products/grapefruit/atlas-grapefruit-limestone-customer.jpg" alt="Atlas Grapefruit Zest pouch and stick on limestone" fill sizes="(max-width: 680px) 100vw, 340px" />
            <figcaption><strong>Grapefruit Zest</strong><small>16 sticks per pouch</small></figcaption>
          </figure>
          <div className={styles.card}>
            <div className={styles.scroller} tabIndex={0} role="region" aria-label="Side-by-side nutrition comparison">
              <table>
                <caption className={styles.srOnly}>Nutrition facts per stick across four citrus electrolyte mixes</caption>
                <thead><tr>
                  <th scope="col"><span>Per stick</span><small>{electrolyteBasis}</small></th>
                  {comparisonProducts.map(p=> <th key={p.name} scope="col"><strong>{p.name}</strong><small>{p.flavor}</small></th>)}
                </tr></thead>
                <tbody>
                  {comparisonMatrix.map(row => <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    {row.values.map((v,i)=><td key={comparisonProducts[i].name}>{formatComparisonAmount(v,row.unit)}</td>)}
                  </tr>)}
                </tbody>
              </table>
            </div>
            <div className={styles.bottom}><small className={styles.swipe}>Swipe to see all four.</small><a href="#products">Shop Grapefruit</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
