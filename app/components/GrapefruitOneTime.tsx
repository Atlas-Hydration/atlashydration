import { BOTTLE_DISCOUNT_LIVE, BOTTLE_FREE_THRESHOLD, BOTTLE_HALF_OFF_THRESHOLD } from "@/app/context/CartContext";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_RATE } from "@/app/data/formula";
import { BOTTLE_HALF_DISCOUNT, BOTTLE_RETAIL, MULTI_POUCH_MIN_QTY, STICKS_PER_POUCH, multiPouchDiscount, oneTimePouchTotal } from "@/app/data/pricing";
import styles from "./GrapefruitPurchase.module.css";

const presetPouches = [1, 2, 3];
const MAX = 20;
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
  const bottleDiscount = selected >= BOTTLE_FREE_THRESHOLD ? BOTTLE_RETAIL
    : selected >= BOTTLE_HALF_OFF_THRESHOLD ? BOTTLE_HALF_DISCOUNT : 0;
  const bottleEligible = BOTTLE_DISCOUNT_LIVE && bottleDiscount > 0 && bottleDiscount >= savings;
  const withBottle = total + savings + BOTTLE_RETAIL - bottleDiscount;

  return (
    <section className={styles.tryCard} data-active={active} aria-label="One-time Grapefruit purchase">
      <button type="button" className={styles.tryHeader} aria-pressed={active} onClick={() => onPick(selected)}>
        <span className="po-option__radio" aria-hidden="true" />
        <span className={styles.tryCopy}>
          <strong>One-time purchase</strong>
          <small className={styles.perStick}>{money(total / (selected * STICKS_PER_POUCH))} per stick</small>
        </span>
        <strong className={styles.tryPrice}>{money(total)}</strong>
      </button>
      <div className={styles.tryBody}>
        <div className={styles.presetGrid} role="group" aria-label="One-time pouch quantity">
          {presetPouches.map((count) => {
            const perk = BOTTLE_DISCOUNT_LIVE && count === BOTTLE_HALF_OFF_THRESHOLD ? "Bottle 50% off"
              : BOTTLE_DISCOUNT_LIVE && count === BOTTLE_FREE_THRESHOLD ? "Free bottle" : null;
            const label = `${count} ${count === 1 ? "pouch" : "pouches"}`;
            return (
              <button key={count} type="button" aria-label={perk ? `${label}, ${perk}` : label}
                aria-pressed={active && selected === count} onClick={() => onPick(count)}>
                <span className={styles.presetLabel}><strong>{count}</strong>{" "}{count === 1 ? "pouch" : "pouches"}</span>
                {perk && <span className={styles.presetPerk}>{perk}</span>}
              </button>
            );
          })}
        </div>
        {active && (
          <>
            <div className={styles.quantityFoot}>
              <div className={styles.custom} role="group" aria-label="Adjust one-time pouch quantity">
                <button type="button" aria-label="Decrease pouch quantity" disabled={qty <= 1} onClick={() => onPick(qty - 1)}>−</button>
                <output aria-label="Selected pouch quantity" aria-live="polite">{qty}</output>
                <button type="button" aria-label="Increase pouch quantity" disabled={qty >= MAX} onClick={() => onPick(qty + 1)}>+</button>
              </div>
              <div className={styles.rewards} aria-live="polite" aria-atomic="true">
                <span data-unlocked={freeShipping}>{freeShipping ? "Free shipping" : `${money(SHIPPING_RATE)} shipping`}</span>
                {savings > 0
                  ? <span data-unlocked="true">Save {money(savings)} on pouches alone</span>
                  : selected < MULTI_POUCH_MIN_QTY && <span>Free shipping at 2+</span>}
              </div>
            </div>
            {bottleEligible && <p className={styles.bottleDetail}>With bottle: <strong>{money(withBottle)}</strong> · Add it in cart. Offers don’t stack.</p>}
          </>
        )}
      </div>
    </section>
  );
}
