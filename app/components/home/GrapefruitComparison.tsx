"use client";

import { useState } from "react";
import styles from "./GrapefruitComparison.module.css";

const products = [
  { name: "Atlas", flavor: "Grapefruit Zest", sodium: 600, potassium: 500, magnesium: 200, sugar: 0, vitamins: "C · B3 · B5 · B6 · B12" },
  { name: "LMNT", flavor: "Grapefruit Salt", sodium: 1000, potassium: 200, magnesium: 60, sugar: 0, vitamins: null },
  { name: "Promix", flavor: "Unsweetened Grapefruit", sodium: 1000, potassium: 200, magnesium: 60, sugar: 0, vitamins: "C" },
  { name: "Liquid I.V. Original", flavor: "Lemon Lime", sodium: 560, potassium: 370, magnesium: null, sugar: 11, vitamins: "C · B3 · B5 · B6 · B12" },
] as const;

const metrics = {
  total: { label: "Total electrolytes", title: "~1,600 mg total electrolytes", copy: "Per Atlas Grapefruit Zest stick. Select a mineral above to compare amounts across brands.", unit: "" },
  potassium: { label: "Potassium", title: "500 mg potassium", copy: "More potassium per stick than the other three mixes shown.", unit: "mg" },
  magnesium: { label: "Magnesium", title: "200 mg magnesium", copy: "Atlas lists 200 mg. LMNT and Promix each list 60 mg per stick.", unit: "mg" },
  sodium: { label: "Sodium", title: "600 mg sodium", copy: "Less sodium per stick than LMNT and Promix; more than Liquid I.V. Original Lemon Lime.", unit: "mg" },
  vitamins: { label: "Vitamins", title: "Vitamin C + four B vitamins", copy: "Atlas lists vitamins C, B3, B5, B6 and B12 per stick.", unit: "" },
  sugar: { label: "Sugar", title: "0 g sugar in Atlas", copy: "Liquid I.V. Original Lemon Lime lists 11 g total sugars per stick.", unit: "g" },
} as const;

type Metric = keyof typeof metrics;
const metricKeys = Object.keys(metrics) as Metric[];
const formatNumber = new Intl.NumberFormat("en-US");

export default function GrapefruitComparison() {
  const [metric, selectMetric] = useState<Metric>("total");
  const { title, copy, unit } = metrics[metric];
  const comparisonProducts = metric === "total" ? [] : products;
  const values = comparisonProducts.map(product => metric === "total" ? null : product[metric]);
  const scale = Math.max(1, ...values.map(value => typeof value === "number" ? value : 0));
  const showBars = unit === "mg";

  return (
    <section id="compare-the-formula" className={styles.section} aria-labelledby="compare-grapefruit-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The Grapefruit Formula</p>
        <h2 id="compare-grapefruit-heading">Compare the formula.</h2>
        <p className={styles.intro}>See how Atlas Grapefruit Zest stacks up, one stick at a time.</p>
        <div className={styles.filters} role="group" aria-label="Choose a nutrient">
          {metricKeys.map(key => (
            <button key={key} type="button" aria-pressed={metric === key} onClick={() => selectMetric(key)}>
              {metrics[key].label}
            </button>
          ))}
        </div>
        <div className={styles.panel}>
          <div aria-live="polite" aria-atomic="true">
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
          {metric !== "total" && <ul className={styles.list} aria-label={metrics[metric].label + " per stick by product"}>
            {comparisonProducts.map((product, index) => {
              const value = values[index];
              const display = value === null ? (metric === "vitamins" ? "None listed" : "Not listed") :
                typeof value === "number" ? `${formatNumber.format(value)} ${unit}` : value;
              return (
                <li key={product.name} className={styles.row} data-atlas={index === 0} data-bars={showBars}>
                  <span className={styles.product}><strong>{product.name}</strong><small>{product.flavor}</small></span>
                  {showBars && <span className={styles.track} aria-hidden="true"><span style={{ width: typeof value === "number" ? `${value / scale * 100}%` : 0 }} /></span>}
                  <span className={styles.value}>{display}</span>
                </li>
              );
            })}
          </ul>}
        </div>
      </div>
    </section>
  );
}
