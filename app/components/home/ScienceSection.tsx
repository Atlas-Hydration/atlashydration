"use client";

import { useEffect, useState } from "react";
import styles from "./GrapefruitScience.module.css";

interface IngredientItem {
  name: string;
  amount?: string;
  dv?: string;
  note: string;
}

interface IngredientGroup {
  title: string;
  dose: string;
  icon: React.ReactNode;
  items: IngredientItem[];
}

/* SVG icons for each category */
const ElectrolyteIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const VitaminIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const AminoIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 20V6a2 2 0 00-2-2H8a2 2 0 00-2 2v14" /><path d="M2 20h20" /><path d="M14 12H10" />
  </svg>
);

const groups: IngredientGroup[] = [
  {
    title: "Electrolytes",
    dose: "Minerals",
    icon: <ElectrolyteIcon />,
    items: [
      { name: "Sodium", amount: "600 mg", note: "Main electrolyte lost in sweat" },
      { name: "Magnesium", amount: "200 mg", note: "Muscle and nerve function" },
      { name: "Potassium", amount: "500 mg", note: "Works alongside sodium for fluid balance" },
    ],
  },
  {
    title: "Vitamins",
    dose: "B + C",
    icon: <VitaminIcon />,
    items: [
      { name: "Vitamin C", amount: "90 mg", note: "Immune support & antioxidant" },
      { name: "Vitamin B3", note: "Niacin — energy metabolism" },
      { name: "Vitamin B5", amount: "5 mg", note: "See the Grapefruit Supplement Facts" },
      { name: "Vitamin B6", note: "Neurotransmitter production" },
      { name: "Vitamin B12", note: "Red blood cell formation" },
    ],
  },
  {
    title: "Amino Acids",
    dose: "L-Glutamine + L-Alanine",
    icon: <AminoIcon />,
    items: [
      { name: "L-Glutamine", amount: "1,000 mg", note: "Gut health & immune function" },
      { name: "L-Alanine", amount: "200 mg", note: "Muscle recovery & endurance" },
    ],
  },
];

function IngredientPopup({ group, onClose }: { group: IngredientGroup; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="ingredient-popup-overlay" style={{ display: "flex" }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ingredient-popup" role="dialog" aria-modal="true" aria-label={group.title}>
        <div className="ingredient-popup__header">
          <div className="ingredient-popup__title-group">
            <div className="ingredient-popup__icon-badge">{group.icon}</div>
            <div>
              <div className="ingredient-popup__title">{group.title}</div>
              <div className="ingredient-popup__dose">{group.dose}</div>
            </div>
          </div>
          <button className="ingredient-popup__close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="ingredient-popup__grid">
          {group.items.map((item) => (
            <div className="ingredient-popup__card" key={item.name}>
              <div className="ingredient-popup__card-top">
                <span className="ingredient-popup__card-name">{item.name}</span>
                <span className="ingredient-popup__card-dose">{item.amount}</span>
              </div>
              <p className="ingredient-popup__card-desc">{item.note}</p>
              {item.dv && <span className="ingredient-popup__card-dv">{item.dv} Daily Value</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ScienceSection() {
  const [activePopup, setActivePopup] = useState<number | null>(null);

  return (
    <>
      <section className={`science ${styles.science}`} id="science" aria-label="The science behind Atlas Hydration">
        <div className="container">
          <div className="science__layout">
            <div className="science__left">
              <p className={styles.kicker}><span /> The Grapefruit formula</p>
              <h2 className="science__heading">Hydration,<br />designed with purpose.</h2>
              <p className="science__desc">
                600 mg sodium, 500 mg potassium, and 200 mg magnesium in every Grapefruit Zest stick. Zero sugar. 20 calories.
              </p>
              <div className="science__badges">
                <div className="science__badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" /><path d="M4.93 4.93l14.14 14.14" />
                  </svg>
                  <span>No Sugar</span>
                </div>
                <div className="science__badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2C10 6 6 10 6 14a6 6 0 1012 0c0-4-4-8-6-12z" />
                    <path d="M8 14l2 2 4-4" />
                  </svg>
                  <span>Non-GMO</span>
                </div>
              </div>
              <div className="science__usa">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="12" r="10" />
                  <text x="12" y="14" fontSize="6" fill="currentColor" textAnchor="middle" fontWeight="700" stroke="none">USA</text>
                </svg>
                <span>Made in USA</span>
              </div>
            </div>
            <div className={`science__right ${styles.rows}`}>
              {groups.map((group, i) => (
                <button type="button" className={`science__accordion ${styles.row}`} key={group.title} aria-haspopup="dialog" onClick={() => setActivePopup(i)}>
                  <div className="science__accordion-header">
                    <div className="science__accordion-dose">{group.dose}</div>
                    <span className="science__accordion-title">{group.title}</span>
                    <span className={styles.expand} aria-hidden="true">+</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activePopup !== null && (
        <IngredientPopup group={groups[activePopup]} onClose={() => setActivePopup(null)} />
      )}
    </>
  );
}
