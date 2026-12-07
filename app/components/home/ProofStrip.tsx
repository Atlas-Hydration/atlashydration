import { FREE_SHIPPING_THRESHOLD } from "@/app/data/formula";

const items = [
  "Grapefruit", "Electrolyte drink mix", "16 sticks per pouch",
  "Made for cold water", "Atlas Performance Bottle",
  `Free standard shipping on $${FREE_SHIPPING_THRESHOLD}+`,
  "30-day satisfaction guarantee",
];

function ItemList({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="proof-strip__list" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li className="proof-strip__item" key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ProofStrip() {
  return (
    <div className="proof-strip" aria-label="Atlas at a glance">
      <div className="proof-strip__track">
        <ItemList />
        <ItemList hidden />
      </div>
    </div>
  );
}
