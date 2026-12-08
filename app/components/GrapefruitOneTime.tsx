import { BOTTLE_DISCOUNT_LIVE, BOTTLE_FREE_THRESHOLD } from "@/app/context/CartContext";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_RATE } from "@/app/data/formula";
import { MULTI_POUCH_MIN_QTY, multiPouchDiscount, oneTimePouchTotal } from "@/app/data/pricing";
import styles from "./GrapefruitPurchase.module.css";

const presetPouches = [1, 2, 3, 4];
const CUSTOM_MIN = 5;
const CUSTOM_MAX = 20;
const money = (value: number) => `$${value.toFixed(2)}`;

export default function GrapefruitOneTime({ active, qty, onPick }: {
  active: boolean;
  qty: number;
  onPick: (qty: number) => void;
}) {
  const selected = active ? qty : 1;
  const total = oneTimePouchTotal(selected);
  const savings = multiPouchDiscount(selected);
  const freeShipping = total >= FREE_SHIPPING_THRESHOLD;
  const bottleEligible = BOTTLE_DISCOUNT_LIVE && selected >= BOTTLE_FREE_THRESHOLD;
  const custom = active && qty >= CUSTOM_MIN;
  return (
    <section className={styles.tryCard} data-active={active} aria-label="Try Grapefruit">
      <button type="button" className={styles.tryHeader} aria-pressed={active} onClick={() => onPick(selected)}>
        <span className="po-option__radio" aria-hidden="true" />
        <span className={styles.tryCopy}>
          <strong>Try</strong>
          <span>One-time purchase</span>
        </span>
        <strong className={styles.tryPrice}>{money(total)}</strong>
      </button>
      <div className={styles.tryBody}>
        <div className={styles.presetGrid} role="group" aria-label="One-time pouch quantity">
          {presetPouches.map((count) => (
            <button key={count} type="button" aria-pressed={active && selected === count} onClick={() => onPick(count)}>
              <strong>{count}</strong><span>{count === 1 ? "pouch" : "pouches"}</span>
            </button>
          ))}
          <button type="button" aria-label="5 or more pouches" aria-pressed={custom} onClick={() => onPick(custom ? selected : CUSTOM_MIN)}>
            <strong>{custom ? selected : "5+"}</strong><span>pouches</span>
          </button>
        </div>
        {custom && (
          <div className={styles.custom} role="group" aria-label="Adjust one-time pouch quantity">
            <button type="button" aria-label="Decrease pouch quantity" disabled={qty <= CUSTOM_MIN} onClick={() => onPick(qty - 1)}>−</button>
            <output aria-live="polite">{qty} pouches</output>
            <button type="button" aria-label="Increase pouch quantity" disabled={qty >= CUSTOM_MAX} onClick={() => onPick(qty + 1)}>+</button>
          </div>
        )}
        {active && (
          <div className={styles.rewards} aria-live="polite" aria-atomic="true">
            <ul aria-label="One-time purchase rewards">
              <li data-unlocked={freeShipping}>{freeShipping ? "Free shipping" : `${money(SHIPPING_RATE)} shipping`}</li>
              {savings > 0 && <li data-unlocked="true">Save {money(savings)} on pouches</li>}
              {BOTTLE_DISCOUNT_LIVE && <li data-unlocked={bottleEligible}>{bottleEligible ? "Bottle offer unlocked" : `Bottle offer at ${BOTTLE_FREE_THRESHOLD}+`}</li>}
            </ul>
            {selected < MULTI_POUCH_MIN_QTY && <p>Buy 2+ for pouch savings and free shipping.</p>}
            {bottleEligible && <p>Add the free bottle in cart. Offers don’t stack.</p>}
          </div>
        )}
      </div>
    </section>
  );
}
